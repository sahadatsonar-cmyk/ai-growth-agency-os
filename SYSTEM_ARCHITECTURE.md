# System Architecture

## Operating model

```text
Founder / Human CEO
        |
        v
Central AI CEO / Chief of Staff (documented coordination role)
        |
        v
Division lead -> scoped specialist roles -> QA / review
        |
        v
Founder review -> explicit release approval where required
```

The Central AI CEO coordinates from repository records and does not make legal, financial, or final release decisions. At this stage it is a documented workflow, not an always-on service or autonomous runtime.

## Source of truth

- Provider-neutral policies and role contracts: `AGENCY_CHARTER.md`, `OPERATING_POLICIES.md`, `core/`
- Current operational state: `boards/`
- Project scope, decisions, approvals, and evidence: a project folder under `projects/` when created in an approved milestone
- Reusable process formats: `templates/`
- Integration status: `integrations/api-register.md`
- Stable agency knowledge index: `memory/INDEX.md`
- Provider-specific instructions: adapters that point to the same core policies

## Data flow and gates

Founder request -> intake -> proposed plan -> Founder scope/priority/budget approval -> scoped work -> specialist QA -> Founder final review -> exact release approval if needed -> measurement and lessons. A gate must be recorded before the restricted action. External systems are not assumed to be connected.

## Modularity and portability

Use ordinary Markdown and structured text as the shared contract. Provider adapters translate the same policy to verified platform capabilities; they do not duplicate or redefine business rules. Add modules only for an approved milestone. No dashboard, API, database, or background agent is implemented in this foundation.

## Security boundaries

Apply least privilege and client isolation. Keep secrets outside the repository. Grant each role only the project files and tools needed for its task. No production access or external integration is configured here.
