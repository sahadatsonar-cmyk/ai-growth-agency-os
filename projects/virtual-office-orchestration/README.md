# Virtual Office local orchestration

This M11 pilot uses deterministic role handlers. It does not run independent AI models or send external notifications. Run records are saved locally under `runs/` as JSON with versioned Markdown artifacts.

## Quick demo

From this folder, with Python 3.10 or later available:

```powershell
python office_cli.py demo
python -m unittest discover -s . -p "test_*.py" -v
```

The demo uses fictional Founder decisions and defaults to a repairable review failure. Use `demo --review-mode persistent` with a separate `--runs-dir` to see a blocked run. If Python is not on PATH, the workspace's dashboard environment can be used from this folder as `..\..\apps\founder-dashboard\.venv\Scripts\python.exe`.

## Review a run manually

```powershell
python office_cli.py start --input example-request.json --review-mode repairable
python office_cli.py show RUN_ID
```

Read the returned `SCOPE` gate, then record an explicit local decision using its exact artifact and destination. Replace the placeholders with values from the run.

```powershell
python office_cli.py decide RUN_ID --gate SCOPE --artifact ARTIFACT --destination "local pilot" --decision APPROVED --approver Founder --note "Reviewed local fictional scope"
python office_cli.py resume RUN_ID
```

After a passing review, the run pauses at `HANDOFF`. Review the artifact and record a decision with the exact values shown. Then resume again. A denial blocks the run. No external action is executed.

Use `--runs-dir PATH` before the command to choose a different local record directory. Repeating the same request ID and input returns the existing run. Changed input requires a new request ID.

## Input and behavior

See `example-request.json`. Required fields are request ID, title, objective, supported division, acceptance criteria, deliverable sections and `fictional: true`. Supported divisions are `web-software` and `automation-agents`. Sections contain a title and content.

The functional reviewer checks the presence of the supplied fields and sections. It cannot judge semantic correctness. Rework is limited to one additional attempt. The pilot assumes one local process writes a run at a time. It has no background scheduler.

The saved `EXAMPLE_OUTPUT.json` is a fictional demonstration. Decisions in it do not authorize real work.

## Provider contract

`provider_contract.py` defines the provider-neutral draft interface. The default adapter is deterministic and offline. New artifacts include provider provenance, with unknown model and token usage left empty. A provider failure blocks the run and records a local notification.

## Local model selection

The Virtual Office form offers Ollama when the local runtime reports installed models. Select a model explicitly, create the fictional plan, review the SCOPE decision, and resume. Model and observed token counts are recorded with the draft. A failed or unavailable model blocks the run. The deterministic option remains available without Ollama.

Install Ollama from [the official site](https://ollama.com/download) if needed. Choose a locally runnable model appropriate for your hardware from [the model library](https://ollama.com/search), then run the following with the chosen model name substituted. Downloads use disk space and network bandwidth.

```powershell
ollama list
ollama pull MODEL_NAME
```

Keep Ollama running locally on its default port 11434 and refresh Virtual Office. Cloud-tagged entries are excluded from the selector. Use locally downloaded models for this pilot. No model is downloaded by the application. A local run consumes machine resources and electricity.

Gemini, Groq and a future hosted API appear as planned options. They are not callable in this pilot. Free allowances depend on model, account and current limits. Before enabling a hosted adapter, record the selected model, data, destination, budget and Founder approval. See [provider options](../../reports/VIRTUAL_OFFICE_LOCAL_MODELS.md).

See [the M13 plan](../../reports/VIRTUAL_OFFICE_M13_PROVIDER_PLAN.md) for the provider contract.
