import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot, readText } from './root.js';

function sections(text, level = 2) {
  const prefix = '#'.repeat(level);
  const headingRegex = new RegExp(`^${prefix} ([^\\n]+)$`, 'gm');
  const boundaryRegex = new RegExp(`^#{1,${level}} `, 'm');
  const result = [];
  let match;
  while ((match = headingRegex.exec(text)) !== null) {
    const start = match.index + match[0].length;
    const remainder = text.slice(start);
    const boundary = boundaryRegex.exec(remainder);
    const body = (boundary ? remainder.slice(0, boundary.index) : remainder).trim();
    result.push([match[1], body]);
  }
  return result;
}

function bulletFields(text) {
  const result = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^-\s+(?:\*\*(.+?):\*\*|([^:]+):)\s*(.+)$/);
    if (match) {
      const key = (match[1] || match[2]).trim().toLowerCase();
      result[key] = match[3].trim().replace(/^`+|`+$/g, '');
    }
  }
  return result;
}

export function historicalApprovals(folder) {
  const records = [];
  for (const filename of ['APPROVALS.md', 'BRIEF.md']) {
    for (const [title, body] of sections(readText(path.join(folder, filename)))) {
      if (title.startsWith('Dashboard request ')) continue;
      const fields = bulletFields(body);
      if (!('decision' in fields)) continue;
      records.push({
        title,
        state: fields.decision,
        source: filename,
        content: body,
      });
    }
  }
  return records;
}

export function documentedWork(folder) {
  const records = [];
  for (const filename of ['TASKS.md', 'BRIEF.md', 'FINAL_REPORT.md']) {
    for (const [title, body] of sections(readText(path.join(folder, filename)))) {
      if (title.startsWith('Dashboard task ')) continue;
      if (filename === 'TASKS.md') {
        const todoRegex = /^-\s+\[([ xX])\]\s+(.+)$/gm;
        let m;
        while ((m = todoRegex.exec(body)) !== null) {
          records.push({
            title: m[2],
            state: m[1].toLowerCase() === 'x' ? 'DONE' : 'TODO',
            source: filename,
            section: title,
          });
        }
      } else if (['proposed deliverables', 'deliverables'].includes(title.toLowerCase())) {
        const itemRegex = /^\s*(?:\d+\.|-)\s+(.+)$/gm;
        let m;
        while ((m = itemRegex.exec(body)) !== null) {
          records.push({
            title: m[1],
            state: 'DOCUMENTED',
            source: filename,
            section: title,
          });
        }
      }
    }
  }
  return records;
}

function toTitleCase(slug) {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function divisionCatalog() {
  const root = getRepoRoot();
  const divisionsDir = path.join(root, 'divisions');
  const divisions = [];

  if (fs.existsSync(divisionsDir)) {
    const entries = fs
      .readdirSync(divisionsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      const folder = path.join(divisionsDir, entry.name);
      const intro = readText(path.join(folder, 'README.md'));
      const heading = intro.match(/^# (.+)$/m);
      const rolesDir = path.join(folder, 'roles');
      const roles = [];
      if (fs.existsSync(rolesDir)) {
        const roleFiles = fs
          .readdirSync(rolesDir)
          .filter((name) => name.endsWith('.md'))
          .sort();
        for (const file of roleFiles) {
          const filePath = path.join(rolesDir, file);
          roles.push({
            name: toTitleCase(path.basename(file, '.md')),
            source: path.relative(root, filePath).split(path.sep).join('/'),
          });
        }
      }
      divisions.push({
        id: entry.name,
        name: heading ? heading[1].trim() : entry.name,
        roles,
        source: path.relative(root, path.join(folder, 'README.md')).split(path.sep).join('/'),
      });
    }
  }

  const ceo = readText(path.join(root, 'agents', 'central-ai-ceo.md'));
  const routines = [];
  for (const [title, body] of sections(ceo, 3)) {
    const match = title.match(/^`([A-Z_]+)`$/);
    if (match) {
      routines.push({ name: match[1], content: body });
    }
  }

  return { divisions, routines };
}

export function handoffExamples(folder) {
  if (path.basename(folder) !== 'pilot-automation') return [];
  try {
    const raw = readText(path.join(folder, 'EXAMPLE_OUTPUT.json')) || '{}';
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return [];
    const results = [];
    for (const [scenario, value] of Object.entries(data)) {
      if (value && typeof value === 'object' && value.handoff) {
        results.push({
          scenario,
          content: value.handoff,
          source: 'EXAMPLE_OUTPUT.json',
        });
      }
    }
    return results;
  } catch {
    return [];
  }
}
