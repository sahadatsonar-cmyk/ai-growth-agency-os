"""Local dashboard integration for the M11 deterministic simulation."""
from pathlib import Path
from threading import Lock
import os
import sys

ROOT = Path(__file__).resolve().parents[3]
MODULE = ROOT / "projects" / "virtual-office-orchestration"
sys.path.insert(0, str(MODULE))
import office_orchestrator as office

WRITE_LOCK = Lock()
RUNS_DIR = Path(os.environ.get("VIRTUAL_OFFICE_RUNS_DIR", office.DEFAULT_RUNS))


def list_runs(base=None):
    base = Path(base or RUNS_DIR)
    if not base.exists():
        return []
    return sorted((office.load(base, path.parent.name) for path in base.glob("*/run.json")),
                  key=lambda run: run["created"], reverse=True)


def create(request, mode="clean", base=None):
    with WRITE_LOCK:
        return office.start(base or RUNS_DIR, request, mode)


def decision(run_id, gate, artifact, destination, choice, note, base=None):
    with WRITE_LOCK:
        return office.decide(base or RUNS_DIR, run_id, gate, artifact, destination,
                             choice, "Founder", note)


def resume(run_id, base=None):
    with WRITE_LOCK:
        return office.resume(base or RUNS_DIR, run_id)


def acknowledge(run_id, index, base=None):
    base = Path(base or RUNS_DIR)
    with WRITE_LOCK:
        run = office.load(base, run_id)
        if index < 0 or index >= len(run["notifications"]):
            raise ValueError("Notification not found")
        read = run.setdefault("read_notifications", [])
        if index not in read:
            read.append(index)
            office.save(base / run_id, run)
        return run


def get(run_id):
    return office.load(RUNS_DIR, run_id)


def artifact(run_id, version):
    run = get(run_id)
    item = next((a for a in run["artifacts"] if a["version"] == version), None)
    if not item:
        raise FileNotFoundError("Artifact not found")
    content = (RUNS_DIR / run_id / item["path"]).read_text(encoding="utf-8")
    return {**item, "content": content}
