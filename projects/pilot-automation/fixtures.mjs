// Entirely fictional examples for the local simulation.
export const completeRequest = {
  requestId: 'DEMO-001',
  title: 'Prepare internal project update',
  objective: 'Draft a fictional status summary for review.',
  proposedOwner: 'Operations Manager role',
  action: 'Send the fictional project update',
  artifactVersion: 'sample-update-v1',
  destination: 'Fictional recipient, no address',
};

export const incompleteRequest = {
  ...completeRequest,
  requestId: 'DEMO-002',
  objective: '',
};
