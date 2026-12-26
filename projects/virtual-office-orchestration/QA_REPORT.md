# M11 functional QA report

**Verdict:** PASS for the approved local simulation scope  
**Evidence:** [TEST_RESULTS.txt](TEST_RESULTS.txt), [EXAMPLE_OUTPUT.json](EXAMPLE_OUTPUT.json)

| M11 acceptance | Evidence |
|---|---|
| Complete request creates plan and board | `test_plan_and_duplicate` |
| Missing input requires clarification | `test_missing_input` |
| Dependencies and pending gates stop work | `test_dependency_and_pending_gate` |
| Functional failure triggers bounded rework | `test_rework_review_and_persistence`, `test_failed_review_stops_after_bounded_rework` |
| Duplicate requests do not create duplicate runs | `test_plan_and_duplicate` |
| Denied approval blocks progress and notifies | `test_denial_and_mismatched_decision` |
| Runs survive process restart | `test_cli_demo_and_restart`, `test_rework_review_and_persistence` |

The artifact-version check also passed in `test_changed_artifact_requires_new_review`.

## Commands and results

- Python unittest discovery: 8 tests passed, exit 0.
- CLI demo: exit 0, five tasks, two proposed assignments, six handoffs, review sequence NEEDS_FIX then PASS.
- Demo end state: READY_FOR_OWNER_REVIEW. External execution: NOT_EXECUTED.

## Limitations

Role handlers and Founder decisions in the demo are fictional. Review checks field and section presence, and does not establish the quality of arbitrary deliverables. Independent agents, model providers, dashboard run controls and background scheduling are not implemented. The pilot assumes a single local writer.
