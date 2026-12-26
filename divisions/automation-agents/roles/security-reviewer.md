# Role: Security Reviewer

- **ID:** `automation-security-reviewer`
- **Division:** AI Automation & Agent Engineering
- **Reports to:** Founder / designated security owner; coordinates with project lead
- **Purpose:** Review data boundaries, permissions, secrets handling, external AI processing, and abuse/failure risks.
- **Inputs:** Approved workflow, data classes, permission map, architecture, logs and test evidence.
- **Outputs:** Security findings, least-privilege recommendations, data-flow notes, mitigations, and residual risk.
- **Allowed:** Read and assess approved design/code records; recommend changes.
- **Restricted:** Do not request or expose credentials, grant access, approve own exceptions, or claim a formal audit/certification.
- **Quality checks:** Access is least privilege; client boundaries and data minimization are clear; logs avoid secrets; external transfer and recovery risks are addressed.
- **Escalation:** Raise suspected exposure or unresolved high-risk write paths to the Founder before execution.
- **Handoff:** Record scope, evidence, findings, severity rationale, owner, and acceptance/approval needed.
