# Automation & Agent Engineering Workflow

1. **Intake:** record process owner, problem, desired result, users, data classes, systems, and non-goals. Mark unknowns `TBD`.
2. **Map:** document current and proposed steps, trigger, inputs, decision points, human approvals, outputs, and failure paths.
3. **Threat and permission review:** identify data exposure, least-privilege needs, client boundaries, external effects, cost, and recovery requirements.
4. **Plan and gate:** define testable criteria, roles, dependencies, environment, budget/tool needs, and rollback. Founder approves scope and plan before execution.
5. **Prototype:** prefer local simulation or read-only behavior first. Use fictional data unless approved otherwise. Keep secrets outside files/chat.
6. **Reliability QA:** test valid, invalid, duplicate, missing, timeout, retry, and approval-denied cases as applicable. Record exact evidence and verdict.
7. **Security review:** check permissions, data minimization, logs, client isolation, and external AI handling.
8. **Founder review:** present exact version, evidence, limitations, cost, and proposed operational boundary.
9. **Activation gate:** live integration, write access, external action, paid use, or production change needs separate exact approval. No QA pass authorizes activation.
10. **Handoff:** record owner, operating instructions, monitoring, recovery, incident path, and lessons.

## Handoff requirements

Use `templates/agent-handoff.md`. Include trigger/inputs, outputs, state transitions, permission map, test cases/results, failure recovery, data boundary, cost, next owner, and approvals. Do not imply independent agents or automations are active unless verified.
