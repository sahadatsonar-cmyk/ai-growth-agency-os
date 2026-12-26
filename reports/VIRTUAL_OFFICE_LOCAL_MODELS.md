# Virtual Office — local model options

**Recorded:** 2026-12-25  
**Status:** Local adapter implemented; real inference not yet verified on this machine.

## Options

| Provider | Location | State | Cost and availability |
|---|---|---|---|
| Deterministic | Local | Available | Fixture generation without a model |
| Ollama | Local runtime | Adapter available | Local model download, hardware and electricity required; model licenses vary |
| Gemini | Hosted | Planned, inactive | Limited free tier for eligible models; verify current account terms before activation |
| Groq | Hosted | Planned, inactive | Free plan has model-specific limits; verify account limits before activation |
| Other hosted API | Hosted | Planned, inactive | Provider, model and budget TBD |

Sources checked 2026-12-25 include [Gemini pricing](https://aistudio.google.com/docs/pricing), [Groq limits](https://console.groq.com/docs/rate-limits), [Groq models](https://console.groq.com/docs/models), and [Ollama cloud versus local](https://docs.ollama.com/cloud). Availability and terms can change. Hosted free tiers may have data-handling conditions.

## Behavior

The dashboard discovers models from the local Ollama API and requires explicit selection. The selected provider and model are included in the scope artifact. Inference starts only after the Founder approves SCOPE and resumes the run. Provider and reported token counts are recorded in artifact metadata. The adapter never pulls models. Cloud-tagged and remote-marked entries are omitted from the selector.

The current functional reviewer checks the presence of supplied text. It does not assess semantic quality. A model may fail those checks and the bounded retry can still end in BLOCKED. The review scenarios are intended for the deterministic fixture.

Gemini and Groq have no active adapters or credentials in this implementation. A hosted pilot needs a specific model, approved data, destination, usage limits, budget and recorded Founder decision. No external inference was performed.

## Validation

- Virtual Office unit tests: 16 passed, including mocked Ollama responses and unavailable runtime behavior.
- Dashboard backend unit tests: 6 passed.
- Next.js build: passed.
- Real Ollama inference: NOT_TESTED. The Ollama command was not found on PATH during inspection.
