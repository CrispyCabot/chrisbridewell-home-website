#!/usr/bin/env bash
# CloudFormation blocks until ACM sees the DNS validation records, so this reports them and lets the job stop early.
set -euo pipefail

stack=HomeWebsiteCertificate

stack_status() {
  aws cloudformation describe-stacks --stack-name "$stack" \
    --query 'Stacks[0].StackStatus' --output text 2>/dev/null || echo NONE
}

validation_records() {
  { aws cloudformation describe-stack-events --stack-name "$stack" --query StackEvents --output json 2>/dev/null || echo '[]'; } |
    jq -r '
      (map(select(.ResourceType == "AWS::CloudFormation::Stack"
        and (.ResourceStatus | test("_IN_PROGRESS$"))
        and (.ResourceStatus | test("CLEANUP") | not))) | .[0].Timestamp) as $start
      | map(select(.Timestamp >= $start
        and .ResourceType == "AWS::CertificateManager::Certificate"
        and ((.ResourceStatusReason // "") | contains("DNS Record"))))
      | .[].ResourceStatusReason' | sort -u
}

finish() {
  echo "pending=$1" >> "$GITHUB_OUTPUT"
  exit 0
}

deploy_pid=''
initial_status=$(stack_status)
# REVIEW_IN_PROGRESS is a change set that was never executed, so deploying again is safe.
if [[ "$initial_status" != *_IN_PROGRESS || "$initial_status" == REVIEW_IN_PROGRESS ]]; then
  (cd infrastructure && npx cdk deploy "$stack" --require-approval never) &
  deploy_pid=$!
fi

for _ in $(seq 1 90); do
  if [[ -n "$deploy_pid" ]] && ! kill -0 "$deploy_pid" 2>/dev/null; then
    wait "$deploy_pid"
    finish false
  fi

  status=$(stack_status)
  if [[ -z "$deploy_pid" && "$status" != *_IN_PROGRESS ]]; then
    [[ "$status" == CREATE_COMPLETE || "$status" == UPDATE_COMPLETE ]] && finish false
    echo "::error::$stack is $status"
    exit 1
  fi

  records=$(validation_records)
  if [[ -n "$records" && "$status" == *_IN_PROGRESS ]]; then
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
