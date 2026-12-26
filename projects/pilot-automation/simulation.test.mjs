import test from 'node:test';
import assert from 'node:assert/strict';
import { createSimulation, submitRequest, recordSimulatedDecision } from './simulation.mjs';
import { completeRequest, incompleteRequest } from './fixtures.mjs';

test('complete request produces a proposed handoff and pending approval', () => {
  const result = submitRequest(createSimulation(), completeRequest);
  assert.equal(result.state, 'AWAITING_OWNER_APPROVAL');
  assert.equal(result.intake.state, 'PROPOSED');
  assert.equal(result.handoff.proposedOwner, completeRequest.proposedOwner);
  assert.equal(result.approval.status, 'PENDING');
  assert.equal(result.approval.execution, 'NOT_EXECUTED');
});

test('missing objective is identified without inventing a value', () => {
  const state = createSimulation();
  const result = submitRequest(state, incompleteRequest);
  assert.equal(result.state, 'NEEDS_CLARIFICATION');
  assert.deepEqual(result.missingFields, ['objective']);
  assert.equal(state.requests.size, 0);
});

test('duplicate request ID creates no second record', () => {
  const state = createSimulation();
  submitRequest(state, completeRequest);
  const result = submitRequest(state, { ...completeRequest, title: 'Changed title' });
  assert.equal(result.reason, 'DUPLICATE_REQUEST_ID');
  assert.equal(state.requests.size, 1);
  assert.equal(state.requests.get(completeRequest.requestId).intake.title, completeRequest.title);
});

test('denial is recorded without executing the action', () => {
  const state = createSimulation();
  submitRequest(state, completeRequest);
  const result = recordSimulatedDecision(state, completeRequest.requestId, 'DENIED');
  assert.equal(result.state, 'BLOCKED');
  assert.equal(result.approval.status, 'DENIED');
  assert.equal(result.approval.execution, 'NOT_EXECUTED');
});

test('simulation cannot approve a request', () => {
  const state = createSimulation();
  submitRequest(state, completeRequest);
  const result = recordSimulatedDecision(state, completeRequest.requestId, 'APPROVED');
  assert.equal(result.reason, 'UNSUPPORTED_DECISION');
  assert.equal(state.requests.get(completeRequest.requestId).approval.status, 'PENDING');
});

test('unknown request and reopening a denial are reported', () => {
  const state = createSimulation();
  assert.equal(recordSimulatedDecision(state, 'UNKNOWN', 'DENIED').reason, 'UNKNOWN_REQUEST');
  submitRequest(state, completeRequest);
  recordSimulatedDecision(state, completeRequest.requestId, 'DENIED');
  assert.equal(recordSimulatedDecision(state, completeRequest.requestId, 'PENDING').reason, 'DECISION_ALREADY_DENIED');
});

test('empty input is a clarification request', () => {
  const result = submitRequest(createSimulation(), null);
  assert.equal(result.state, 'NEEDS_CLARIFICATION');
  assert.equal(result.missingFields.length, 7);
});

test('decision lookup trims request IDs consistently with submission', () => {
  const state = createSimulation();
  const id = '  DEMO-001  ';
  submitRequest(state, { ...completeRequest, requestId: id });
  const result = recordSimulatedDecision(state, id, 'DENIED');
  assert.equal(result.approval.status, 'DENIED');
  assert.equal(result.approval.execution, 'NOT_EXECUTED');
  assert.equal(state.requests.size, 1);
});
