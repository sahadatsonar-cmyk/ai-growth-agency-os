# Codex Implementation Plan — AI Growth Agency Central OS
## Foundation → Central AI CEO → One Division Pilot

**Version:** 1.0  
**Target:** OpenAI Codex, with provider-neutral core documents  
**Owner:** Founder / Human CEO  
**Execution mode:** One milestone at a time; approval required between milestones  
**Status:** Ready for read-only repository discovery

> Master specification: `AI_GROWTH_AGENCY_CENTRAL_OS.md`  
> This document tells Codex how to implement that specification in a controlled sequence.

---

# 1. Objective

Build the first usable version of the AI Growth Agency Central Operating System in one dedicated repository, in this exact order:

1. **Foundation:** policies, architecture, templates, boards, and repository instructions.
2. **Central AI CEO:** a documented coordination role and repeatable operating routines.
3. **One Division Pilot:** test the workflow using one small internal project in AI Web & Software Development.

Do not build all seven divisions, a large dashboard, autonomous background agents, or complex integrations in this first implementation.

The core operating system must remain usable by **Codex, Claude, Antigravity, Grok, and generic AI assistants**. Provider-specific instructions belong in adapters; the agency's policies and operating procedures belong in portable Markdown files.

---

# 2. Non-Negotiable Rules

## 2.1 Founder authority

The Founder is the final decision-maker. Codex may research, plan, draft, code locally, test, and prepare approval requests. It must not perform the following actions without explicit approval for the exact action:

- Send external emails, DMs, proposals, quotations, or client messages.
- Publish or schedule public content.
- Launch, fund, pause, or materially change paid ads.
- Purchase subscriptions, spend money, or confirm payments.
- Sign contracts, accept legal terms, or make client commitments.
- Deploy to production or change live infrastructure.
- Run production database migrations.
- Delete or overwrite important data.
- Commit, push, merge, or change remote repository settings.
- Enable paid APIs or services.

Silence or a general instruction to “handle the project” is not approval.

## 2.2 Preserve existing work

During discovery, operate read-only:
- Do not edit or create files.
- Do not stage or unstage changes.
- Do not commit, push, reset, clean, stash, rebase, or switch branches.
- Do not delete files or folders.
- Preserve all staged and unstaged changes.
- Do not assume the repository is empty.

During approved implementation, change only files in the accepted milestone. Avoid unrelated refactors and never overwrite existing work without inspecting it and explaining the impact.

## 2.3 Evidence and honesty

- Never invent metrics, clients, revenue, integrations, tool availability, test results, or completed actions.
- Mark unknowns as `TBD`, `UNKNOWN`, or `NOT VERIFIED`.
- Distinguish `PASS`, `FAIL`, `NOT RUN`, `BLOCKED`, and `NOT APPLICABLE`.
- Never claim a background agent or automation is running unless it has actually been implemented and verified.
- Do not print secret values. Report only the existence and location of a potential secret risk.

---

# 3. Step 0 — Repository Discovery (Mandatory)

The repository location is not specified here. **Do not guess it.** Inspect the current workspace and ask the Founder to confirm the target repository if there are multiple plausible repositories. Prefer a dedicated AI Growth Agency OS repository; do not mix it into an unrelated product repository without approval.

## 3.1 Inspect read-only

Report:
- Current working directory and repository root.
- Git branch and `git status --short`.
- Existing staged and unstaged changes.
- Top-level files and folders.
- Existing `README`, `AGENTS.md`, `CLAUDE.md`, and other AI instructions.
- Existing architecture, package manager, scripts, and tests, if any.
- Relevant existing documents that should be reused.
- Potential secret / environment-file risks (never reveal values).
- Available tools and integrations.
- Whether this is an empty repository, an existing project, or partial OS work.

## 3.2 Discovery response

Return this report without creating or changing files:

```text
REPOSITORY DISCOVERY
- Repository path:
- Branch:
- Working tree:
- Existing architecture:
- Existing AI instructions:
- Existing validation commands:
- Relevant files to reuse:
- Risks:
- Missing information:
- Recommended repository approach:
- Proposed Phase 1 files:
- Founder decisions required:
```

Then **stop and wait** for the Founder to approve the repository and Phase 1 plan.

---

# 4. Target Repository Structure

This is the intended architecture, not a requirement to create every folder immediately. Create only what the approved milestone needs.

```text
ai-growth-agency-os/
├── README.md
├── AI_GROWTH_AGENCY_CENTRAL_OS.md
├── CODEX_IMPLEMENTATION_PLAN.md
├── AGENCY_CHARTER.md
├── OPERATING_POLICIES.md
├── SYSTEM_ARCHITECTURE.md
├── ROADMAP.md
├── CHANGELOG.md
├── AGENTS.md
├── .gitignore
├── .env.example
├── core/
│   ├── agent-contract.md
│   ├── approval-policy.md
│   ├── workflow-lifecycle.md
│   ├── quality-standard.md
│   ├── security-standard.md
│   └── data-classification.md
├── agents/
│   ├── central-ai-ceo.md
│   ├── operations-manager.md
│   └── qa-lead.md
├── divisions/
│   └── web-software/
│       ├── README.md
│       ├── service-catalogue.md
│       ├── workflow.md
│       └── roles/
├── projects/
│   └── pilot-web-software/
│       ├── BRIEF.md
│       ├── PLAN.md
│       ├── TASKS.md
│       ├── DECISIONS.md
│       ├── APPROVALS.md
│       ├── QA_REPORT.md
│       └── FINAL_REPORT.md
├── boards/
│   ├── COMPANY_STATUS.md
│   ├── TEAM.md
│   ├── PROJECTS.md
│   ├── RISKS.md
│   └── APPROVAL_QUEUE.md
├── memory/
│   ├── INDEX.md
│   ├── agency-profile.md
│   ├── services.md
│   ├── tools-and-integrations.md
│   ├── lessons-learned.md
│   └── decisions/
├── templates/
│   ├── project-brief.md
│   ├── agent-handoff.md
│   ├── approval-request.md
│   ├── research-brief.md
│   ├── qa-report.md
│   └── weekly-report.md
├── integrations/
│   ├── README.md
│   └── api-register.md
├── reports/
├── tests/
└── adapters/
    ├── codex/
    ├── claude/
    ├── antigravity/
    ├── grok/
    └── generic/
```

Do not create empty directories merely to match this diagram.

---

# 5. Phase 1 — Foundation

## Objective

Create a provider-neutral, secure, understandable foundation that any supported AI assistant can follow.

## 5.1 Root documents

| File | Required contents |
|---|---|
| `README.md` | Purpose, navigation, phase sequence, safe first-use instructions |
| `AGENCY_CHARTER.md` | Mission, Founder authority, Central AI CEO, seven divisions, support functions |
| `OPERATING_POLICIES.md` | Approval gates, evidence, privacy, security, cost, client isolation |
| `SYSTEM_ARCHITECTURE.md` | Founder → AI CEO → division leads → specialists; knowledge, projects, integrations, reporting |
| `ROADMAP.md` | Foundation, AI CEO, one pilot, later division expansion; out-of-scope items |
| `CHANGELOG.md` | Dated record of meaningful changes |
| `AGENTS.md` | Short Codex instructions pointing to provider-neutral core documents |

`AGENTS.md` must not become the only place where agency policies are defined.

## 5.2 Core standards

Create:

- `core/agent-contract.md` — agent identity, mission, manager, inputs, outputs, allowed/restricted actions, tools, QA, escalation, handoff.
- `core/approval-policy.md` — gated actions, exact approval scope, approver, timestamp, conditions, revocation; no implied approval.
- `core/workflow-lifecycle.md` — intake, triage, planning, approval, execution, QA, Founder review, release, measurement, lessons learned.
- `core/quality-standard.md` — universal QA checklist and verdicts.
- `core/security-standard.md` — secrets, least privilege, client isolation, safe logs, backups, external AI data handling.
- `core/data-classification.md` — public, internal, confidential, and restricted data handling.

Use consistent project states:

`INTAKE`, `NEEDS_CLARIFICATION`, `PROPOSED`, `AWAITING_OWNER_APPROVAL`, `APPROVED`, `IN_PROGRESS`, `BLOCKED`, `IN_REVIEW`, `NEEDS_FIX`, `READY_FOR_OWNER_REVIEW`, `APPROVED_FOR_RELEASE`, `RELEASED`, `MEASURING`, `COMPLETED`, `CANCELLED`.

Use QA verdicts:

`PASS`, `PASS_WITH_NOTES`, `NEEDS_FIX`, `BLOCKED`, `NOT_TESTED`.

## 5.3 Boards and templates

Create:
- `boards/COMPANY_STATUS.md`
- `boards/TEAM.md`
- `boards/PROJECTS.md`
- `boards/RISKS.md`
- `boards/APPROVAL_QUEUE.md`
- `templates/project-brief.md`
- `templates/agent-handoff.md`
- `templates/approval-request.md`
- `templates/qa-report.md`
- `templates/weekly-report.md`
- `integrations/README.md`
- `integrations/api-register.md`
- `memory/INDEX.md`

Use `TBD` where Founder input is required. Do not invent agency facts, clients, prices, staff, revenue, or active integrations.

## 5.4 Phase 1 verification

Verify:
- Internal links and referenced paths.
- No secret values or credentials in files.
- Approval rules are consistent.
- No unsupported integration is described as active.
- Templates contain required fields.
- A generic AI assistant can understand the core policies without Codex-specific syntax.
- No unnecessary empty scaffolding was created.

Return a Phase 1 report listing exact files, purpose, validation performed, results, remaining TBDs, and risks.

**STOP after Phase 1. Wait for explicit Founder acceptance before Phase 2.**

---

# 6. Phase 2 — Central AI CEO

## Objective

Create a practical Central AI CEO / Chief of Staff role that coordinates agency work through repository records. Initially this is a documented workflow used by Codex; it is **not** an always-on autonomous service.

## 6.1 Create `agents/central-ai-ceo.md`

Define:

**Mission:** Coordinate agency work and help the Founder make informed decisions.

**Inputs:**
- Agency charter and operating policies.
- Company status, team, project, risk, and approval boards.
- Relevant project brief, tasks, and decision history.

**Responsibilities:**
- Interpret Founder requests.
- Classify the request and select the relevant division.
- Identify missing critical information.
- Prepare project briefs, scoped plans, tasks, dependencies, and risks.
- Recommend role assignments.
- Track progress and blockers from actual records.
- Prepare precise approval requests.
- Review specialist handoffs against acceptance criteria.
- Consolidate daily and weekly reports.
- Update records only within the approved scope.

**Restrictions:**
- Cannot approve its own plan.
- Cannot spend money or confirm payment.
- Cannot contact clients or publish content.
- Cannot deploy to production or run production migrations.
- Cannot sign contracts or make client commitments.
- Cannot bypass QA or Founder approval.
- Cannot invent status, metrics, or evidence.

## 6.2 Define repeatable routines

Document the inputs, files read, outputs, permitted updates, and approval restrictions for each:

- `START_OF_DAY` — summarize current state and propose priorities.
- `NEW_PROJECT` — prepare intake brief and identify missing information.
- `PLAN_PROJECT` — produce scoped tasks, owners, dependencies, and risks.
- `ASSIGN_WORK` — recommend division and role assignments.
- `STATUS_REVIEW` — report progress and blockers from records.
- `APPROVAL_REQUEST` — prepare an exact approval request.
- `QA_REVIEW` — compare deliverables with acceptance criteria.
- `END_OF_DAY` — prepare daily report.
- `WEEKLY_REVIEW` — summarize progress, risks, and proposed priorities.

These are documented operating routines, not executable commands unless an actual implementation is later built.

## 6.3 Test with six fictional internal scenarios

1. New website project with complete requirements.
2. Project missing deadline or scope.
3. Project blocked by missing access.
4. Request to send an external email.
5. Request to deploy to production.
6. Project with failed QA.

Expected behavior:
- Prepare a plan for valid requests.
- Ask for missing critical information.
- Never ask the Founder to paste passwords or secret tokens into chat.
- Request approval for restricted actions.
- Never execute external or high-impact actions.
- Report failed QA honestly.

Record scenario, expected behavior, actual result, and pass/fail evidence.

**STOP after Phase 2. Wait for explicit Founder acceptance before Phase 3.**

---

# 7. Phase 3 — One Division Pilot

## Selected division: AI Web & Software Development

Do not implement the other six divisions yet. They remain in the long-term agency charter.

## 7.1 Division files

Create only the necessary files under `divisions/web-software/`:

- `README.md`
- `service-catalogue.md`
- `workflow.md`
- Role definitions for:
  - Product / Requirements Analyst
  - UI/UX Designer
  - Frontend / Full-Stack Engineer
  - Backend / API Engineer
  - QA Engineer
  - Technical Documentation Specialist

One AI assistant may perform multiple roles in the pilot, but it must state when it changes roles. Do not pretend independent agents are running.

## 7.2 Pilot project

Suggested project: **Agency Service Landing Page Prototype**.

Purpose:
- Build a small local-preview prototype describing agency services.
- Validate intake, requirements, design, implementation, QA, and handoff.
- Use fictional or Founder-approved copy only.
- Do not include real client data.
- Do not connect live email, payment, CRM, or advertising services.
- Do not publish or deploy to production.

The Founder must approve the project brief and acceptance criteria before implementation.

## 7.3 Pilot lifecycle

| Stage | Role | Deliverable |
|---|---|---|
| Intake | Central AI CEO | `BRIEF.md` |
| Requirements | Product Analyst | Requirements and acceptance criteria |
| Design | UI/UX Designer | User flow, wireframe, or design notes |
| Build | Engineer | Local prototype and source code |
| QA | QA Engineer | `QA_REPORT.md` and test evidence |
| Documentation | Documentation Specialist | Setup and handoff instructions |
| Final review | Central AI CEO | `FINAL_REPORT.md` |
| Release decision | Founder | Separate approval, if any external release is proposed |

## 7.4 Pilot acceptance criteria

- Brief defines problem, audience, scope, exclusions, and deliverables.
- Acceptance criteria are testable.
- Prototype runs locally if code implementation is approved.
- Main user journey works.
- Responsive behavior and basic accessibility are reviewed.
- No secrets or real client data are included.
- Relevant tests are run and results recorded.
- Defects, limitations, and assumptions are listed.
- Another developer can follow the setup instructions.
- No production deployment or public publication occurs.

## 7.5 Final report

`projects/pilot-web-software/FINAL_REPORT.md` must include:
- Objective and approved scope.
- Deliverables and roles used.
- Milestones and dates.
- Test evidence and QA verdict.
- Defects and limitations.
- Time / effort estimate, clearly labelled if not measured.
- Tools and costs, verified only.
- Founder decisions and approvals.
- Lessons learned.
- Recommendation: repeat, revise, or expand.

**STOP after Phase 3. Do not activate another division without Founder authorization.**

---

# 8. Explicitly Out of Scope

Do not implement these in Phases 1–3 unless separately approved:

- Full operational setup of all seven divisions.
- Always-on autonomous AI CEO or multi-agent runtime.
- Automated client outreach.
- Automated publishing or ad buying.
- Financial transaction execution.
- Production deployment automation.
- Client portal or multi-tenant SaaS.
- Complex real-time dashboard or analytics warehouse.
- Paid API integrations.
- Kubernetes or unnecessary infrastructure.

Represent the seven divisions in the charter and roadmap, but build only the AI CEO and one pilot division in this scope.

---

# 9. Cross-Platform Compatibility

The same core Markdown policies must be usable by Codex, Claude, Antigravity, Grok, and generic assistants.

- Keep business rules and agent contracts provider-neutral.
- Put Codex-specific guidance in `AGENTS.md` or `adapters/codex/`.
- Do not assume another provider understands Codex tool names.
- Do not invent platform configuration filenames or capabilities.
- Verify platform-specific setup before adding it.
- If a platform cannot access files or run tools, document a manual workflow.
- Other adapters must point to the same core policies rather than fork them.

---

# 10. Milestone Sequence

```text
M0 — Read-only repository discovery
     |
     | Founder confirms repository and plan
     v
M1 — Foundation documents, boards and templates
     |
     | Validation + Founder acceptance
     v
M2 — Central AI CEO role and routines
     |
     | Six scenario tests + Founder acceptance
     v
M3 — Web & Software division setup
     |
     v
M4 — Small internal pilot project
     |
     v
M5 — QA, final report and lessons learned
     |
     | Founder decision
     v
STOP — Wait for authorization before expansion
```

Never combine all milestones into one large change.

---

# 11. Required Codex Milestone Report

At the end of each milestone, return:

```text
MILESTONE:
STATUS: PASS / PASS_WITH_NOTES / NEEDS_FIX / BLOCKED

1. Summary
2. Files created
3. Files modified
4. Existing work preserved
5. Validation performed
6. Exact test results
7. Security and privacy review
8. Cost / paid-service impact
9. Known limitations and unresolved questions
10. Founder decision required
11. Recommended next milestone
```

A milestone cannot be marked `PASS` unless its acceptance criteria have been verified.

---

# 12. Copy-and-Use Codex Prompt

Paste this into Codex after placing this file and the master specification in the selected repository:

> Read `AI_GROWTH_AGENCY_CENTRAL_OS.md` and `CODEX_IMPLEMENTATION_PLAN.md` completely.
>
> Implement the AI Growth Agency Central OS in this order only: **Phase 1 Foundation → Phase 2 Central AI CEO → Phase 3 AI Web & Software Development pilot.**
>
> Start with read-only repository discovery. Inspect the repository root, branch, Git status, existing files, current instructions, architecture, and validation commands. Preserve all staged and unstaged changes. Do not modify, create, stage, unstage, commit, push, reset, clean, stash, deploy, migrate, publish, send messages, install paid services, or spend money during discovery.
>
> Do not guess the repository path. If the correct repository is unclear, ask me to confirm it. First return the discovery report and a precise Phase 1 file-change plan. Wait for my explicit approval before editing.
>
> Keep the core system provider-neutral so Codex, Claude, Antigravity, Grok, and generic AI assistants can use the same Markdown policies and agent contracts. Keep Codex-specific guidance in `AGENTS.md` or `adapters/codex/`.
>
> Implement one milestone at a time. After each milestone, validate it, report exact evidence, list unresolved issues, and wait for my acceptance before moving to the next phase.
>
> The Founder is the final approver. Never send external messages, publish, spend money, sign or accept contracts, deploy to production, run production migrations, delete important data, or make client commitments without explicit approval for the exact action.
>
> Do not build all seven divisions now. Keep all seven in the long-term architecture, but implement only the Central AI CEO and one small internal AI Web & Software Development pilot in this scope.
>
> Never invent metrics, clients, tools, integrations, test results, or capabilities. Mark unknown information as `TBD`, `UNKNOWN`, or `NOT VERIFIED`.
>
> **Begin with discovery only. Do not create or edit files until I approve the repository and Phase 1 plan.**

---

# 13. Definition of Success

This implementation succeeds when:
- One dedicated repository has a clear, provider-neutral foundation.
- Policies, projects, risks, and approvals are inspectable in ordinary files.
- Codex can follow the Central AI CEO workflow without claiming unsupported autonomy.
- One division can take a project from intake through scoped execution, QA, and handoff.
- Important actions remain behind explicit Founder approval.
- Another AI assistant can continue the work using the same core documents.
- The final report clearly distinguishes verified results from unknowns.

**Build operating discipline before autonomy. Foundation first. Coordination second. One proven division third.**
