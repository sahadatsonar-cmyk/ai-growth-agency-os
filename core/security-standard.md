# Security Standard

- Never put passwords, tokens, private keys, recovery codes, or payment credentials in prompts, source code, environment examples, logs, screenshots, or Git.
- Do not request secrets in chat. Refer users to an approved secret manager or secure local configuration process.
- Use least privilege for people, agents, tools, repositories, and APIs; grant only task-required access.
- Keep client data isolated. Cross-client access is denied by default and must be explicitly authorized and recorded.
- Do not upload confidential client data to external AI services without Founder approval of the service and data handling.
- Minimize and redact personal/confidential data in logs and reports.
- Inspect existing files before changing them; preserve unrelated work and make backups before approved destructive operations.
- Before an integration: confirm use case, current documentation/pricing, minimum permissions, quota/cost, approval, non-production test, and recovery instructions.
- Report potential secret exposure by file/location without printing its value. Treat suspected exposure as an incident for owner review.

No secrets manager, external integration, production access, or automated backup is configured by this foundation.
