# Virtual Office M13 — provider integration plan

**Status:** Offline contract implemented, live provider decision pending  
**Scope:** Provider-neutral draft interface and bounded local verification

## Delivered

- `provider_contract.py` defines a draft request, section, result, provider metadata and a provider protocol.
- The local deterministic adapter produces the existing fictional draft. The orchestrator records provider provenance on new artifacts.
- A provider failure blocks the local run and creates a notification. Functional review and Founder gates remain in place.
- Virtual Office displays the provider metadata when present. Older artifacts retain their original records.

## Execution options

| Option | Proposed use | Decision still needed |
|---|---|---|
| Deterministic local adapter | Repeatable fixtures and workflow validation | Already available, no model inference |
| Local model adapter | Candidate for a model-assisted local pilot | Model, hardware capacity, runtime, operating cost and quality evidence |
| Hosted model adapter | Candidate for a separately approved model-assisted pilot | Provider, model/version, permitted data, current pricing, usage limits and budget |

These are design options. No vendor availability, pricing or model performance has been verified for this office.

## Live pilot proposal

1. Founder selects the provider and model, permitted data and a maximum budget with currency and time period.
2. Verify current provider terms, pricing and limits for the selected option before committing to use.
3. Record an exact pilot scope, artifact destination, cost ceiling, acceptance criteria and Founder decision.
4. Implement the selected adapter and evaluate it against fictional fixtures in the approved scope.
5. Report observed results, usage and cost evidence. Stop at the approved limits or when inputs are missing.

No live model call or paid service is authorized by this document. Provider selection and budget remain `TBD`.

## Validation

The provider contract tests cover repeatability, recorded provenance and a blocked run on provider failure. Existing orchestration and dashboard tests cover the local workflow. See the milestone validation report for exact results.
