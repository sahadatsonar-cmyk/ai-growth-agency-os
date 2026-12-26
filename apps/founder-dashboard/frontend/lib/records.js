import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { documentedWork, handoffExamples, historicalApprovals } from './catalog.js';
import { escapeRegex, getRepoRoot, readText, stamp } from './root.js';

export const TASK_STATES = new Set(['TODO', 'IN_PROGRESS', 'DONE', 'BLOCKED']);
export const DECISIONS = new Set(['APPROVED', 'REJECTED']);

const TASK_FIELDS = { title: 'Title', state: 'State', owner: 'Owner' };
const APPROVAL_FIELDS = {
  action: 'Action',
  artifact: 'Artifact',
  destination: 'Destination',
  risk: 'Risk and cost',
  state: 'Decision',
  recorded: 'Recorded',
  note: 'Note',
};
const HANDOFF_FIELDS = {
  task: 'Task',
  role: 'Role',
  inputs: 'Inputs',
  outputs: 'Outputs',
  approval: 'Approval needed',
  state: 'State',
  recorded: 'Recorded',
};

function getPaths() {
  const root = getRepoRoot();
  return {
    root,
    projects: path.join(root, 'projects'),
    board: path.join(root, 'boards', 'PROJECTS.md'),
  };
}

function field(text, label) {
  const re = new RegExp(`^- \\*\\*${escapeRegex(label)}:\\*\\*\\s*(.+)$`, 'm');
  const match = text.match(re);
  return match ? match[1].trim().replace(/^`+|`+$/g, '') : '';
}

function line(value) {
  return String(value ?? '').split(/\r?\n/).join(' ').trim();
}

function sections(text, kind) {
  const re = new RegExp(
    `^## Dashboard ${escapeRegex(kind)} ([a-z0-9-]+)\\s*\\r?\\n([\\s\\S]*?)(?=^## |\\Z)`,
    'gm'
  );
  // Note: JS lacks \Z; handle end-of-string explicitly
  const fixedRe = new RegExp(
    `^## Dashboard ${escapeRegex(kind)} ([a-z0-9-]+)\\s*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`,
    'gm'
  );
  void re;
  return Array.from(text.matchAll(fixedRe));
}

export function projectList() {
  const { board, projects: projectsDir } = getPaths();
  const projects = new Map();

  for (const row of readText(board).split(/\r?\n/)) {
    const trimmed = row.trim().replace(/^\||\|$/g, '');
    const cells = trimmed.split('|').map((part) => part.trim().replace(/^`+|`+$/g, ''));
    if (cells.length >= 6 && /^[a-z0-9][a-z0-9-]*$/.test(cells[0])) {
      projects.set(cells[0], {
        id: cells[0],
        title: cells[1],
        division: cells[2],
        state: cells[3],
        owner: cells[4],
      });
    }
  }

  if (fs.existsSync(projectsDir)) {
    for (const entry of fs.readdirSync(projectsDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const brief = readText(path.join(projectsDir, entry.name, 'BRIEF.md'));
      if (field(brief, 'Dashboard record') === '1') {
        projects.set(entry.name, {
          id: entry.name,
          title: field(brief, 'Title'),
          division: field(brief, 'Division'),
          state: field(brief, 'State'),
          owner: field(brief, 'Owner'),
        });
      }
    }
  }

  return Array.from(projects.values()).sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase())
  );
}

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function requireString(obj, key, { min = 1, max = 4000, defaultValue } = {}) {
  let value = obj?.[key];
  if ((value === undefined || value === null) && defaultValue !== undefined) {
    value = defaultValue;
  }
  if (typeof value !== 'string') {
    throw new ValidationError(`${key} must be a string`);
  }
  if (value.length < min || value.length > max) {
    throw new ValidationError(`${key} must be between ${min} and ${max} characters`);
  }
  return value;
}

function projectFolder(projectId) {
  const { projects: projectsDir } = getPaths();
  if (!projectList().some((p) => p.id === projectId)) {
    throw new NotFoundError('Project not found');
  }
  return path.join(projectsDir, projectId);
}

function items(folder, filename, kind, labels) {
  const text = readText(path.join(folder, filename));
  return sections(text, kind).map((match) => {
    const obj = { id: match[1] };
    for (const [key, label] of Object.entries(labels)) {
      obj[key] = field(match[2], label);
    }
    return obj;
  });
}

export function detail(projectId) {
  const folder = projectFolder(projectId);
  const project = projectList().find((p) => p.id === projectId);
  const reports = ['QA_REPORT.md', 'FINAL_REPORT.md']
    .filter((name) => fs.existsSync(path.join(folder, name)))
    .map((name) => ({ name, content: readText(path.join(folder, name)) }));

  return {
    ...project,
    brief: readText(path.join(folder, 'BRIEF.md')),
    tasks: items(folder, 'TASKS.md', 'task', TASK_FIELDS),
    approvals: items(folder, 'APPROVALS.md', 'request', APPROVAL_FIELDS),
    reports,
    historicalApprovals: historicalApprovals(folder),
    documentedWork: documentedWork(folder),
    handoffExamples: handoffExamples(folder),
    handoffs: items(folder, 'HANDOFFS.md', 'handoff', HANDOFF_FIELDS),
  };
}

export function createProject(title, division, objective, owner = 'Founder') {
  const { projects: projectsDir } = getPaths();
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'project';
  const projectId = `${slug}-${crypto.randomBytes(4).toString('hex')}`;
  const folder = path.join(projectsDir, projectId);
  fs.mkdirSync(folder, { recursive: true });
  const brief =
    `# Project Brief — ${line(title)}\n\n` +
    `- **Dashboard record:** 1\n` +
    `- **Project ID:** \`${projectId}\`\n` +
    `- **Title:** ${line(title)}\n` +
    `- **Division:** ${line(division)}\n` +
    `- **State:** AWAITING_OWNER_APPROVAL\n` +
    `- **Owner:** ${line(owner)}\n` +
    `- **Created:** ${stamp()}\n\n` +
    `## Problem and desired outcome\n${objective.trim()}\n\n` +
    `## Scope and acceptance criteria\nTBD\n\n` +
    `## Approval\nPending Founder review.\n`;
  fs.writeFileSync(path.join(folder, 'BRIEF.md'), brief, 'utf-8');
  return detail(projectId);
}

export function appendItem(projectId, filename, kind, fields) {
  const folder = projectFolder(projectId);
  const itemId = crypto.randomBytes(6).toString('hex');
  const lines = Object.entries(fields)
    .map(([label, value]) => `- **${label}:** ${line(value)}\n`)
    .join('');
  const block = `\n## Dashboard ${kind} ${itemId}\n\n${lines}`;
  const filePath = path.join(folder, filename);
  const original = readText(filePath) || `# ${filename.replace(/\.md$/, '')}\n`;
  fs.writeFileSync(filePath, `${original.trimEnd()}\n${block}`, 'utf-8');
  return detail(projectId);
}

export function updateItem(projectId, filename, kind, itemId, fields) {
  const filePath = path.join(projectFolder(projectId), filename);
  const original = readText(filePath);
  const match = sections(original, kind).find((m) => m[1] === itemId);
  if (!match) {
    throw new NotFoundError('Record not found');
  }
  let body = match[0];
  for (const [label, value] of Object.entries(fields)) {
    const pattern = new RegExp(`^- \\*\\*${escapeRegex(label)}:\\*\\*.*$`, 'm');
    const replacement = `- **${label}:** ${line(value)}`;
    if (pattern.test(body)) {
      body = body.replace(pattern, () => replacement);
    } else {
      body = `${body.trimEnd()}\n${replacement}\n\n`;
    }
  }
  const start = match.index;
  const end = start + match[0].length;
  fs.writeFileSync(filePath, original.slice(0, start) + body + original.slice(end), 'utf-8');
  return detail(projectId);
}

export { stamp };
