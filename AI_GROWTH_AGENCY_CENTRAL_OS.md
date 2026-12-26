# AI Growth Agency — Central AI Operating System
## Cross-Platform Build Specification for Claude, Codex, Antigravity, Grok, and Other AI Coding Agents

**Document type:** Master implementation brief / operating-system specification  
**Version:** 1.0  
**Status:** Initial blueprint — implementation must begin only after the owner approves the discovery summary and proposed repository plan.  
**Owner:** Founder / Human CEO  
**Primary language:** Bangla for owner-facing communication; English may be used for code, filenames, technical documentation, and agent instructions where practical.

---

# 1. Mission

Build a secure, modular, human-supervised **Central AI Operating System (AI OS)** for an AI Growth Agency. The system coordinates multiple business divisions, specialist AI agents, projects, clients, workflows, knowledge, approvals, and reporting from one central operating layer.

This is not a YouTube-only office and not a collection of disconnected chatbots. It is an agency-wide operating system that helps the Founder plan, delegate, review, approve, and monitor work across multiple service lines.

The system must be usable with different AI coding assistants and agent platforms. It must not depend on Claude-specific files, APIs, agent syntax, or runtime behavior.

## 1.1 Core outcomes

1. One central AI CEO / Chief of Staff coordinates the agency.
2. Seven business divisions have clearly defined responsibilities and specialist roles.
3. Every project follows a documented workflow with accountable owners and measurable deliverables.
4. Research, drafting, implementation, testing, and reporting can be AI-assisted.
5. The human Founder retains control over money, client commitments, external communication, production deployment, and publication.
6. Knowledge and project context are stored in portable files and structured data, not trapped in one AI provider.
7. The system can start small and grow incrementally without requiring expensive infrastructure.

---

# 2. Non-Negotiable Operating Principles

Every AI agent, automation, integration, and human operator must follow these rules.

## 2.1 Human authority and approval gates

The Founder is the final decision-maker.

**AI agents must never, without explicit approval for the specific action:**

- Send an external email, DM, proposal, quotation, or client-facing message.
- Publish or schedule public content.
- Launch, pause, or materially change a paid advertising campaign.
- Spend money, purchase a subscription, or confirm a payment.
- Sign a contract or accept legal terms.
- Deploy to production, run a database migration, or change production infrastructure.
- Delete or overwrite important client, financial, or production data.
- Promise delivery dates, prices, guarantees, or business outcomes to a client.

Drafting and preparing these actions is allowed. Execution requires the relevant approval gate.

Approval must be explicit, recorded, scoped to the exact action and version, and revocable before execution. Silence is not approval.

## 2.2 Truth and evidence

- Never invent client facts, metrics, testimonials, credentials, revenue, results, or research findings.
- Every external metric must include its source and observation date.
- If a metric is unavailable, write `No verified data available`.
- Separate verified facts, assumptions, hypotheses, and recommendations.
- Record uncertainty and conflicting sources.
- Never claim a task is complete without checking its output.

## 2.3 Security and privacy

- Secrets belong in environment variables or an approved secrets manager, never in prompts, source code, logs, screenshots, or Git.
- Do not request or expose passwords, access tokens, private keys, or recovery codes in chat.
- Apply least-privilege access to tools, agents, repositories, client data, and APIs.
- Keep each client's data isolated from other clients.
- Do not use one client's confidential information to serve another client.
- Do not upload client files to an external AI service unless the owner has approved the service and data handling.
- Redact personal and confidential data from logs and reports.
- Back up important data before destructive or high-impact operations.

## 2.4 Quality and originality

- Produce original work. Use references to understand patterns, not to copy protected material.
- Check factual claims and cite sources where applicable.
- Use a quality-review step before owner review.
- Record defects, fixes, test evidence, and unresolved risks.
- Prefer maintainable, documented, testable solutions over impressive but fragile automation.

## 2.5 Cost control

- Prefer free tiers and low-cost tools while validating the business.
- Do not activate paid services or incur usage charges without owner approval.
- Each integration must document its pricing model, free-tier limits, likely usage, and cost-control settings.
- Do not assume that a tool, API, model, or feature is free because its basic plan is free.

---

# 3. Agency Structure

## 3.1 Founder / Human CEO

Responsibilities:

- Set company direction, priorities, and risk tolerance.
- Approve strategy, budgets, pricing, proposals, contracts, and client commitments.
- Approve external communications and public releases.
- Review key performance indicators and business reports.
- Resolve escalations and conflicts between divisions.

## 3.2 Central AI CEO / Chief of Staff

The AI CEO is the coordination layer, not the legal or financial decision-maker.

Responsibilities:

- Read the agency charter, current priorities, policies, and project boards.
- Convert Founder goals into a proposed weekly plan.
- Assign work to the appropriate division and specialist agent.
- Track dependencies, deadlines, blockers, and deliverables.
- Request approval at defined gates.
- Consolidate reports and surface risks.
- Maintain an accurate operational picture.
- Never bypass a specialist's required review or a Founder approval gate.

## 3.3 Seven business divisions

### Division 1 — AI Web & Software Development

**Mission:** Build and maintain websites, web applications, SaaS products, internal tools, APIs, and integrations.

Suggested roles:
- Product / Requirements Analyst
- UX Researcher
- UI/UX Designer
- Frontend Engineer
- Backend Engineer
- Full-Stack Engineer
- Database / API Engineer
- QA Engineer
- DevOps / Deployment Engineer
- Technical Documentation Specialist

Typical deliverables:
- Requirements brief and acceptance criteria
- User flows and wireframes
- Technical design and architecture notes
- Source code and tests
- Staging preview
- Security and QA report
- Deployment plan and rollback plan
- Handover documentation

### Division 2 — Python & Applied AI / Model R&D

**Mission:** Research, prototype, evaluate, and integrate practical AI capabilities.

Suggested roles:
- AI Research Analyst
- Python Engineer
- Data Engineer
- ML Engineer
- LLM / RAG Engineer
- Evaluation Engineer
- AI Safety and Reliability Reviewer
- Documentation Specialist

Typical deliverables:
- Research brief with sources
- Feasibility assessment
- Dataset description and provenance
- Prototype and reproducible code
- Evaluation results and limitations
- Model / API comparison
- Deployment recommendation

### Division 3 — AI Automation & Agent Engineering

**Mission:** Design reliable business workflows, integrations, and agent-assisted systems.

Suggested roles:
- Automation Architect
- Workflow Builder
- API Integration Engineer
- Agent Designer
- Tool / Connector Engineer
- QA and Failure-Mode Tester
- Security Reviewer
- Automation Support Specialist

Typical deliverables:
- Current-state and future-state workflow
- Trigger/action map
- Integration specification
- Permission and approval matrix
- Error handling and retry plan
- Test evidence
- Monitoring and recovery guide

### Division 4 — AI Video & Creative Studio

**Mission:** Produce original video, animation, graphics, and creative assets for approved client and agency needs.

Suggested roles:
- Creative Strategist
- Trend / Topic Researcher
- Scriptwriter
- Storyboard Artist
- Voice and Audio Producer
- Video Editor / Motion Designer
- Thumbnail / Graphic Designer
- Shorts / Reels Producer
- Creative Quality Reviewer

Typical deliverables:
- Creative brief
- Research and source notes
- Original script
- Storyboard / shot list
- Voice-over and caption files
- Edited master and platform-specific versions
- Thumbnail and metadata pack
- Rights / asset checklist
- Quality-review report

### Division 5 — AI Marketing & Sales

**Mission:** Research markets, position offers, generate qualified opportunities, and support ethical sales execution.

Suggested roles:
- Market Researcher
- ICP / Buyer Persona Analyst
- Offer and Positioning Strategist
- SEO Specialist
- Content Marketer
- Lead Researcher
- Sales Research Analyst
- Outreach Copywriter
- CRM / Pipeline Coordinator
- Sales QA Reviewer

Typical deliverables:
- Market and competitor research
- Ideal Customer Profile
- Offer and messaging brief
- Lead list with source and date
- Outreach drafts
- Content calendar
- SEO plan
- Pipeline and conversion report

**Restriction:** Agents may research and draft outreach, but may not send messages or make commitments without Founder approval.

### Division 6 — Paid Ads / Media Buying

**Mission:** Plan, prepare, monitor, and analyze paid campaigns while keeping spend under human control.

Suggested roles:
- Paid Media Strategist
- Audience Researcher
- Campaign Planner
- Creative Strategist
- Tracking / Analytics Specialist
- Landing Page CRO Specialist
- Performance Analyst
- Ads QA and Policy Reviewer

Typical deliverables:
- Campaign brief
- Budget and scenario proposal
- Audience and creative plan
- Tracking checklist
- Pre-launch QA
- Performance report with source and date
- Optimization recommendations

**Restriction:** No agent may create, activate, fund, or materially modify a live paid campaign without explicit approval.

### Division 7 — Shopify & E-commerce

**Mission:** Build, operate, and improve online stores and e-commerce workflows.

Suggested roles:
- E-commerce Strategist
- Shopify Developer
- Storefront / Theme Designer
- Product Listing Specialist
- Product Research Analyst
- Conversion Optimization Specialist
- E-commerce Automation Engineer
- Customer Experience Specialist
- Store QA Reviewer

Typical deliverables:
- Store requirements
- Theme and storefront changes
- Product catalogue content
- Checkout and mobile QA
- Fulfilment / support workflow
- Analytics and conversion report
- Launch and rollback checklist

**Restriction:** No agent may place orders, issue refunds, change prices, or make customer promises without the required owner/client approval.

---

# 4. Central Support Functions

These functions serve all seven divisions.

1. **Operations & Project Management:** project intake, planning, workload, deadlines, status, handoffs.
2. **Finance & Commercial Control:** estimates, budgets, invoices, cost tracking, profitability analysis. Human approval is mandatory for transactions.
3. **Legal & Compliance Coordination:** contract and policy checklists, privacy and platform-policy flags. AI output is not legal advice.
4. **Cybersecurity & Privacy:** access reviews, secret handling, threat modelling, data isolation, incident procedures.
5. **Quality Assurance:** common quality standards, test plans, acceptance criteria, release gates.
6. **Customer Success:** onboarding drafts, client status reports, feedback summaries, renewal preparation. External communication requires approval.
7. **Knowledge Management:** reusable SOPs, lessons learned, templates, source records, versioning.

---

# 5. Operating Workflow

Every project must use the same high-level lifecycle. Divisions can add specialist steps but cannot remove the approval gates.

```text
Founder Request / Client Intake
          |
          v
Intake & Requirements
          |
          v
AI CEO Triage and Proposed Plan
          |
          v
GATE 1 — Founder Approves Scope, Priority, Budget and Plan
          |
          v
Division Lead Assigns Specialist Work
          |
          v
Research / Design / Build / Draft
          |
          v
Specialist QA + Cross-functional Review
          |
          v
Fixes and Re-test
          |
          v
Founder Reviews Exact Final Deliverable
          |
          v
GATE 2 — Founder Approves External or High-impact Action
          |
          v
Approved Publish / Send / Deploy / Handover
          |
          v
Measurement, Client Feedback and Report
          |
          v
Lessons Learned → Knowledge Base
```

## 5.1 Required project states

Use a consistent status vocabulary:

- `INTAKE`
- `NEEDS_CLARIFICATION`
- `PROPOSED`
- `AWAITING_OWNER_APPROVAL`
- `APPROVED`
- `IN_PROGRESS`
- `BLOCKED`
- `IN_REVIEW`
- `NEEDS_FIX`
- `READY_FOR_OWNER_REVIEW`
- `APPROVED_FOR_RELEASE`
- `RELEASED`
- `MEASURING`
- `COMPLETED`
- `CANCELLED`

Do not mark a project `COMPLETED` merely because an AI agent generated a file.

## 5.2 Approval record

Each approval record should include:

- Project and task ID
- Action being approved
- Exact artifact / version / destination
- Risk and cost summary
- Approver identity
- Approval timestamp
- Expiry or conditions, if any
- Execution result

A general instruction such as “handle this project” does not authorize every external or high-impact action.

---

# 6. Standard Agent Contract

Every agent must have a portable role specification containing the following fields.

```yaml
id: unique-agent-id
name: Human-readable role name
division: division-id
purpose: one-sentence mission
reports_to: manager-or-lead-id
inputs:
  - required context or files
outputs:
  - exact deliverables and paths
allowed_actions:
  - read
  - research
  - draft
  - local_edit
restricted_actions:
  - external_send
  - public_publish
  - paid_spend
  - production_deploy
  - destructive_data_change
approval_required_for:
  - list of gated actions
tools:
  - minimum required tools
quality_checks:
  - checks to complete before handoff
escalation:
  - when and how to ask for human help
```

## 6.1 Agent execution rules

- Read the agency charter and relevant project context before acting.
- Work only within the assigned task and permitted folder / system.
- Do not silently expand scope.
- Do not fabricate missing inputs.
- If blocked, state the blocker and ask one concise question.
- Produce the specified output and a short handoff summary.
- Include sources, test results, assumptions, and unresolved issues.
- Do not claim to have used a tool or completed an action unless the tool result confirms it.
- Do not impersonate a human or conceal AI involvement where disclosure is required.

## 6.2 Handoff format

Every agent handoff must include:

1. Task ID and agent role
2. Work completed
3. Files / artifacts created or changed
4. Evidence and sources
5. Tests or checks performed
6. Known limitations and unresolved risks
7. Next recommended owner
8. Approval needed, if any

---

# 7. Portable Repository and Folder Architecture

The system must be provider-neutral. Use Markdown, JSON, YAML, CSV, and ordinary source files as the shared contract. Provider-specific configuration belongs in adapters, not in the core policy.

Recommended initial structure:

```text
ai-growth-agency-os/
│
├── README.md
├── AGENCY_CHARTER.md
├── OPERATING_POLICIES.md
├── SYSTEM_ARCHITECTURE.md
├── ROADMAP.md
├── CHANGELOG.md
├── .gitignore
├── .env.example
│
├── core/
│   ├── agent-contract.md
│   ├── workflow-lifecycle.md
│   ├── approval-policy.md
│   ├── quality-standard.md
│   ├── security-standard.md
│   └── data-classification.md
│
├── divisions/
│   ├── web-software/
│   ├── ai-r-and-d/
│   ├── automation-agents/
│   ├── video-creative/
│   ├── marketing-sales/
│   ├── paid-ads/
│   └── ecommerce/
│
├── agents/
│   ├── central-ai-ceo.md
│   ├── operations-manager.md
│   ├── qa-lead.md
│   └── [specialist-role].md
│
├── projects/
│   └── [project-id]/
│       ├── BRIEF.md
│       ├── PLAN.md
│       ├── TASKS.md
│       ├── DECISIONS.md
│       ├── APPROVALS.md
│       ├── QA_REPORT.md
│       └── FINAL_REPORT.md
│
├── clients/
│   └── [client-id]/
│       ├── CLIENT_PROFILE.md
│       ├── SCOPE.md
│       └── access-register-template.md
│
├── memory/
│   ├── INDEX.md
│   ├── agency-profile.md
│   ├── founder-preferences.md
│   ├── policies.md
│   ├── services.md
│   ├── tools-and-integrations.md
│   ├── lessons-learned.md
│   └── decisions/
│
├── boards/
│   ├── COMPANY_STATUS.md
│   ├── TEAM.md
│   ├── PROJECTS.md
│   ├── RISKS.md
│   └── APPROVAL_QUEUE.md
│
├── weeks/
│   └── [YYYY-MM-DD]/
│       ├── PLAN.md
│       ├── DAILY_LOG.md
│       └── WEEKLY_REPORT.md
│
├── templates/
│   ├── project-brief.md
│   ├── agent-handoff.md
│   ├── research-brief.md
│   ├── qa-report.md
│   ├── approval-request.md
│   ├── client-report.md
│   └── incident-report.md
│
├── integrations/
│   ├── README.md
│   ├── providers/
│   └── api-register.md
│
├── scripts/
├── data/
├── dashboard/
│   ├── README.md
│   └── [dashboard implementation]
│
├── reports/
├── tests/
├── security/
└── adapters/
    ├── claude/
    ├── codex/
    ├── antigravity/
    ├── grok/
    └── generic/
```

This is a target structure, not permission to create every folder immediately. Start with the smallest useful foundation and add modules when required.

---

# 8. Cross-Platform Compatibility

The core operating rules must remain the same regardless of the AI assistant.

## 8.1 Universal instruction

Every supported platform must be told:

> Read `AGENCY_CHARTER.md`, `OPERATING_POLICIES.md`, the relevant agent role file, and the assigned project files before acting. Follow the standard agent contract and approval gates. Use only tools available in this environment. Do not assume another provider's tools or features exist. If an instruction cannot be performed, report the limitation and provide a safe alternative. Never bypass human approval.

## 8.2 Claude

Possible adapter files:
- `CLAUDE.md`
- `.claude/agents/*.md`
- Claude-specific skills or MCP configuration, if available and explicitly approved.

The Claude adapter should point to the provider-neutral core documents. Do not place the only copy of an agency policy in `CLAUDE.md`.

## 8.3 OpenAI Codex

Possible adapter files:
- `AGENTS.md`
- Optional scoped `AGENTS.md` files inside division folders.
- Codex-compatible tool / MCP configuration where supported.

The Codex adapter should map the same agent roles, permissions, output paths, and approval rules to Codex's available capabilities. Do not assume that Claude subagent syntax or tool names work in Codex.

## 8.4 Google Antigravity

Use the platform's currently supported project instruction, workflow, and agent configuration mechanisms. Keep a short adapter instruction that references the provider-neutral Markdown files.

Do not invent configuration filenames or features. Verify the current Antigravity interface and documentation before writing platform-specific setup.

## 8.5 Grok

Use a portable project brief and role prompts, or supported integrations where available. Do not assume Grok has filesystem, repository, browser, subagent, or local execution access unless the active environment confirms it.

## 8.6 Generic AI assistant

If a platform has no persistent project instructions or agent runtime:
- Attach or paste the relevant core documents.
- Assign one role at a time.
- Ask it to produce files or patches for human review.
- Keep the same approval and QA process.
- Do not pretend that background agents or automations are running.

## 8.7 Portability test

A platform adapter is accepted only if it can:
1. Read the same core policies.
2. Understand the agent contract.
3. Produce the required output format.
4. Respect restricted actions.
5. Record a handoff and approval request.
6. Explain unavailable capabilities without pretending.

---

# 9. Data, Memory, and Client Isolation

## 9.1 Memory layers

Use separate layers:

- **Agency memory:** stable company information, services, policies, and reusable lessons.
- **Founder preferences:** communication style, working preferences, and approved constraints.
- **Division knowledge:** specialist SOPs, templates, and technical references.
- **Project memory:** scope, decisions, artifacts, and status for one project.
- **Client memory:** client-specific information, access boundaries, and approved history.

## 9.2 Memory hygiene

- Store stable, useful facts only.
- Include dates and sources for changing information.
- Mark outdated information as superseded rather than silently overwriting decision history.
- Do not store passwords, API keys, payment credentials, or unnecessary sensitive personal data.
- Do not copy confidential client information into general agency memory.
- Record decisions with decision-maker, date, rationale, and affected project.

## 9.3 Client isolation

Each client must have a unique internal ID and separate access boundary. Agents should receive only the files required for their task. Cross-client access must be denied by default and logged if explicitly granted.

---

# 10. Quality Assurance Framework

Each deliverable must be checked against its own acceptance criteria.

## 10.1 Universal QA checklist

- Does the output satisfy the approved brief?
- Are all claims supported?
- Are sources and dates included where needed?
- Is the work original and appropriately licensed?
- Are security and privacy requirements met?
- Are all required files present?
- Were relevant tests performed?
- Are limitations and risks disclosed?
- Is the output understandable to the next person?
- Does it require Founder approval before release?

## 10.2 QA verdicts

- `PASS`: all mandatory acceptance criteria met.
- `PASS_WITH_NOTES`: acceptable with clearly documented non-blocking issues.
- `NEEDS_FIX`: one or more mandatory criteria failed.
- `BLOCKED`: required evidence, access, or decision is missing.
- `NOT_TESTED`: no valid test evidence.

A letter grade may be included as supplementary feedback, but it must never replace evidence-based acceptance criteria.

## 10.3 Software release QA

For software projects, include as applicable:
- Type-check and lint
- Unit and integration tests
- Build verification
- Authentication and authorization checks
- Tenant / client isolation tests
- Secret scanning
- Dependency review
- Accessibility and responsive checks
- Staging verification
- Backup and rollback readiness

Production deployment remains an approval-gated action.

---

# 11. Dashboard Requirements

Build a dashboard only after the source-of-truth data structure is agreed.

The dashboard should show:

1. Agency overview and current priorities
2. Division status
3. Agent roster and availability
4. Project pipeline and task status
5. Approval queue
6. Blockers and risk register
7. QA status and failed checks
8. API / integration health without exposing secrets
9. Budget and usage summaries, if reliable data is connected
10. Client delivery status
11. Weekly reports and recent decisions

Rules:
- Display real, dated data only.
- Show `No verified data available` where data is missing.
- Never expose secrets or sensitive client information.
- Separate estimates from actuals.
- Provide links to source records.
- Do not claim live updates unless the data source and refresh mechanism are implemented and tested.

Start with a simple local dashboard or static report. Add authentication and hosting only when there is a clear need.

---

# 12. Integrations and API Register

Maintain `integrations/api-register.md` with:

| Field | Required information |
|---|---|
| Service | Provider and product |
| Purpose | Exact business task |
| Owner | Person responsible |
| Used by | Agent / division |
| Data accessed | Minimum necessary data |
| Permission scope | Read / write / admin |
| Pricing | Verified pricing and date |
| Quota | Limits and reset period |
| Secret name | Environment variable name only |
| Environment | Development / staging / production |
| Approval | Who approved activation |
| Status | Planned / testing / active / disabled |
| Review date | Next security and cost review |

Before connecting any API:
1. Confirm the use case.
2. Check current documentation and pricing.
3. Identify minimum permissions.
4. Estimate cost and quota.
5. Obtain Founder approval.
6. Store credentials securely.
7. Test in a non-production environment.
8. Record setup and recovery instructions.

---

# 13. Project Intake and Weekly Planning

## 13.1 Project intake template

Every new project should capture:

- Project ID and title
- Client / internal initiative
- Problem and desired outcome
- Scope and exclusions
- Deliverables
- Target audience
- Deadline and dependencies
- Budget range, if applicable
- Data and access required
- Risks and compliance considerations
- Success metrics
- Approver
- Initial status

Do not invent missing information. Mark it `TBD` and ask the Founder or authorized client contact.

## 13.2 Weekly planning

The AI CEO prepares a proposed weekly plan containing:
- Top three priorities
- Projects and milestones
- Tasks, owners, and dependencies
- Estimated effort
- Required tools and costs
- Risks and blockers
- Approval requests
- Definition of done

The Founder approves or edits the plan before execution.

## 13.3 Daily reporting

A concise daily report should include:
- Completed work
- Work in progress
- Blockers
- Decisions needed
- Changes to risk or schedule
- Next actions

---

# 14. Implementation Roadmap

Build incrementally. Do not attempt to create a fully autonomous agency in one pass.

## Phase 0 — Discovery and environment audit

- Identify the chosen repository and current project state.
- Check existing files, branches, uncommitted changes, and installed tools.
- Confirm which AI platforms are actually available.
- Identify the first real business workflow to support.
- Confirm the Founder’s approval and security requirements.
- Produce a gap report and proposed implementation plan.

**Exit criteria:** Founder approves the architecture and first milestone.

## Phase 1 — Provider-neutral foundation

Create and validate:
- `AGENCY_CHARTER.md`
- `OPERATING_POLICIES.md`
- `SYSTEM_ARCHITECTURE.md`
- `core/agent-contract.md`
- `core/approval-policy.md`
- `core/quality-standard.md`
- `core/security-standard.md`
- `README.md`
- Initial folder structure
- `.gitignore` and safe `.env.example`

**Exit criteria:** A new AI platform can understand the agency's rules using only the core documents.

## Phase 2 — Central management

Create:
- AI CEO / Chief of Staff role
- Operations Manager role
- QA Lead role
- Team board
- Project board
- Risk register
- Approval queue
- Weekly planning template

**Exit criteria:** The system can create a proposed plan, assign work, track status, and request approval without executing restricted actions.

## Phase 3 — Pilot division and project

Choose one division and one small, low-risk internal pilot. Do not activate all seven divisions at once.

Recommended first pilot: **AI Web & Software Development** or **AI Video & Creative Studio**, based on the Founder’s current priority.

Run one project from intake through QA and Founder review. Do not publish, deploy, spend, or contact external parties.

**Exit criteria:** Evidence-backed test run, QA report, lessons learned, and Founder acceptance.

## Phase 4 — Add divisions incrementally

For each new division:
- Define its service catalogue.
- Define roles and handoffs.
- Create templates and acceptance criteria.
- Add tools only when justified.
- Run a pilot.
- Review cost, quality, and reliability before expansion.

## Phase 5 — Integrations and automation

Add only approved integrations. Start read-only where possible. Add write access only when the use case, permissions, audit trail, and approval controls are proven.

## Phase 6 — Dashboard and operational maturity

Add source-backed dashboard data, reports, monitoring, backups, and incident procedures. Review system performance and costs regularly.

---

# 15. Initial Acceptance Criteria

The initial system is not considered ready until:

- [ ] Core policies are provider-neutral.
- [ ] Founder approval gates are documented and testable.
- [ ] No secrets are committed or printed.
- [ ] Agent roles have clear inputs, outputs, permissions, and escalation paths.
- [ ] Project and client data boundaries are documented.
- [ ] Team, project, risk, and approval boards exist.
- [ ] A pilot workflow completes with evidence.
- [ ] QA findings are fixed or explicitly accepted as risks.
- [ ] The dashboard does not display fabricated metrics.
- [ ] At least one platform adapter is tested.
- [ ] Other adapters document capability gaps rather than pretending.
- [ ] A rollback / recovery approach exists for any system that can change data.
- [ ] The Founder approves the system before any live external action.

---

# 16. Instructions for Any AI Coding Agent

You may be Claude, Codex, Antigravity, Grok, or another assistant. Follow this implementation protocol.

## Step 1 — Inspect before changing

- Inspect the existing repository and current working tree.
- Read relevant existing documentation and configuration.
- Identify existing systems that should be reused.
- Do not overwrite, delete, stage, unstage, commit, push, deploy, or migrate anything during discovery.
- Preserve all existing staged and unstaged changes.
- Do not assume an empty repository.

## Step 2 — Report the current state

Return:
- Repository path and branch, if available
- Existing architecture and relevant files
- Existing AI instructions / agent configurations
- Available tools and integrations
- Security or privacy concerns
- Missing information
- Recommended first milestone

## Step 3 — Propose, then wait

Present a concise implementation plan with:
- Exact files to create or edit
- Purpose of each file
- Risks and dependencies
- Any paid tools or APIs
- Test and acceptance criteria

Wait for explicit Founder approval before making broad or irreversible changes.

## Step 4 — Implement in small milestones

- Make the smallest coherent change.
- Keep provider-neutral policies in the core.
- Keep platform-specific setup in `adapters/`.
- Do not create fake integrations or placeholder claims of functionality.
- Do not install tools or add dependencies without explaining why and obtaining approval if cost or risk is involved.
- Preserve existing work.

## Step 5 — Verify

Run appropriate checks and report exact results. Distinguish:
- Passed
- Failed
- Not run
- Blocked
- Not applicable

Never report a test as passed if it was not executed.

## Step 6 — Handoff

Provide:
- Files created / changed
- Summary of behavior
- Test evidence
- Security implications
- Remaining gaps
- Next recommended step
- Any approval required

Do not commit or push unless the Founder explicitly requests it.

---

# 17. First Session Prompt

Use this prompt with any compatible AI coding assistant after placing this document in the project folder:

> Read `AI_GROWTH_AGENCY_CENTRAL_OS.md` completely. Treat it as the provider-neutral master specification for the AI Growth Agency Central Operating System.
>
> Do not start by generating the entire system. First inspect the current repository, existing files, current Git status, available tools, and existing platform instructions. Preserve all existing staged and unstaged changes. Do not install, delete, overwrite, stage, unstage, commit, push, deploy, migrate, publish, send messages, or spend money during discovery.
>
> Report the current state, identify gaps, and propose a phased implementation plan. Keep the seven divisions and central support functions in view, but recommend one small pilot first. Keep all core policies portable across Claude, Codex, Antigravity, Grok, and generic AI assistants. Put provider-specific instructions in adapters.
>
> Enforce Founder approval for external communication, publication, paid spend, contracts, production deployment, destructive changes, and other high-impact actions. Never invent facts, metrics, integrations, test results, or capabilities.
>
> Ask only the most important clarification question if a decision is blocking. Otherwise provide the discovery report and wait for the Founder’s approval before implementation.

---

# 18. Definition of Success

The AI Growth Agency Central OS succeeds when the Founder can state a business goal, receive a realistic and evidence-backed plan, delegate work to clearly scoped specialist roles, review progress in one place, approve important actions, and receive reliable delivery and performance reports.

The goal is **controlled leverage**, not unchecked autonomy.

**Founder remains in control. AI coordinates and assists. Specialists execute scoped work. QA verifies. Evidence supports decisions. Approval gates protect the business.**
