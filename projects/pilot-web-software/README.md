# Agency Service Landing Page Prototype

Internal local-preview prototype for the approved `pilot-web-software` brief. The identity and copy are illustrative; they are not verified agency facts.

## Requirements

- Node.js 20 or newer. No package installation is required.
- Modern browser.

## Run locally

From this directory, run:

```sh
node serve.mjs
```

Then open `http://127.0.0.1:4173/`. Stop the server with `Ctrl+C`. The server binds to the local loopback interface. Do not expose or deploy this prototype publicly.

## Contents

- `index.html` — semantic page structure and sample copy.
- `styles.css` — responsive layout, illustration, and reduced-motion support; no external font or asset request.
- `serve.mjs` — dependency-free static server bound to loopback only.
- `QA_REPORT.md` — checks and evidence for the approved criteria.
- `FINAL_REPORT.md` — milestone outcome and remaining decisions.

There is no contact form or live service connection. Update sample copy only after Founder verification and approval.
