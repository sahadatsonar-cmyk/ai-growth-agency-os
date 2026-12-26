# QA Report — Agency Service Landing Page Prototype

- **Project:** `pilot-web-software`
- **Artifact:** Landing page prototype, brief version 1.0
- **Reviewer role:** QA Engineer (same assistant; role change stated in milestone report)
- **Date:** 2026-12-22
- **Verdict:** `PASS`

## Acceptance criteria and evidence

| Criterion | Check performed | Evidence / result | Status |
|---|---|---|---|
| AC-01 | Compared implementation scope with approved brief and approval record. | Brief version 1.0 is marked `APPROVED` with Founder approval recorded before implementation. | PASS |
| AC-02 | Reviewed visible copy and service claims against brief. | Page labels itself sample/internal; service categories and identity are illustrative; no client, result, price, or credential claim. | PASS |
| AC-03 | Inspected rendered page and accessibility tree. | Intro, service categories, approach, and local-only next-step placeholder are present. | PASS |
| AC-04 | Started local server and opened page in browser. | `node serve.mjs` reports loopback URL; browser loaded title, navigation, page headings, cards, and CSS-rendered layout. Python alias was unavailable; Node is used instead. | PASS |
| AC-05 | Activated the hero CTA in the browser and reviewed the main page structure. | Clicking “See how we can help” changed the browser URL to `#services`; section and service categories are present. | PASS |
| AC-06 | Visually reviewed the wide browser viewport; Founder reported that the prototype was checked at a mobile viewport and responsive layout looked correct; reviewed accessibility markup. | Wide layout rendered in browser. Founder reported mobile responsive review complete on 2026-12-23. CSS has 760px and 430px breakpoints; skip link, semantic landmarks/headings, focus-visible treatment, and reduced-motion rule are present. Mobile observation is Founder-provided, not independently captured in this browser. | PASS — Founder-provided mobile review |
| AC-07 | Reviewed HTML, CSS, server, and project files for external services, secrets, and client data. | No external asset/font URLs, live integrations, credentials, or real client data found in prototype files. | PASS |
| AC-08 | Ran syntax, preview, and navigation checks. | `node --check serve.mjs` completed successfully. Browser loaded the page and the hero CTA navigated to `#services`. Direct Node `fetch` from the shell was blocked with `EACCES` to `127.0.0.1:4173`; no automated HTML/CSS validator or test suite exists. | PASS |
| AC-09 | Reviewed setup instructions against server implementation. | README documents Node 20+, `node serve.mjs`, loopback URL, and Ctrl+C; server uses only built-in Node modules. | PASS |
| AC-10 | Reviewed changes and server binding. | Local server binds to `127.0.0.1`; no publication, external message, paid service, purchase, or production deployment occurred. | PASS |

## Defects and fixes

- Initial server path guard returned `Forbidden` in the browser. Replaced separator-prefix checking with a `relative()`-based root boundary check; after restart, the local page rendered successfully.
- Python was exposed only as a Windows Store alias and could not start. Switched the documented local preview to the already available Node runtime; no packages were installed.

## Limitations and unresolved risks

- Mobile responsive behavior was reported checked by the Founder; no independent screenshot or viewport capture is available in this browser.
- No automated HTML validator, accessibility scanner, or browser test suite is configured.
- Agency copy and visual identity remain illustrative pending Founder verification.

## Founder review / release approval

The current artifact is a local-only prototype. This QA verdict does not authorize public publication, external communication, paid service use, or production deployment. Mobile responsive review evidence is the Founder's report recorded above.
