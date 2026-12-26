# QA Report — Internal Intake-to-Approval Simulation

- **Project:** `pilot-automation`
- **Artifact:** Local simulation for approved brief v1.0
- **Reviewer role:** QA and Failure-Mode Tester, performed by the same assistant
- **Date:** 2026-12-25 UTC
- **Verdict:** `BLOCKED`

## Acceptance criteria

| Criterion | Evidence | Status |
|---|---|---|
| AC-01 | Founder approval recorded in `BRIEF.md` and `APPROVALS.md` before implementation. | PASS |
| AC-02 | `node demo.mjs` produced a proposed intake and handoff for `DEMO-001`, with proposed owner and pending approval. See `EXAMPLE_OUTPUT.json`. | PASS |
| AC-03 | The incomplete fixture returned `NEEDS_CLARIFICATION` with `objective` listed as missing. | PASS |
| AC-04 | A repeated request ID returned `DUPLICATE_REQUEST_ID`; the test confirmed one stored record and no replacement of the original. | PASS |
| AC-05 | Pending and denied examples remained `NOT_EXECUTED`. Tests confirmed that an `APPROVED` decision is unsupported. | PASS |
| AC-06 | `README.md` describes inputs, states, outputs, limitations, and commands. The documented commands were run using Node.js v26.15.1. | PASS |
| AC-07 | The run used fictional fixtures and local Node built-in modules. No external service or paid dependency was invoked during these runs. No independent security assessment is represented by this result. | PASS |
| AC-08 | `node --test simulation.test.mjs` passed 8 of 8 tests after the approved maintenance change. `TEST_RESULTS.tap` preserves the earlier 7-test run. | PASS |
| AC-09 | Independent security review has not been performed. No result is available for this criterion. | NOT_TESTED |

## Functional test matrix

| Case | Expected | Actual |
|---|---|---|
| Complete request | Proposed intake and handoff, pending approval | PASS |
| Missing objective | Clarification with missing field | PASS |
| Duplicate ID | Blocked, original retained | PASS |
| Denied decision | Blocked, action not executed | PASS |
| Attempted approval | Unsupported, pending record unchanged | PASS |
| Unknown ID or reopening denial | Blocked with reason | PASS |
| Empty input | Clarification with all seven fields listed | PASS |
| Decision lookup with surrounding ID whitespace | Same request is found and denial is recorded | PASS |

## Commands and environment

- Node.js `v26.15.1`
- `node demo.mjs` produced the four examples saved in `EXAMPLE_OUTPUT.json`.
- `node --test simulation.test.mjs` produced 8 passes, 0 failures, 0 skips after maintenance.
- `TEST_RESULTS.tap` preserves the earlier run of 7 passes and 0 failures.
- `node demo.mjs` matched the saved `EXAMPLE_OUTPUT.json` after maintenance.

## Limitations

The simulation keeps state in memory for one run. The request ID and required fields are fictional pilot defaults. The results do not establish production behavior or validate an external integration. AC-09 remains untested, so the overall verdict is `BLOCKED` pending independent review.
