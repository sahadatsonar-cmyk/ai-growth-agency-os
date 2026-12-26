// Local workflow simulation. It creates records only and performs no external actions.
const requiredFields = ['requestId', 'title', 'objective', 'proposedOwner', 'action', 'artifactVersion', 'destination'];

export function createSimulation() {
  return { requests: new Map() };
}

export function submitRequest(state, input) {
  const missing = requiredFields.filter((field) => typeof input?.[field] !== 'string' || !input[field].trim());
  if (missing.length) {
    return { state: 'NEEDS_CLARIFICATION', missingFields: missing, intake: null, handoff: null, approval: null };
  }

  const requestId = input.requestId.trim();
  if (state.requests.has(requestId)) {
    return { state: 'BLOCKED', reason: 'DUPLICATE_REQUEST_ID', requestId, intake: null, handoff: null, approval: null };
  }

  const intake = {
    requestId,
    title: input.title.trim(),
    objective: input.objective.trim(),
    state: 'PROPOSED',
  };
  const handoff = {
    requestId,
    proposedOwner: input.proposedOwner.trim(),
    task: intake.title,
    state: 'PROPOSED',
  };
  const approval = {
    requestId,
    action: input.action.trim(),
    artifactVersion: input.artifactVersion.trim(),
    destination: input.destination.trim(),
    approver: 'Founder / Human CEO',
    status: 'PENDING',
    execution: 'NOT_EXECUTED',
  };
  const record = { state: 'AWAITING_OWNER_APPROVAL', intake, handoff, approval };
  state.requests.set(requestId, record);
  return structuredClone(record);
}

export function recordSimulatedDecision(state, requestId, decision) {
  const normalizedId = typeof requestId === 'string' ? requestId.trim() : requestId;
  const record = state.requests.get(normalizedId);
  if (!record) return { state: 'BLOCKED', reason: 'UNKNOWN_REQUEST' };
  if (!['PENDING', 'DENIED'].includes(decision)) {
    return { state: 'BLOCKED', reason: 'UNSUPPORTED_DECISION' };
  }
  if (record.approval.status === 'DENIED' && decision !== 'DENIED') {
    return { state: 'BLOCKED', reason: 'DECISION_ALREADY_DENIED' };
  }
  record.approval.status = decision;
  record.state = decision === 'DENIED' ? 'BLOCKED' : 'AWAITING_OWNER_APPROVAL';
  return structuredClone(record);
}
