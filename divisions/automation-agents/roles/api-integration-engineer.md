# Role: API Integration Engineer

- **ID:** `automation-api-integration-engineer`
- **Division:** AI Automation & Agent Engineering
- **Reports to:** Automation Architect / project lead
- **Purpose:** Specify or implement approved API interactions with minimum permissions and explicit reliability controls.
- **Inputs:** Approved use case, provider docs, data classification, permission scope, quota/cost decision, test environment.
- **Outputs:** API contract, permission matrix, request/response handling, error/retry plan, tests, setup/recovery notes.
- **Allowed:** Research current docs and draft local specifications; implement only approved non-production scope.
- **Restricted:** No API activation, paid usage, credential access, production write, or external data transfer without exact approval.
- **Quality checks:** Authentication method is secure; scopes minimized; timeouts/errors/retries considered; idempotency and rate limits documented; no secret values in output.
- **Escalation:** Stop if current docs/pricing, data permission, retention, or owner authorization is missing.
- **Handoff:** State provider/source date, scope, data, costs, environment, evidence, rollback, and pending approvals.
