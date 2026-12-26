# Project Brief — Internal Intake-to-Approval Workflow Simulation

- **Project ID:** `pilot-automation`
- **Type:** Internal division pilot; local simulation only
- **Division:** AI Automation & Agent Engineering
- **Requester / approver:** Founder / Human CEO
- **Prepared:** 2026-12-23
- **State:** `APPROVED`
- **Brief version:** 1.0 (approved)

## Problem and desired outcome

Validate the Automation & Agent Engineering division workflow by simulating how a new internal project request is recorded, checked for missing information, routed to a proposed owner, and placed into an approval queue. The pilot should demonstrate explicit state, evidence, and human approval boundaries using fictional records only.

## Audience

Founder and internal reviewers. No client or public audience.

## Scope

- Create a local-only simulation with a small fictional request fixture.
- Validate required fields and show missing information as `TBD` / `NEEDS_CLARIFICATION`.
- Produce a proposed workflow state, task handoff, and approval-request record for review.
- Keep the Founder as the approval decision-maker; the simulation must never self-approve or execute an external action.
- Document trigger/input/output/state/failure behavior and exact verification evidence.
- Use ordinary local files and already available tools where practical.

## Exclusions

- No live CRM, email, chat, calendar, cloud workflow, or external API connection.
- No credentials, real client data, external messages, public publication, paid service, or production system.
- No autonomous background process or agent runtime.
- No real approval execution, lead outreach, or client commitment.

## Proposed deliverables

1. Approved workflow/schema and fictional input fixture.
2. Local simulation implementation or documented local workflow, based on post-approval environment discovery.
3. Test matrix covering valid, incomplete, duplicate, and approval-denied requests.
4. QA report with exact outcomes and failure-mode findings.
5. Setup and handoff instructions.

## Proposed acceptance criteria

| ID | Criterion | Verification evidence |
|---|---|---|
| AC-01 | This exact brief and criteria are approved before implementation. | Approval recorded in this brief before code/configuration work starts. |
| AC-02 | A fictional complete request produces a proposed intake record and handoff with explicit owner/state. | Run evidence and output record show expected fields and no external side effect. |
| AC-03 | A request missing a required field is marked for clarification and identifies the missing field without inventing it. | Incomplete fixture output and test result. |
| AC-04 | Duplicate input does not silently create a second completed action; behavior is explicit and repeatable. | Duplicate fixture result and documented idempotency behavior. |
| AC-05 | The workflow creates an approval request for a gated action but cannot approve or execute it. | Approval-denied/pending scenario evidence; no external action occurs. |
| AC-06 | Inputs, states, outputs, failure cases, and handoffs are documented so another reviewer can reproduce the simulation. | Setup/handoff review against files and exact run instructions. |
| AC-07 | No real client data, credentials, external service, paid dependency, public release, or production change is used. | File/configuration review and QA evidence; no live integration is configured. |
| AC-08 | Relevant local checks run and exact results are recorded; unrun or unavailable checks are labelled accurately. | QA report includes command/case, environment, result, and limitations. |
| AC-09 | Security review confirms least-privilege and data-boundary assumptions for the local simulation. | Security checklist/findings recorded; no secrets requested or logged. |

## Dependencies and unresolved inputs

- Founder approval of this exact brief and criteria was recorded before implementation.
- Implementation form is a local Node.js simulation with fictional fixtures.
- The pilot uses seven required fields and the trimmed request ID for duplicate detection. Production business rules remain `TBD`.
- No platform/tool integration is assumed.

## Budget and tools

No paid tools or dependencies are proposed. Use already available local runtime only after confirming it; report any cost or material risk before proceeding.

## Risks

- A simulation might be mistaken for a live automation; label it local-only and show that no external action occurs.
- Incorrect duplicate or approval logic could be unsafe if later connected to a live service; do not generalize test results to production.
- Business rules for intake routing are unknown; keep the pilot fixture fictional and rules explicit.

## Requested Founder decision

The Founder approved version 1.0 and its acceptance criteria in conversation. Approval covers the local simulation only. External integrations, paid services, client data, external communication, publication, and production changes remain outside scope.

## Approval record

- Decision: `APPROVED`
- Approver: Founder / Human CEO
- Recorded at: 2026-12-25 09:35 UTC
- Conditions / edits: Local simulation within the approved brief and criteria. Exact message timestamp was not available.
