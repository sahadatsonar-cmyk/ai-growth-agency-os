# Internal Intake-to-Approval Workflow Simulation

This local simulation uses fictional records. It produces a proposed intake, handoff, and pending approval request. It never performs the requested action. No external service or background process is connected.

## Run

Use Node.js 20 or newer. From this directory, run `node demo.mjs` to print the four example outcomes. Run `node --test simulation.test.mjs` to check the local behavior. No package installation is required.

## Workflow and data

1. Submit a fictional request with `requestId`, `title`, `objective`, `proposedOwner`, `action`, `artifactVersion`, and `destination`.
2. Missing or blank fields produce `NEEDS_CLARIFICATION` with the field names. Incomplete inputs do not reserve an ID.
3. A complete request produces a `PROPOSED` intake and handoff, plus an approval request with `PENDING` status. The request state is `AWAITING_OWNER_APPROVAL`.
4. A repeated request ID returns `DUPLICATE_REQUEST_ID` and leaves the original record in place. Submission and decision lookup both trim surrounding whitespace from IDs. This rule applies only within one in-memory run.
5. A simulated denial changes the request to `BLOCKED`. The simulation accepts only pending or denied decisions and cannot execute the action. An unknown ID or unsupported decision is reported as blocked.

The required fields and request ID rule are pilot defaults for fictional examples. They do not establish production business rules. State is in memory and resets on each run.

## Handoff

`fixtures.mjs` contains the example inputs. `simulation.mjs` contains the workflow. `demo.mjs` prints the outcomes. `simulation.test.mjs` contains the local behavior checks. `EXAMPLE_OUTPUT.json` and `TEST_RESULTS.tap` preserve the recorded run. See `QA_REPORT.md` and `FINAL_REPORT.md` for results and limitations. The Founder owns any real approval decision. A real integration requires a separate scope and approval.

Functional tests cover the local workflow only. AC-09 remains `NOT_TESTED` and the overall QA verdict remains `BLOCKED` until documented independent review evidence is available.
