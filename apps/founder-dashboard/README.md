# Founder Dashboard

Local workspace for the AI Growth Agency Central OS. The frontend uses Next.js and the API uses Python FastAPI. Markdown files in the repository remain the source of truth.

## Run on Windows

Open two PowerShell windows. Start in the repository root.

### API

```powershell
Set-Location "apps/founder-dashboard"
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8000
```

### Dashboard

```powershell
Set-Location "apps/founder-dashboard/frontend"
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Both processes must remain running. Use Ctrl+C in each window to stop them. On subsequent starts, the environment creation and dependency installation steps can be skipped.

## Workflow

- Overview shows projects, dashboard tasks, pending requests and blocked projects.
- Open a project to add tasks, update task state or create an approval request.
- Approve or reject a request with a decision note. This records a local decision only and never executes the requested action.
- Reports displays existing QA_REPORT.md and FINAL_REPORT.md files.
- Use the top bar to switch between English and Bangla or light and dark themes.
- Divisions lists documented roles and their source paths. It does not establish that agents are running.
- CEO handoffs shows documented procedures and fictional simulation examples. A proposed handoff can be saved to the selected project's `HANDOFFS.md` for review. It does not execute work.
- Historical decisions and documented deliverables are displayed read-only with their source files. They remain in the original Markdown records.
- Virtual Office runs the M11 local simulation through a fictional requirement form. Select a run to inspect its task board, handoffs, artifacts and events.
- The Virtual Office provider list shows local Ollama availability and planned hosted options. With Ollama running and a local model installed, choose it in New fictional run. Review the SCOPE gate before resuming. See [local model setup](../../projects/virtual-office-orchestration/README.md#local-model-selection).
- Record a decision on each pending gate, then select Resume local run. The notification inbox supports local read acknowledgements.
- Run records are stored in `projects/virtual-office-orchestration/runs/`. Set `VIRTUAL_OFFICE_RUNS_DIR` before starting the API to use a different local directory.

## Records

The project list reads `boards/PROJECTS.md` and dashboard-created briefs under `projects/`. New projects receive a unique directory and a `BRIEF.md` awaiting owner approval. Dashboard tasks and requests are appended to `TASKS.md` and `APPROVALS.md` as named Markdown sections. Updates affect those sections. Existing decisions are read from approval and brief sections containing a decision. Existing checklists and brief/report deliverables are shown as documented work. Free-form documents remain in place, and unrecognized formats can still be read directly from their source.

## Validation

From the dashboard directory run `.\.venv\Scripts\python.exe -m unittest discover -s backend -p "test_*.py"` and from `frontend` run `npm run build`. The tests use temporary project records.

The dashboard is a local pilot. It does not deploy services, connect external integrations or provide independent security approval. Existing acceptance and QA records remain authoritative.

## Layout

- `frontend/` — Next.js interface and local API rewrite
- `backend/` — FastAPI routes and Markdown record operations
- `backend/requirements.txt` — Python dependencies
