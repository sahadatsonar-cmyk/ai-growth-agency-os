import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot, stamp } from './root.js';

const ROLES = {
  'web-software': ['web-frontend-fullstack-engineer', 'web-qa-engineer'],
  'automation-agents': ['workflow-builder', 'qa-failure-mode-tester'],
};
const MAX_REWORK = 1;
const OLLAMA_BASE_URL = 'http://127.0.0.1:11434';

function getRunsDir() {
  const envDir = process.env.VIRTUAL_OFFICE_RUNS_DIR?.trim();
  if (envDir) return path.resolve(envDir);
  return path.join(getRepoRoot(), 'projects', 'virtual-office-orchestration', 'runs');
}

function stableStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
}

function digest(value) {
  return crypto
    .createHash('sha256')
    .update(stableStringify(value), 'utf-8')
    .digest('hex')
    .slice(0, 16);
}

function saveRun(folder, run) {
  fs.mkdirSync(folder, { recursive: true });
  const temp = path.join(folder, 'run.json.tmp');
  fs.writeFileSync(temp, `${JSON.stringify(run, null, 2)}\n`, 'utf-8');
  fs.renameSync(temp, path.join(folder, 'run.json'));
}

export class OfficeNotFoundError extends Error {
  constructor(message = 'Run not found') {
    super(message);
    this.name = 'OfficeNotFoundError';
  }
}

export class OfficeConflictError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OfficeConflictError';
  }
}

function loadRun(base, runId) {
  if (typeof runId !== 'string' || !/^[0-9a-f]{32}$/.test(runId)) {
    throw new OfficeConflictError('Invalid run ID');
  }
  const runPath = path.join(base, runId, 'run.json');
  if (!fs.existsSync(runPath)) {
    throw new OfficeNotFoundError('Run not found');
  }
  return JSON.parse(fs.readFileSync(runPath, 'utf-8'));
}

function addEvent(run, kind, details = {}) {
  run.events.push({ at: stamp(), kind, ...details });
}

function notify(run, reason) {
  run.notifications.push({ at: stamp(), reason, state: run.state });
}

function addGate(run, name, action, artifact, destination) {
  run.gates[name] = {
    id: name,
    action,
    artifact,
    destination,
    cost: 'Local simulation, no paid service',
    conditions: 'Founder decision required',
    decision: 'PENDING',
  };
  run.state = 'AWAITING_OWNER_APPROVAL';
  notify(run, name);
  addEvent(run, 'GATE_REQUESTED', { gate: name });
}

function deterministicDraft(request, omitCriteria = false) {
  const criteria = omitCriteria
    ? ''
    : request.acceptance_criteria.map((c) => `- ${c}`).join('\n');
  const sections = request.deliverable_sections
    .map((s) => `### ${s.title}\n${s.content}`)
    .join('\n\n');
  const content =
    `# ${request.title}\n\n` +
    `## Objective\n${request.objective}\n\n` +
    `## Proposed sections\n${sections}\n\n` +
    `## Acceptance criteria\n${criteria}\n`;
  return {
    content,
    provenance: {
      provider: 'local-deterministic',
      mode: 'offline-fixture',
      model: null,
      input_tokens: null,
      output_tokens: null,
    },
  };
}

async function fetchOllamaJson(apiPath, payload = undefined, timeoutMs = 3000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}${apiPath}`, {
      method: payload === undefined ? 'GET' : 'POST',
      headers: payload === undefined ? {} : { 'Content-Type': 'application/json' },
      body: payload === undefined ? undefined : JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Ollama HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function localOllamaModels() {
  const data = await fetchOllamaJson('/api/tags', undefined, 1500);
  const models = new Set();
  for (const item of data?.models || []) {
    if (
      item &&
      typeof item === 'object' &&
      typeof item.name === 'string' &&
      item.name &&
      !item.name.toLowerCase().includes(':cloud') &&
      !item.name.toLowerCase().includes('-cloud') &&
      !item.remote_model &&
      !item.remote_host
    ) {
      models.add(item.name);
    }
  }
  return Array.from(models).sort();
}

export async function providerCatalog() {
  let status = 'UNAVAILABLE';
  let models = [];
  try {
    models = await localOllamaModels();
    status = 'AVAILABLE';
  } catch {
    models = [];
    status = 'UNAVAILABLE';
  }
  return [
    { id: 'local-deterministic', kind: 'local', status: 'AVAILABLE', models: [] },
    { id: 'ollama', kind: 'local', status, models },
    { id: 'gemini', kind: 'hosted', status: 'PLANNED', models: [] },
    { id: 'groq', kind: 'hosted', status: 'PLANNED', models: [] },
    { id: 'hosted-api', kind: 'hosted', status: 'PLANNED', models: [] },
  ];
}

async function ollamaDraft(model, request) {
  const available = await localOllamaModels();
  if (!model || !available.includes(model)) {
    throw new Error('Selected local model is unavailable');
  }
  const sections = request.deliverable_sections
    .map((s) => `### ${s.title}\n${s.content}`)
    .join('\n\n');
  const criteria = request.acceptance_criteria.map((c) => `- ${c}`).join('\n');
  const template =
    `# ${request.title}\n\n## Objective\n${request.objective}\n\n` +
    `## Proposed sections\n${sections}\n\n## Acceptance criteria\n${criteria}\n`;
  const prompt =
    'Prepare the following fictional Markdown draft. Preserve the title, objective, ' +
    'section headings and content, and acceptance criteria exactly. ' +
    'Return only the Markdown, without code fences.\n\n' +
    template;
  const result = await fetchOllamaJson(
    '/api/generate',
    { model, prompt, stream: false },
    180000
  );
  const content = result?.response;
  if (!result?.done || typeof content !== 'string' || !content.trim()) {
    throw new Error('Ollama returned no completed draft');
  }
  return {
    content: `${content.trim()}\n`,
    provenance: {
      provider: 'ollama',
      mode: 'local-inference',
      model,
      input_tokens: result.prompt_eval_count ?? null,
      output_tokens: result.eval_count ?? null,
    },
  };
}

function reviewText(request, content) {
  const checks = {
    title: content.startsWith(`# ${request.title}\n`),
    objective: content.includes(request.objective),
    sections: request.deliverable_sections.every((s) =>
      content.includes(`### ${s.title}\n${s.content}`)
    ),
    criteria: request.acceptance_criteria.every((c) => content.includes(`- ${c}`)),
  };
  const passed = Object.values(checks).every(Boolean);
  return { verdict: passed ? 'PASS' : 'NEEDS_FIX', checks };
}

function beginTask(run, taskId) {
  const byId = new Map(run.tasks.map((t) => [t.id, t]));
  const task = byId.get(taskId);
  if (task.depends_on.some((dep) => byId.get(dep)?.state !== 'DONE')) {
    throw new OfficeConflictError('Task dependencies are incomplete');
  }
  task.state = 'IN_PROGRESS';
  addEvent(run, 'TASK_STARTED', { task: taskId, role: task.role });
}

function finishTask(run, taskId) {
  const task = run.tasks.find((t) => t.id === taskId);
  task.state = 'DONE';
  addEvent(run, 'TASK_COMPLETED', { task: taskId });
}

function recordHandoff(run, fromRole, toRole, task, artifact) {
  run.handoffs.push({ from: fromRole, to: toRole, task, artifact, at: stamp() });
}

export function listRuns() {
  const base = getRunsDir();
  if (!fs.existsSync(base)) return [];
  const runs = [];
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (!/^[0-9a-f]{32}$/.test(entry.name)) continue;
    const runPath = path.join(base, entry.name, 'run.json');
    if (!fs.existsSync(runPath)) continue;
    try {
      runs.push(loadRun(base, entry.name));
    } catch {
      // ignore corrupted run directory
    }
  }
  return runs.sort((a, b) => String(b.created).localeCompare(String(a.created)));
}

export function getRun(runId) {
  return loadRun(getRunsDir(), runId);
}

export function getArtifact(runId, version) {
  const base = getRunsDir();
  const run = loadRun(base, runId);
  const item = (run.artifacts || []).find((a) => a.version === version);
  if (!item) {
    throw new OfficeNotFoundError('Artifact not found');
  }
  const artifactPath = path.join(base, runId, item.path);
  if (!fs.existsSync(artifactPath)) {
    throw new OfficeNotFoundError('Artifact not found');
  }
  const content = fs.readFileSync(artifactPath, 'utf-8');
  return { ...item, content };
}

export function createRun(request, reviewMode = 'clean') {
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    throw new OfficeConflictError('Request must be a JSON object');
  }
  if (!['clean', 'repairable', 'persistent'].includes(reviewMode)) {
    throw new OfficeConflictError('Unknown review mode');
  }
  const base = getRunsDir();
  const fingerprint = digest({ request, review_mode: reviewMode });
  const requestId = String(request.request_id || '').trim();

  if (requestId && fs.existsSync(base)) {
    for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const runPath = path.join(base, entry.name, 'run.json');
      if (!fs.existsSync(runPath)) continue;
      const previous = JSON.parse(fs.readFileSync(runPath, 'utf-8'));
      if (previous.request_id === requestId) {
        if (previous.fingerprint !== fingerprint) {
          throw new OfficeConflictError('Request ID already exists with different input');
        }
        return previous;
      }
    }
  }

  const run = {
    run_id: crypto.randomBytes(16).toString('hex'),
    request_id: requestId,
    fingerprint,
    request,
    review_mode: reviewMode,
    state: 'INTAKE',
    created: stamp(),
    tasks: [],
    gates: {},
    reviews: [],
    artifacts: [],
    events: [],
    notifications: [],
    assignments: [],
    handoffs: [],
    handoff: null,
    execution: 'NOT_EXECUTED',
  };
  const folder = path.join(base, run.run_id);

  const missing = ['request_id', 'title', 'objective', 'division'].filter(
    (key) => typeof request[key] !== 'string' || !request[key].trim()
  );
  const criteria = request.acceptance_criteria;
  if (
    !Array.isArray(criteria) ||
    criteria.length === 0 ||
    criteria.some((c) => typeof c !== 'string' || !c.trim())
  ) {
    missing.push('acceptance_criteria');
  }
  const sections = request.deliverable_sections;
  if (
    !Array.isArray(sections) ||
    sections.length === 0 ||
    sections.some(
      (s) =>
        !s ||
        typeof s !== 'object' ||
        typeof s.title !== 'string' ||
        !s.title.trim() ||
        typeof s.content !== 'string' ||
        !s.content.trim()
    )
  ) {
    missing.push('deliverable_sections');
  }
  if (request.fictional !== true) {
    missing.push('fictional=true');
  }
  const selectedProvider = request.provider || 'local-deterministic';
  if (!['local-deterministic', 'ollama'].includes(selectedProvider)) {
    missing.push('supported local provider');
  }
  if (
    selectedProvider === 'ollama' &&
    (typeof request.model !== 'string' || !request.model.trim())
  ) {
    missing.push('local model');
  }
  if (missing.length === 0 && !(request.division in ROLES)) {
    missing.push('supported division');
  }

  if (missing.length > 0) {
    run.state = 'NEEDS_CLARIFICATION';
    run.missing_fields = missing;
    notify(run, 'Missing or unsupported input');
    addEvent(run, 'CLARIFICATION_REQUIRED', { fields: missing });
    saveRun(folder, run);
    return run;
  }

  const [specialist, reviewer] = ROLES[request.division];
  run.tasks = [
    { id: 'T1', title: 'Prepare plan', role: 'central-ai-ceo', depends_on: [], state: 'DONE' },
    {
      id: 'T2',
      title: 'Coordinate assignments',
      role: `${request.division}-lead`,
      depends_on: ['T1'],
      state: 'TODO',
    },
    { id: 'T3', title: 'Draft local deliverable', role: specialist, depends_on: ['T2'], state: 'TODO' },
    { id: 'T4', title: 'Functional review', role: reviewer, depends_on: ['T3'], state: 'TODO' },
    {
      id: 'T5',
      title: 'Prepare Founder handoff',
      role: 'central-ai-ceo',
      depends_on: ['T4'],
      state: 'TODO',
    },
  ];
  addEvent(run, 'PLAN_PROPOSED', { tasks: run.tasks.map((t) => t.id) });
  addGate(
    run,
    'SCOPE',
    'Run the local fictional plan',
    `plan-${digest([run.request, run.tasks])}`,
    'local pilot'
  );
  if (selectedProvider === 'ollama') {
    run.gates.SCOPE.action = `Run the local fictional plan with Ollama model ${request.model}`;
    run.gates.SCOPE.cost = 'Local compute and electricity; no hosted service intended';
  }
  saveRun(folder, run);
  return run;
}

export function recordDecision(runId, gateId, artifact, destination, decision, note) {
  const base = getRunsDir();
  const run = loadRun(base, runId);
  const item = run.gates?.[gateId];
  if (run.state !== 'AWAITING_OWNER_APPROVAL' || !item || item.decision !== 'PENDING') {
    throw new OfficeConflictError('No matching pending gate');
  }
  if (artifact !== item.artifact || destination !== item.destination) {
    throw new OfficeConflictError('Decision must match the recorded artifact and destination');
  }
  if (!['APPROVED', 'DENIED'].includes(decision) || typeof note !== 'string' || !note.trim()) {
    throw new OfficeConflictError('Founder, decision and note are required');
  }
  item.decision = decision;
  item.approver = 'Founder';
  item.note = note;
  item.recorded = stamp();
  addEvent(run, 'FOUNDER_DECISION', { gate: gateId, decision, artifact, destination });
  if (decision === 'DENIED') {
    run.state = 'BLOCKED';
    notify(run, `Founder denied ${gateId}`);
  } else {
    run.state = 'APPROVED';
  }
  saveRun(path.join(base, runId), run);
  return run;
}

export async function resumeRun(runId) {
  const base = getRunsDir();
  const run = loadRun(base, runId);
  const folder = path.join(base, runId);
  if (run.state !== 'APPROVED') {
    throw new OfficeConflictError('A matching Founder approval is required before resuming');
  }
  if (run.gates?.HANDOFF?.decision === 'APPROVED') {
    const artifact = run.artifacts[run.artifacts.length - 1];
    const content = fs.readFileSync(path.join(folder, artifact.path), 'utf-8');
    if (
      digest(content) !== artifact.version ||
      run.gates.HANDOFF.artifact !== artifact.version ||
      !run.reviews.length ||
      run.reviews[run.reviews.length - 1].verdict !== 'PASS'
    ) {
      throw new OfficeConflictError('Reviewed artifact no longer matches the recorded version');
    }
    beginTask(run, 'T5');
    run.handoff = {
      artifact: artifact.version,
      next_owner: 'Founder',
      execution: 'NOT_EXECUTED',
      limitations: 'Local simulation only',
    };
    finishTask(run, 'T5');
    run.state = 'READY_FOR_OWNER_REVIEW';
    addEvent(run, 'HANDOFF_PREPARED');
    saveRun(folder, run);
    return run;
  }

  if (run.gates?.SCOPE?.decision !== 'APPROVED' || 'HANDOFF' in run.gates) {
    throw new OfficeConflictError('Scope approval is required');
  }
  run.state = 'IN_PROGRESS';
  beginTask(run, 'T2');
  run.assignments = run.tasks
    .filter((t) => t.id === 'T3' || t.id === 'T4')
    .map((t) => ({
      task: t.id,
      role: t.role,
      assigned_by: 'division lead',
      state: 'PROPOSED',
    }));
  addEvent(run, 'ASSIGNMENTS_RECORDED', { tasks: run.assignments.map((a) => a.task) });
  finishTask(run, 'T2');

  const [specialist, reviewer] = ROLES[run.request.division];
  const lead = `${run.request.division}-lead`;
  recordHandoff(run, 'central-ai-ceo', lead, 'T2', run.gates.SCOPE.artifact);

  let passed = false;
  for (let attempt = 0; attempt <= MAX_REWORK; attempt++) {
    recordHandoff(run, lead, specialist, 'T3', run.gates.SCOPE.artifact);
    beginTask(run, 'T3');
    const omit =
      run.review_mode === 'persistent' || (run.review_mode === 'repairable' && attempt === 0);
    let draftResult;
    try {
      if (run.request.provider === 'ollama') {
        draftResult = await ollamaDraft(run.request.model, run.request);
      } else {
        draftResult = deterministicDraft(run.request, omit);
      }
    } catch {
      run.tasks.find((t) => t.id === 'T3').state = 'BLOCKED';
      run.state = 'BLOCKED';
      addEvent(run, 'PROVIDER_FAILURE', { task: 'T3' });
      notify(run, 'Draft provider failed');
      saveRun(folder, run);
      return run;
    }

    const filename = `deliverable-v${attempt + 1}.md`;
    fs.writeFileSync(path.join(folder, filename), draftResult.content, 'utf-8');
    const artifact = {
      path: filename,
      version: digest(draftResult.content),
      provider: draftResult.provenance,
    };
    run.artifacts.push(artifact);
    finishTask(run, 'T3');

    recordHandoff(run, specialist, reviewer, 'T4', artifact.version);
    beginTask(run, 'T4');
    const review = {
      ...reviewText(run.request, draftResult.content),
      artifact: artifact.version,
      attempt: attempt + 1,
    };
    run.reviews.push(review);
    addEvent(run, 'FUNCTIONAL_REVIEW', review);
    if (review.verdict === 'PASS') {
      finishTask(run, 'T4');
      recordHandoff(run, reviewer, 'central-ai-ceo', 'T5', artifact.version);
      addGate(
        run,
        'HANDOFF',
        'Simulate final handoff for Founder review',
        artifact.version,
        'local Founder handoff'
      );
      passed = true;
      break;
    }
    run.tasks.find((t) => t.id === 'T4').state = 'NEEDS_FIX';
    run.tasks.find((t) => t.id === 'T3').state = 'NEEDS_FIX';
    addEvent(run, 'REWORK_REQUESTED', { attempt: attempt + 1 });
  }

  if (!passed) {
    run.state = 'BLOCKED';
    notify(run, 'Functional review failed after bounded rework');
  }
  saveRun(folder, run);
  return run;
}

export function acknowledgeNotification(runId, index) {
  const base = getRunsDir();
  const run = loadRun(base, runId);
  if (!Number.isInteger(index) || index < 0 || index >= run.notifications.length) {
    throw new OfficeConflictError('Notification not found');
  }
  if (!Array.isArray(run.read_notifications)) {
    run.read_notifications = [];
  }
  if (!run.read_notifications.includes(index)) {
    run.read_notifications.push(index);
    saveRun(path.join(base, runId), run);
  }
  return run;
}
