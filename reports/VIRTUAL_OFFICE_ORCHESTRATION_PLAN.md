# Virtual Office Agent Orchestration — proposed plan v1.0

**Status:** M11 and M12 implemented locally. M13 offline contract is ready for review. Live provider selection remains pending.  
**Coordinator:** Central AI CEO role  
**Implementation roles:** AI Automation & Agent Engineering, Web & Software Development  
**Scope:** Local, human-supervised Virtual Office

## Desired outcome

The Founder submits a project requirement. The office prepares a plan and task board, proposes role assignments, runs approved local work, records handoffs and review results, and surfaces decisions that need a human. Each role has a defined responsibility and produces evidence. The Founder retains approval of scope and high-impact actions.

## Current baseline

- Markdown policies, two documented divisions, role contracts, project records and a local Founder Dashboard exist.
- The dashboard records proposed handoffs and decisions. The automation pilot simulates intake and approval with fictional data.
- No autonomous multi-agent runtime or live provider integration has been verified. The existing automation pilot remains blocked with AC-09 NOT_TESTED.

## Proposed milestones

### M10 — Plan and scope

This document records the proposal. The Founder chooses priority, budget and the first implementation scope before execution.

### M11 — Local orchestration pilot

- Create a separate local module that accepts a fictional requirement and produces a plan, tasks, dependencies, proposed role assignments and handoffs.
- Use deterministic role handlers to demonstrate planning, a small local deliverable, functional review and a bounded fix/review cycle.
- Persist run IDs, task state, artifact references, review evidence and human-decision events in local records.
- Stop at missing inputs, failed reviews, exhausted retries or an approval gate. Resume only after the relevant recorded decision.
- Keep this pilot separate from the existing blocked automation pilot.

### M12 — Founder Dashboard workflow

- Add a requirement form, run view, task board, role handoff timeline and local notification inbox.
- Surface decisions with project/task, exact action, artifact version, destination, cost and conditions.
- Show current state and evidence. A notification is an in-app record; no external messages are sent.

### M13 — Provider adapter proposal

- Define a provider-neutral interface and compare available execution options once the Founder chooses a provider and budget.
- Run a separately approved, bounded local model-assisted pilot only after the provider, data handling and cost are confirmed.
- Preserve deterministic fixtures for repeatable tests. No paid API activation or external communication is included by default.

## Proposed task lifecycle

INTAKE → PROPOSED → AWAITING_OWNER_APPROVAL → APPROVED → IN_PROGRESS → IN_REVIEW → READY_FOR_OWNER_REVIEW.

Missing inputs lead to NEEDS_CLARIFICATION. Failed reviews lead to NEEDS_FIX and a bounded rework attempt. Exhausted attempts or unavailable dependencies lead to BLOCKED. Rejected approvals stop the affected work. Existing project state vocabulary remains authoritative.

## Role responsibilities

| Role | Output |
|---|---|
| Central AI CEO | Scope, priorities, plan and escalation |
| Division lead | Dependencies and proposed assignments |
| Specialist | Scoped local artifact and handoff |
| Functional QA | Evidence against acceptance criteria |
| Founder | Scope and gated-action decisions |

Role handlers in M11 are simulations. Independent AI employees are not claimed to be running.

## Acceptance evidence for M11

1. A complete fictional request produces a reproducible plan and task board.
2. Missing input produces a clarification state without fabricated fields.
3. Dependencies prevent a task from starting before its prerequisites complete.
4. A failed functional review triggers a bounded local rework attempt and records the outcome.
5. Duplicate requests do not create duplicate runs.
6. A pending or denied approval stops the gated action and creates a local notification.
7. A run can be inspected after restart using its stored records.

M12 requires browser verification of the board, timeline and notification inbox. M13 requires separate provider-specific acceptance evidence after approval.

## Boundaries and unknowns

- Proposed initial data is fictional and local only. No client systems, external messages, publication or production deployment are included.
- First milestone priority, time budget and provider preference remain TBD. No paid service is assumed.
- A simulated reviewer does not constitute independent human or model review.
- Additional business workflows can be added through role and workflow definitions after separate scope approval.

## Founder decision

M11 and M12 scope were approved by the Founder. See [the M11 project](../projects/virtual-office-orchestration/FINAL_REPORT.md), [M12 validation](VIRTUAL_OFFICE_M12_VALIDATION.md) and [M13 validation](VIRTUAL_OFFICE_M13_VALIDATION.md). A live model pilot requires a separate provider and budget decision. Approval does not authorize external actions or paid services.
