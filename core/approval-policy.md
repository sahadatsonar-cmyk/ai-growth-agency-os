# Approval Policy

## Rule

The Founder is the final approver. Approval must be explicit, recorded, scoped to the exact action and artifact/version/destination, and still valid at execution time. Silence, an earlier general instruction, or approval of a plan does not authorize a different action. Approval may be revoked before execution.

## Gated actions

Require explicit approval before external messages; public publication or scheduling; launching, funding, pausing, or materially changing ads; purchases, payments, or paid service activation; signing contracts or accepting legal terms; client commitments; production deployment, migration, or infrastructure change; deletion or overwrite of important data; or any other high-impact action.

Drafting, research, local implementation, and preparation of a request may proceed within approved scope and access boundaries.

## Approval record fields

- Project and task ID
- Exact action and purpose
- Exact artifact/version and destination/system
- Risk, data, and cost summary
- Approver identity
- Approval timestamp and timezone
- Conditions or expiry
- Execution result and evidence
- Revocation, if applicable

Record approval in the project `APPROVALS.md` or approved approval queue. Do not execute if scope, version, destination, approver, or conditions are unclear.
