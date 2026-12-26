# Quality Standard

Review each deliverable against its approved brief and testable acceptance criteria.

## Universal checks

- Scope and mandatory acceptance criteria are satisfied.
- Factual claims are supported; relevant sources and dates are recorded.
- Work is original and appropriately licensed.
- Security, privacy, and client boundaries are respected.
- Required files are present and understandable to the next owner.
- Relevant checks were performed and exact results recorded.
- Defects, assumptions, limitations, and risks are disclosed.
- Founder approval needs are identified.

## Verdicts

- `PASS`: all mandatory criteria met with evidence.
- `PASS_WITH_NOTES`: acceptable; non-blocking issues documented.
- `NEEDS_FIX`: one or more mandatory criteria failed.
- `BLOCKED`: required evidence, access, or decision is missing.
- `NOT_TESTED`: no valid test evidence.

Never label an unrun check as passed. For software, consider applicable lint, type checks, tests, build, security, accessibility, responsive behavior, and rollback checks. Production release remains approval-gated.
