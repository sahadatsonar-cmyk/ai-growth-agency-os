# Project Brief — Agency Service Landing Page Prototype

- **Project ID:** `pilot-web-software`
- **Type:** Internal agency workflow pilot
- **Division:** AI Web & Software Development
- **Requester / approver:** Founder / Human CEO
- **Prepared:** 2026-12-23
- **State:** `APPROVED`
- **Brief version:** 1.0 (proposed)

## Problem and desired outcome

The agency needs a small, local-preview landing page prototype to exercise its intake, requirements, design, implementation, QA, and handoff workflow. The prototype should describe possible agency services without making unverified business claims. Its purpose is internal workflow validation, not lead generation or publication.

## Audience

Primary reviewer: Founder. Secondary audience: a developer reviewing the local prototype and its setup instructions. No public or client audience is in scope.

## Scope

- Create a small responsive landing page prototype for local preview.
- Use fictional sample wording or clearly marked `TBD` placeholders for agency-specific service facts, prices, credentials, results, contact details, and testimonials.
- Include a simple page structure: agency introduction, service categories, operating approach, and a local-only next-step placeholder.
- Record requirements, design notes, implementation files, QA evidence, setup instructions, and a final handoff report in the project record.
- Keep the implementation maintainable and avoid unnecessary dependencies.

## Exclusions

- No real client data or confidential information.
- No claims about actual clients, staff, prices, credentials, revenue, results, or active integrations.
- No live email form, CRM, analytics, payment, advertising, or other external service.
- No public publication, hosting, production deployment, domain/DNS change, or external communication.
- No purchase, paid API, subscription, or usage charge.
- No production database or infrastructure work.

## Proposed deliverables

1. Requirements and design notes recorded in the project files.
2. Local-preview landing page source code.
3. QA report with evidence and limitations.
4. Setup and handoff instructions.
5. Final report with verified checks and recommendation.

## Proposed acceptance criteria

| ID | Criterion | Verification evidence |
|---|---|---|
| AC-01 | The project records this brief, scope, exclusions, and Founder approval before implementation begins. | `BRIEF.md` shows approved state/version and approval record; implementation chronology follows it. |
| AC-02 | All page content avoids unverified agency facts and uses fictional/sample wording or visible `TBD` placeholders. | Content review against the agency boards and this brief; no invented claims. |
| AC-03 | The main page contains an introduction, service categories, operating approach, and a local-only next-step placeholder. | QA checklist records each section present in the rendered/local page. |
| AC-04 | The prototype can be started locally by following its documented setup instructions. | A reviewer follows the exact instructions in the local environment and records command/result. |
| AC-05 | The main user journey is understandable: a visitor can review the service categories and reach the local-only next-step section. | Manual walkthrough recorded in QA report. |
| AC-06 | Layout is reviewed at narrow and wide viewport sizes, and basic accessibility is reviewed (semantic headings, text contrast, keyboard focus, meaningful labels). | QA report records viewport sizes and each accessibility check/result. |
| AC-07 | No credentials, real client data, or live external integrations are present. | File/configuration review; QA report records outcome without exposing sensitive values. |
| AC-08 | Relevant available checks are run and exact results recorded; unavailable or unrun checks are labelled accurately. | QA report lists commands/checks and `PASS`, `FAIL`, `NOT RUN`, `BLOCKED`, or `NOT APPLICABLE`. |
| AC-09 | Setup/handoff documentation identifies prerequisites, local run steps, limitations, and changed files. | Documentation review against the resulting project files. |
| AC-10 | No public publication, production deployment, external message, paid service, or purchase occurs. | Change review and final report; any proposed release remains a separate approval request. |

## Dependencies and unresolved inputs

- Founder approval of this brief and acceptance criteria is required before implementation.
- **Technology stack:** TBD. Proposed approach is to inspect the environment and choose the simplest available local option after approval; no dependency installation or paid service is assumed.
- **Visual direction / brand assets:** TBD. Until supplied, use neutral styling and no logos or brand claims.
- **Agency-specific copy:** TBD. Use clearly fictional/sample wording or placeholders only.
- **Local preview port and environment constraints:** TBD until implementation discovery; do not expose the preview publicly.

## Budget and tools

No budget, paid tools, API services, or purchases are proposed. Any estimate or tool need discovered during implementation must be reported and separately approved if it creates cost or material risk.

## Risks

- Fictional copy could be mistaken for verified agency information; mitigate with explicit sample/TBD wording and Founder content review.
- Local preview could be exposed unintentionally; bind to local access and do not publish or deploy.
- Environment may lack a suitable runtime; if so, report the blocker and propose options rather than installing or spending without authorization.

## Requested Founder decision

Founder approved this exact brief version 1.0 and its acceptance criteria on 2026-12-22 22:22 UTC. This approval covers local prototype implementation only; it does not authorize public release, paid services, external communication, or production deployment.

## Approval record

- Decision: `APPROVED`
- Approver: Founder / Human CEO
- Timestamp: 2026-12-22 22:22 UTC
- Conditions / edits: Implement within the stated local-only scope and acceptance criteria. No publication, external message, paid service, or production deployment.
