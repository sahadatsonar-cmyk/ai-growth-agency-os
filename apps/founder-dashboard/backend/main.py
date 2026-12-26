from typing import Literal
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from records import project_list, detail, create_project, append_item, update_item, stamp
from catalog import division_catalog
import office_service as office

app = FastAPI(title='Agency Founder Workspace', version='0.1.0')
TaskState = Literal['TODO', 'IN_PROGRESS', 'DONE', 'BLOCKED']
Decision = Literal['APPROVED', 'REJECTED']


class ProjectInput(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    division: str = Field(min_length=1, max_length=120)
    objective: str = Field(min_length=1, max_length=4000)
    owner: str = Field(default='Founder', min_length=1, max_length=120)


class TaskInput(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    owner: str = Field(default='TBD', min_length=1, max_length=120)


class TaskUpdate(BaseModel):
    state: TaskState


class ApprovalInput(BaseModel):
    action: str = Field(min_length=1, max_length=300)
    artifact: str = Field(min_length=1, max_length=200)
    destination: str = Field(min_length=1, max_length=200)
    risk: str = Field(min_length=1, max_length=500)


class DecisionInput(BaseModel):
    decision: Decision
    note: str = Field(min_length=1, max_length=500)


class HandoffInput(BaseModel):
    task: str = Field(min_length=1, max_length=200)
    role: str = Field(min_length=1, max_length=120)
    inputs: str = Field(min_length=1, max_length=500)
    outputs: str = Field(min_length=1, max_length=500)
    approval: str = Field(min_length=1, max_length=500)


class OfficeSection(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    content: str = Field(min_length=1, max_length=1000)


class OfficeRequest(BaseModel):
    request_id: str = Field(min_length=1, max_length=100)
    fictional: Literal[True]
    title: str = Field(min_length=1, max_length=120)
    objective: str = Field(min_length=1, max_length=4000)
    division: Literal["web-software", "automation-agents"]
    acceptance_criteria: list[str] = Field(min_length=1, max_length=20)
    deliverable_sections: list[OfficeSection] = Field(min_length=1, max_length=20)
    review_mode: Literal["clean", "repairable", "persistent"] = "clean"
    provider: Literal["local-deterministic", "ollama"] = "local-deterministic"
    model: str | None = Field(default=None, max_length=200)


class OfficeDecision(BaseModel):
    gate: Literal["SCOPE", "HANDOFF"]
    artifact: str = Field(min_length=1, max_length=200)
    destination: str = Field(min_length=1, max_length=200)
    decision: Literal["APPROVED", "DENIED"]
    note: str = Field(min_length=1, max_length=500)


def found(operation, *args):
    try:
        return operation(*args)
    except KeyError as exc:
        raise HTTPException(status_code=404, detail=str(exc.args[0])) from exc


@app.get('/api/projects')
def list_projects():
    return project_list()


@app.get('/api/catalog')
def get_catalog():
    return division_catalog()


@app.get('/api/projects/{project_id}')
def get_project(project_id: str):
    return found(detail, project_id)


@app.post('/api/projects', status_code=201)
def add_project(data: ProjectInput):
    return create_project(data.title, data.division, data.objective, data.owner)


@app.post('/api/projects/{project_id}/tasks', status_code=201)
def add_task(project_id: str, data: TaskInput):
    return found(append_item, project_id, 'TASKS.md', 'task', {'Title': data.title, 'State': 'TODO', 'Owner': data.owner})


@app.patch('/api/projects/{project_id}/tasks/{item_id}')
def change_task(project_id: str, item_id: str, data: TaskUpdate):
    return found(update_item, project_id, 'TASKS.md', 'task', item_id, {'State': data.state})


@app.post('/api/projects/{project_id}/approvals', status_code=201)
def add_approval(project_id: str, data: ApprovalInput):
    return found(append_item, project_id, 'APPROVALS.md', 'request', {
        'Action': data.action, 'Artifact': data.artifact, 'Destination': data.destination,
        'Risk and cost': data.risk, 'Decision': 'PENDING', 'Recorded': stamp(), 'Note': 'Awaiting Founder decision'})


@app.patch('/api/projects/{project_id}/approvals/{item_id}')
def decide(project_id: str, item_id: str, data: DecisionInput):
    return found(update_item, project_id, 'APPROVALS.md', 'request', item_id, {
        'Decision': data.decision, 'Recorded': stamp(), 'Note': data.note + ' | Founder decision recorded locally'})


@app.post('/api/projects/{project_id}/handoffs', status_code=201)
def add_handoff(project_id: str, data: HandoffInput):
    return found(append_item, project_id, 'HANDOFFS.md', 'handoff', {
        'Task': data.task, 'Role': data.role, 'Inputs': data.inputs, 'Outputs': data.outputs,
        'Approval needed': data.approval, 'State': 'PROPOSED', 'Recorded': stamp()})


def office_call(operation, *args):
    try:
        return operation(*args)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail="Run not found") from exc
    except ValueError as exc:
        raise HTTPException(status_code=409, detail=str(exc)) from exc


@app.get('/api/office/runs')
def office_runs():
    return office_call(office.list_runs)


@app.get('/api/office/providers')
def office_providers():
    from ollama_provider import provider_catalog
    return provider_catalog()


@app.post('/api/office/runs', status_code=201)
def office_start(data: OfficeRequest):
    request = data.model_dump(exclude={'review_mode', 'provider', 'model'})
    if data.provider == 'ollama':
        request.update(provider=data.provider, model=data.model)
    return office_call(office.create, request, data.review_mode)


@app.get('/api/office/runs/{run_id}')
def office_run(run_id: str):
    return office_call(office.get, run_id)


@app.get('/api/office/runs/{run_id}/artifacts/{version}')
def office_artifact(run_id: str, version: str):
    return office_call(office.artifact, run_id, version)


@app.post('/api/office/runs/{run_id}/decisions')
def office_decide(run_id: str, data: OfficeDecision):
    return office_call(office.decision, run_id, data.gate, data.artifact, data.destination, data.decision, data.note)


@app.post('/api/office/runs/{run_id}/resume')
def office_resume(run_id: str):
    return office_call(office.resume, run_id)


@app.post('/api/office/runs/{run_id}/notifications/{index}/read')
def office_read(run_id: str, index: int):
    return office_call(office.acknowledge, run_id, index)
