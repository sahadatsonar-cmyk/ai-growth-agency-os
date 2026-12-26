"""Read-only views of existing office records and documented roles."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[3]


def read(path):
    return path.read_text(encoding="utf-8-sig") if path.is_file() else ""


def sections(text, level=2):
    matches = list(re.finditer(r"^" + "#" * level + r" ([^\n]+)$", text, re.M))
    result = []
    for match in matches:
        remainder = text[match.end():]
        boundary = re.search(r"^#{1," + str(level) + r"} ", remainder, re.M)
        result.append((match.group(1), remainder[:boundary.start() if boundary else len(remainder)].strip()))
    return result


def bullet_fields(text):
    result = {}
    for line in text.splitlines():
        match = re.match(r"^-\s+(?:\*\*(.+?):\*\*|([^:]+):)\s*(.+)$", line)
        if match:
            result[(match.group(1) or match.group(2)).strip().lower()] = match.group(3).strip().strip("`")
    return result


def historical_approvals(folder):
    records = []
    for filename in ("APPROVALS.md", "BRIEF.md"):
        for title, body in sections(read(folder / filename)):
            if title.startswith("Dashboard request "):
                continue
            fields = bullet_fields(body)
            if "decision" not in fields:
                continue
            records.append({"title": title, "state": fields["decision"],
                            "source": filename, "content": body})
    return records


def documented_work(folder):
    records = []
    for filename in ("TASKS.md", "BRIEF.md", "FINAL_REPORT.md"):
        for title, body in sections(read(folder / filename)):
            if title.startswith("Dashboard task "):
                continue
            if filename == "TASKS.md":
                for state, text in re.findall(r"^-\s+\[([ xX])\]\s+(.+)$", body, re.M):
                    records.append({"title": text, "state": "DONE" if state.lower() == "x" else "TODO",
                                    "source": filename, "section": title})
            elif title.lower() in ("proposed deliverables", "deliverables"):
                for item in re.findall(r"^\s*(?:\d+\.|-)\s+(.+)$", body, re.M):
                    records.append({"title": item, "state": "DOCUMENTED", "source": filename, "section": title})
    return records


def division_catalog():
    divisions = []
    for folder in sorted((ROOT / "divisions").iterdir()):
        if not folder.is_dir():
            continue
        intro = read(folder / "README.md")
        heading = re.search(r"^# (.+)$", intro, re.M)
        roles = []
        for path in sorted((folder / "roles").glob("*.md")):
            name = path.stem.replace("-", " ").title()
            roles.append({"name": name, "source": path.relative_to(ROOT).as_posix()})
        divisions.append({"id": folder.name, "name": heading.group(1) if heading else folder.name,
                          "roles": roles, "source": (folder / "README.md").relative_to(ROOT).as_posix()})
    ceo = read(ROOT / "agents" / "central-ai-ceo.md")
    routines = [{"name": m.group(1), "content": body} for title, body in sections(ceo, 3)
                if (m := re.fullmatch(r"`([A-Z_]+)`", title))]
    return {"divisions": divisions, "routines": routines}


def handoff_examples(folder):
    # The example output belongs to the simulation and is never an actual assignment.
    if folder.name != "pilot-automation":
        return []
    import json
    try:
        data = json.loads(read(folder / "EXAMPLE_OUTPUT.json") or "{}")
    except (ValueError, TypeError):
        return []
    return [{"scenario": name, "content": value["handoff"], "source": "EXAMPLE_OUTPUT.json"}
            for name, value in data.items() if isinstance(value, dict) and value.get("handoff")]
