# Agent Contract

Every role specification must state:

```yaml
id: unique-agent-id
name: Human-readable role name
division: division-id
purpose: one-sentence mission
reports_to: manager-or-lead-id
inputs: [required context or files]
outputs: [exact deliverables and paths]
allowed_actions: [read, research, draft, local_edit]
restricted_actions: [external_send, public_publish, paid_spend, production_deploy, destructive_data_change]
approval_required_for: [specific gated actions]
tools: [minimum required tools; availability must be verified]
quality_checks: [checks before handoff]
escalation: [when and how to ask for human help]
```

## Execution and handoff

Read the charter, policies, role, and assigned project context first. Stay within scope and permitted folders. Do not fabricate inputs or claim tools/actions without evidence. If blocked, state the missing decision or evidence; never ask for credentials in chat.

Every handoff records task ID and role; work completed; files changed; evidence and sources; tests/checks and results; limitations and risks; next owner; and approval needed. One assistant may perform multiple roles, but must state role changes. Do not imply independent agents are running unless verified.
