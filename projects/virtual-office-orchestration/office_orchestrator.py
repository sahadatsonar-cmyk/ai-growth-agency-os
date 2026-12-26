"""Deterministic, local-only Virtual Office orchestration pilot."""
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
from uuid import uuid4
import json
from provider_contract import DeterministicDraftProvider, DraftProvider, DraftRequest

DEFAULT_RUNS = Path(__file__).resolve().parent / "runs"
ROLES = {
    "web-software": ("web-frontend-fullstack-engineer", "web-qa-engineer"),
    "automation-agents": ("workflow-builder", "qa-failure-mode-tester"),
}
MAX_REWORK = 1


def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def digest(value):
    data = json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return sha256(data.encode("utf-8")).hexdigest()[:16]


def save(folder, run):
    folder.mkdir(parents=True, exist_ok=True)
    temporary = folder / "run.json.tmp"
    temporary.write_text(json.dumps(run, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temporary.replace(folder / "run.json")


def load(base, run_id):
    if not isinstance(run_id, str) or len(run_id) != 32 or any(c not in "0123456789abcdef" for c in run_id):
        raise ValueError("Invalid run ID")
    return json.loads((Path(base) / run_id / "run.json").read_text(encoding="utf-8"))


def event(run, kind, **details):
    run["events"].append({"at": now(), "kind": kind, **details})


def notify(run, reason):
    run["notifications"].append({"at": now(), "reason": reason, "state": run["state"]})


def gate(run, name, action, artifact, destination):
    item = {"id": name, "action": action, "artifact": artifact, "destination": destination,
            "cost": "Local simulation, no paid service", "conditions": "Founder decision required",
            "decision": "PENDING"}
    run["gates"][name] = item
    run["state"] = "AWAITING_OWNER_APPROVAL"
    notify(run, name)
    event(run, "GATE_REQUESTED", gate=name)


def start(base, request, review_mode="clean"):
    if not isinstance(request, dict):
        raise ValueError("Request must be a JSON object")
    if review_mode not in ("clean", "repairable", "persistent"):
        raise ValueError("Unknown review mode")
    fingerprint = digest({"request": request, "review_mode": review_mode})
    request_id = str(request.get("request_id") or "").strip()
    base = Path(base)
    if request_id and base.exists():
        for path in sorted(base.glob("*/run.json")):
            previous = json.loads(path.read_text(encoding="utf-8"))
            if previous["request_id"] == request_id:
                if previous["fingerprint"] != fingerprint:
                    raise ValueError("Request ID already exists with different input")
                return previous
    run = {"run_id": uuid4().hex, "request_id": request_id, "fingerprint": fingerprint,
           "request": request, "review_mode": review_mode, "state": "INTAKE",
           "created": now(), "tasks": [], "gates": {}, "reviews": [], "artifacts": [],
           "events": [], "notifications": [], "assignments": [], "handoffs": [], "handoff": None, "execution": "NOT_EXECUTED"}
    folder = base / run["run_id"]
    missing = [key for key in ("request_id", "title", "objective", "division")
               if not isinstance(request.get(key), str) or not request[key].strip()]
    criteria = request.get("acceptance_criteria")
    if not isinstance(criteria, list) or not criteria or any(not isinstance(c, str) or not c.strip() for c in criteria):
        missing.append("acceptance_criteria")
    sections = request.get("deliverable_sections")
    if not isinstance(sections, list) or not sections or any(
        not isinstance(s, dict) or any(not isinstance(s.get(k), str) or not s[k].strip()
                                       for k in ("title", "content")) for s in sections
    ):
        missing.append("deliverable_sections")
    if request.get("fictional") is not True:
        missing.append("fictional=true")
    selected_provider = request.get("provider", "local-deterministic")
    if selected_provider not in ("local-deterministic", "ollama"):
        missing.append("supported local provider")
    if selected_provider == "ollama" and (not isinstance(request.get("model"), str) or not request["model"].strip()):
        missing.append("local model")
    if not missing and request["division"] not in ROLES:
        missing.append("supported division")
    if missing:
        run.update(state="NEEDS_CLARIFICATION", missing_fields=missing)
        notify(run, "Missing or unsupported input")
        event(run, "CLARIFICATION_REQUIRED", fields=missing)
        save(folder, run)
        return run
    specialist, reviewer = ROLES[request["division"]]
    run["tasks"] = [
        {"id": "T1", "title": "Prepare plan", "role": "central-ai-ceo", "depends_on": [], "state": "DONE"},
        {"id": "T2", "title": "Coordinate assignments", "role": request["division"] + "-lead", "depends_on": ["T1"], "state": "TODO"},
        {"id": "T3", "title": "Draft local deliverable", "role": specialist, "depends_on": ["T2"], "state": "TODO"},
        {"id": "T4", "title": "Functional review", "role": reviewer, "depends_on": ["T3"], "state": "TODO"},
        {"id": "T5", "title": "Prepare Founder handoff", "role": "central-ai-ceo", "depends_on": ["T4"], "state": "TODO"},
    ]
    event(run, "PLAN_PROPOSED", tasks=[t["id"] for t in run["tasks"]])
    gate(run, "SCOPE", "Run the local fictional plan", "plan-" + digest([run["request"], run["tasks"]]), "local pilot")
    if selected_provider == "ollama":
        run["gates"]["SCOPE"]["action"] = "Run the local fictional plan with Ollama model " + request["model"]
        run["gates"]["SCOPE"]["cost"] = "Local compute and electricity; no hosted service intended"
    save(folder, run)
    return run


def decide(base, run_id, gate_id, artifact, destination, decision, approver, note):
    run = load(base, run_id)
    item = run["gates"].get(gate_id)
    if run["state"] != "AWAITING_OWNER_APPROVAL" or not item or item["decision"] != "PENDING":
        raise ValueError("No matching pending gate")
    if artifact != item["artifact"] or destination != item["destination"]:
        raise ValueError("Decision must match the recorded artifact and destination")
    if decision not in ("APPROVED", "DENIED") or approver != "Founder" or not note.strip():
        raise ValueError("Founder, decision and note are required")
    item.update(decision=decision, approver=approver, note=note, recorded=now())
    event(run, "FOUNDER_DECISION", gate=gate_id, decision=decision, artifact=artifact, destination=destination)
    if decision == "DENIED":
        run["state"] = "BLOCKED"
        notify(run, "Founder denied " + gate_id)
    else:
        run["state"] = "APPROVED"
    save(Path(base) / run_id, run)
    return run


def begin_task(run, task_id):
    tasks = {t["id"]: t for t in run["tasks"]}
    task = tasks[task_id]
    if any(tasks[dep]["state"] != "DONE" for dep in task["depends_on"]):
        raise ValueError("Task dependencies are incomplete")
    task["state"] = "IN_PROGRESS"
    event(run, "TASK_STARTED", task=task_id, role=task["role"])


def finish_task(run, task_id):
    next(t for t in run["tasks"] if t["id"] == task_id)["state"] = "DONE"
    event(run, "TASK_COMPLETED", task=task_id)


def record_handoff(run, from_role, to_role, task, artifact):
    run["handoffs"].append({"from": from_role, "to": to_role, "task": task,
                            "artifact": artifact, "at": now()})


def draft_text(request, omit_criteria=False):
    return DeterministicDraftProvider(omit_criteria).generate(DraftRequest.from_mapping(request)).content


def review_text(request, content):
    checks = {"title": content.startswith("# " + request["title"] + "\n"),
              "objective": request["objective"] in content,
              "sections": all(f"### {s['title']}\n{s['content']}" in content for s in request["deliverable_sections"]),
              "criteria": all("- " + c in content for c in request["acceptance_criteria"])}
    return {"verdict": "PASS" if all(checks.values()) else "NEEDS_FIX", "checks": checks}


def resume(base, run_id, *, provider: DraftProvider | None = None):
    run = load(base, run_id)
    folder = Path(base) / run_id
    if run["state"] != "APPROVED":
        raise ValueError("A matching Founder approval is required before resuming")
    if run["gates"].get("HANDOFF", {}).get("decision") == "APPROVED":
        artifact = run["artifacts"][-1]
        content = (folder / artifact["path"]).read_text(encoding="utf-8")
        if (digest(content) != artifact["version"] or run["gates"]["HANDOFF"]["artifact"] != artifact["version"]
                or not run["reviews"] or run["reviews"][-1]["verdict"] != "PASS"):
            raise ValueError("Reviewed artifact no longer matches the recorded version")
        begin_task(run, "T5")
        run["handoff"] = {"artifact": run["artifacts"][-1]["version"], "next_owner": "Founder",
                          "execution": "NOT_EXECUTED", "limitations": "Local simulation only"}
        finish_task(run, "T5")
        run["state"] = "READY_FOR_OWNER_REVIEW"
        event(run, "HANDOFF_PREPARED")
        save(folder, run)
        return run
    if run["gates"]["SCOPE"]["decision"] != "APPROVED" or "HANDOFF" in run["gates"]:
        raise ValueError("Scope approval is required")
    run["state"] = "IN_PROGRESS"
    begin_task(run, "T2")
    run["assignments"] = [{"task": task["id"], "role": task["role"], "assigned_by": "division lead",
                           "state": "PROPOSED"} for task in run["tasks"] if task["id"] in ("T3", "T4")]
    event(run, "ASSIGNMENTS_RECORDED", tasks=[a["task"] for a in run["assignments"]])
    finish_task(run, "T2")
    specialist, reviewer = ROLES[run["request"]["division"]]
    lead = run["request"]["division"] + "-lead"
    record_handoff(run, "central-ai-ceo", lead, "T2", run["gates"]["SCOPE"]["artifact"])
    for attempt in range(MAX_REWORK + 1):
        record_handoff(run, lead, specialist, "T3", run["gates"]["SCOPE"]["artifact"])
        begin_task(run, "T3")
        omit = run["review_mode"] == "persistent" or (run["review_mode"] == "repairable" and attempt == 0)
        try:
            if provider is not None:
                adapter = provider
            elif run["request"].get("provider") == "ollama":
                from ollama_provider import OllamaDraftProvider
                adapter = OllamaDraftProvider(run["request"]["model"])
            else:
                adapter = DeterministicDraftProvider(omit)
            result = adapter.generate(DraftRequest.from_mapping(run["request"]))
            content = result.content
            provenance = result.metadata()
        except Exception:
            next(t for t in run["tasks"] if t["id"] == "T3")["state"] = "BLOCKED"
            run["state"] = "BLOCKED"
            event(run, "PROVIDER_FAILURE", task="T3")
            notify(run, "Draft provider failed")
            save(folder, run)
            return run
        filename = f"deliverable-v{attempt + 1}.md"
        (folder / filename).write_text(content, encoding="utf-8")
        artifact = {"path": filename, "version": digest(content), "provider": provenance}
        run["artifacts"].append(artifact)
        finish_task(run, "T3")
        record_handoff(run, specialist, reviewer, "T4", artifact["version"])
        begin_task(run, "T4")
        result = {**review_text(run["request"], content), "artifact": artifact["version"], "attempt": attempt + 1}
        run["reviews"].append(result)
        event(run, "FUNCTIONAL_REVIEW", **result)
        if result["verdict"] == "PASS":
            finish_task(run, "T4")
            record_handoff(run, reviewer, "central-ai-ceo", "T5", artifact["version"])
            gate(run, "HANDOFF", "Simulate final handoff for Founder review", artifact["version"], "local Founder handoff")
            break
        next(t for t in run["tasks"] if t["id"] == "T4")["state"] = "NEEDS_FIX"
        next(t for t in run["tasks"] if t["id"] == "T3")["state"] = "NEEDS_FIX"
        event(run, "REWORK_REQUESTED", attempt=attempt + 1)
    else:
        run["state"] = "BLOCKED"
        notify(run, "Functional review failed after bounded rework")
    save(folder, run)
    return run
