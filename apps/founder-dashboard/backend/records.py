"""Read and write the local Markdown records used by the Founder workspace."""
from pathlib import Path
from datetime import datetime, timezone
from threading import Lock
from uuid import uuid4
import re
from catalog import historical_approvals, documented_work, handoff_examples

ROOT = Path(__file__).resolve().parents[3]
PROJECTS = ROOT / 'projects'
BOARD = ROOT / 'boards' / 'PROJECTS.md'
WRITE_LOCK = Lock()


def stamp():
    return datetime.now(timezone.utc).isoformat(timespec='seconds')


def read(path):
    return path.read_text(encoding='utf-8-sig') if path.exists() else ''


def field(text, label):
    match = re.search(r'^- \*\*' + re.escape(label) + r':\*\*\s*(.+)$', text, re.M)
    return match.group(1).strip().strip('`') if match else ''


def line(value):
    return ' '.join(str(value).splitlines()).strip()


def sections(text, kind):
    pattern = r'^## Dashboard ' + kind + r' ([a-z0-9-]+)\s*\n(.*?)(?=^## |\Z)'
    return list(re.finditer(pattern, text, re.M | re.S))


def project_list():
    projects = {}
    for row in read(BOARD).splitlines():
        cells = [part.strip().strip('`') for part in row.strip().strip('|').split('|')]
        if len(cells) >= 6 and re.fullmatch(r'[a-z0-9][a-z0-9-]*', cells[0]):
            projects[cells[0]] = dict(id=cells[0], title=cells[1], division=cells[2], state=cells[3], owner=cells[4])
    for folder in PROJECTS.iterdir():
        if not folder.is_dir():
            continue
        brief = read(folder / 'BRIEF.md')
        if field(brief, 'Dashboard record') == '1':
            projects[folder.name] = dict(id=folder.name, title=field(brief, 'Title'), division=field(brief, 'Division'), state=field(brief, 'State'), owner=field(brief, 'Owner'))
    return sorted(projects.values(), key=lambda p: p['title'].lower())


def project_folder(project_id):
    if not any(p['id'] == project_id for p in project_list()):
        raise KeyError('Project not found')
    return PROJECTS / project_id


def items(folder, filename, kind, labels):
    return [dict(id=m.group(1), **{key: field(m.group(2), label) for key, label in labels.items()})
            for m in sections(read(folder / filename), kind)]


TASK_FIELDS = {'title': 'Title', 'state': 'State', 'owner': 'Owner'}
APPROVAL_FIELDS = {'action': 'Action', 'artifact': 'Artifact', 'destination': 'Destination', 'risk': 'Risk and cost', 'state': 'Decision', 'recorded': 'Recorded', 'note': 'Note'}
HANDOFF_FIELDS = {'task': 'Task', 'role': 'Role', 'inputs': 'Inputs', 'outputs': 'Outputs',
                  'approval': 'Approval needed', 'state': 'State', 'recorded': 'Recorded'}


def detail(project_id):
    folder = project_folder(project_id)
    project = next(p for p in project_list() if p['id'] == project_id)
    reports = [{ 'name': name, 'content': read(folder / name) } for name in ('QA_REPORT.md', 'FINAL_REPORT.md') if (folder / name).exists()]
    return {**project, 'brief': read(folder / 'BRIEF.md'), 'tasks': items(folder, 'TASKS.md', 'task', TASK_FIELDS),
            'approvals': items(folder, 'APPROVALS.md', 'request', APPROVAL_FIELDS), 'reports': reports,
            'historicalApprovals': historical_approvals(folder), 'documentedWork': documented_work(folder),
            'handoffExamples': handoff_examples(folder), 'handoffs': items(folder, 'HANDOFFS.md', 'handoff', HANDOFF_FIELDS)}


def create_project(title, division, objective, owner):
    with WRITE_LOCK:
        slug = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')[:40] or 'project'
        project_id = f'{slug}-{uuid4().hex[:8]}'
        folder = PROJECTS / project_id
        folder.mkdir(parents=True, exist_ok=False)
        brief = (f'# Project Brief — {line(title)}\n\n- **Dashboard record:** 1\n- **Project ID:** `{project_id}`\n'
                 f'- **Title:** {line(title)}\n- **Division:** {line(division)}\n- **State:** AWAITING_OWNER_APPROVAL\n'
                 f'- **Owner:** {line(owner)}\n- **Created:** {stamp()}\n\n## Problem and desired outcome\n{objective.strip()}\n\n'
                 '## Scope and acceptance criteria\nTBD\n\n## Approval\nPending Founder review.\n')
        (folder / 'BRIEF.md').write_text(brief, encoding='utf-8')
    return detail(project_id)


def append_item(project_id, filename, kind, fields):
    with WRITE_LOCK:
        folder = project_folder(project_id)
        item_id = uuid4().hex[:12]
        block = f'\n## Dashboard {kind} {item_id}\n\n' + ''.join(f'- **{label}:** {line(value)}\n' for label, value in fields.items())
        path = folder / filename
        original = read(path) or f'# {filename.removesuffix(".md")}\n'
        path.write_text(original.rstrip() + '\n' + block, encoding='utf-8')
    return detail(project_id)


def update_item(project_id, filename, kind, item_id, fields):
    with WRITE_LOCK:
        path = project_folder(project_id) / filename
        original = read(path)
        match = next((m for m in sections(original, kind) if m.group(1) == item_id), None)
        if not match:
            raise KeyError('Record not found')
        body = match.group(0)
        for label, value in fields.items():
            pattern = r'^- \*\*' + re.escape(label) + r':\*\*.*$'
            replacement = f'- **{label}:** {line(value)}'
            body = re.sub(pattern, lambda _: replacement, body, count=1, flags=re.M) if re.search(pattern, body, re.M) else body.rstrip() + '\n' + replacement + '\n\n'
        path.write_text(original[:match.start()] + body + original[match.end():], encoding='utf-8')
    return detail(project_id)
