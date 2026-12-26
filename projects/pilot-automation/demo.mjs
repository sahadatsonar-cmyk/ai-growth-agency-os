import { createSimulation, submitRequest, recordSimulatedDecision } from './simulation.mjs';
import { completeRequest, incompleteRequest } from './fixtures.mjs';

const state = createSimulation();
const complete = submitRequest(state, completeRequest);
const incomplete = submitRequest(state, incompleteRequest);
const duplicate = submitRequest(state, completeRequest);
const denied = recordSimulatedDecision(state, completeRequest.requestId, 'DENIED');
console.log(JSON.stringify({ complete, incomplete, duplicate, denied }, null, 2));
