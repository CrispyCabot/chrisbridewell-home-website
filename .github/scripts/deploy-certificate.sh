#!/usr/bin/env bash
# CloudFormation blocks until ACM sees the DNS validation records, so this reports them and lets the job stop early.
set -euo pipefail

stack=HomeWebsiteCertificate

stack_status() {
  aws cloudformation describe-stacks --stack-name "$stack" \
    --query 'Stacks[0].StackStatus' --output text 2>/dev/null || echo NONE
}

validation_records() {
  local arn
  arn=$(aws cloudformation describe-stack-resources --stack-name "$stack" \
    --query "StackResources[?ResourceType=='AWS::CertificateManager::Certificate'].PhysicalResourceId | [0]" \
    --output text 2>/dev/null || true)
  [[ "$arn" == arn:* ]] || return 0
  aws acm describe-certificate --certificate-arn "$arn" --output json \
    --query "Certificate.DomainValidationOptions[?ValidationStatus=='PENDING_VALIDATION'].ResourceRecord" 2>/dev/null |
    jq -r '.[]? | select(. != null) | "\(.Type) \(.Name) -> \(.Value)"' | sort -u
}

print_failures() {
  aws cloudformation describe-stack-events --stack-name "$stack" --output text \
    --query "StackEvents[?contains(ResourceStatus, 'FAILED')].[Timestamp, LogicalResourceId, ResourceStatusReason]" 2>/dev/null || true
}

finish() {
  echo "pending=$1" >> "$GITHUB_OUTPUT"
  exit 0
}

deploy_pid=''
initial_status=$(stack_status)
[[ "$initial_status" == *ROLLBACK* ]] && print_failures
# REVIEW_IN_PROGRESS is a change set that was never executed, so deploying again is safe.
if [[ "$initial_status" != *_IN_PROGRESS || "$initial_status" == REVIEW_IN_PROGRESS ]]; then
  (cd infrastructure && npx cdk deploy "$stack" --require-approval never) &
  deploy_pid=$!
fi

for _ in $(seq 1 180); do
  if [[ -n "$deploy_pid" ]] && ! kill -0 "$deploy_pid" 2>/dev/null; then
    wait "$deploy_pid"
    finish false
  fi

  status=$(stack_status)
  if [[ -z "$deploy_pid" && "$status" != *_IN_PROGRESS ]]; then
    [[ "$status" == CREATE_COMPLETE || "$status" == UPDATE_COMPLETE ]] && finish false
    echo "::error::$stack is $status"
    print_failures
    exit 1
  fi

  records=$(validation_records)
  if [[ -n "$records" && "$status" == *_IN_PROGRESS && "${WAIT_FOR_VALIDATION:-false}" != true ]]; then
    {
      echo "The certificate is waiting on DNS validation. Add these records at the DNS host, then re-run Deploy."
      echo '```'
      echo "$records"
      echo '```'
    } | tee -a "$GITHUB_STEP_SUMMARY"
    [[ -n "$deploy_pid" ]] && kill "$deploy_pid" 2>/dev/null || true
    finish true
  fi

  sleep 10
done

echo "::error::Timed out waiting for $stack"
exit 1
