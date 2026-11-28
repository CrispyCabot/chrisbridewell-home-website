#!/usr/bin/env bash
# CloudFormation blocks until ACM sees the DNS validation records, so this reports them and lets the job stop early.
set -euo pipefail

stack=HomeWebsiteCertificate
deploy_pid=''

stack_status() {
  aws cloudformation describe-stacks --stack-name "$stack" \
    --query 'Stacks[0].StackStatus' --output text 2>/dev/null || echo NONE
}

validation_records() {
  local arn
  for arn in $(aws cloudformation describe-stack-resources --stack-name "$stack" \
    --query "StackResources[?ResourceType=='AWS::CertificateManager::Certificate'].PhysicalResourceId" \
    --output text 2>/dev/null || true); do
    [[ "$arn" == arn:* ]] || continue
    { aws acm describe-certificate --certificate-arn "$arn" --output json \
      --query "Certificate.DomainValidationOptions[?ValidationStatus=='PENDING_VALIDATION'].ResourceRecord" 2>/dev/null || echo '[]'; } |
      jq -r '.[]? | select(. != null) | "\(.Type) \(.Name) -> \(.Value)"'
  done | sort -u
}

print_failures() {
  aws cloudformation describe-stack-events --stack-name "$stack" --output text \
    --query "StackEvents[?contains(ResourceStatus, 'FAILED')].[Timestamp, LogicalResourceId, ResourceStatusReason]" 2>/dev/null || true
}

start_deploy() {
  (cd infrastructure && npx cdk deploy "$stack" --require-approval never) &
  deploy_pid=$!
}

finish() {
  echo "pending=$1" >> "$GITHUB_OUTPUT"
  exit 0
}

for _ in $(seq 1 180); do
  if [[ -n "$deploy_pid" ]] && ! kill -0 "$deploy_pid" 2>/dev/null; then
    if ! wait "$deploy_pid"; then
      print_failures
      exit 1
    fi
    finish false
  fi

  status=$(stack_status)
  # REVIEW_IN_PROGRESS is a change set that was never executed, so deploying again is safe.
  if [[ -z "$deploy_pid" && ( "$status" != *_IN_PROGRESS || "$status" == REVIEW_IN_PROGRESS ) ]]; then
    [[ "$status" == *ROLLBACK* ]] && print_failures
    start_deploy
    sleep 10
    continue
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
