"""Local Ollama draft adapter. Model downloads and hosted calls are never initiated here."""
import json
from urllib.request import Request, urlopen

from provider_contract import DraftResult, ProviderInfo

BASE_URL = "http://127.0.0.1:11434"


def ollama_json(path, payload=None, timeout=3):
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    request = Request(BASE_URL + path, data=body,
                      headers={"Content-Type": "application/json"} if body else {})
    with urlopen(request, timeout=timeout) as response:
        return json.load(response)


def local_models():
    data = ollama_json("/api/tags")
    # Ollama can expose cloud models through its local API. Exclude cloud entries.
    return sorted({item["name"] for item in data.get("models", [])
                   if isinstance(item, dict) and isinstance(item.get("name"), str)
                   and item["name"] and ":cloud" not in item["name"].lower()
                   and "-cloud" not in item["name"].lower()
                   and not item.get("remote_model") and not item.get("remote_host")})


def provider_catalog():
    try:
        models = local_models()
        status = "AVAILABLE"
    except (OSError, ValueError, TypeError, AttributeError):
        models, status = [], "UNAVAILABLE"
    return [
        {"id": "local-deterministic", "kind": "local", "status": "AVAILABLE", "models": []},
        {"id": "ollama", "kind": "local", "status": status, "models": models},
        {"id": "gemini", "kind": "hosted", "status": "PLANNED", "models": []},
        {"id": "groq", "kind": "hosted", "status": "PLANNED", "models": []},
        {"id": "hosted-api", "kind": "hosted", "status": "PLANNED", "models": []},
    ]


class OllamaDraftProvider:
    def __init__(self, model):
        self.model = model

    def generate(self, request):
        if not self.model or self.model not in local_models():
            raise ValueError("Selected local model is unavailable")
        sections = "\n\n".join(f"### {s.title}\n{s.content}" for s in request.sections)
        criteria = "\n".join("- " + c for c in request.acceptance_criteria)
        template = (f"# {request.title}\n\n## Objective\n{request.objective}\n\n"
                    f"## Proposed sections\n{sections}\n\n## Acceptance criteria\n{criteria}\n")
        prompt = ("Prepare the following fictional Markdown draft. Preserve the title, objective, "
                  "section headings and content, and acceptance criteria exactly. "
                  "Return only the Markdown, without code fences.\n\n" + template)
        result = ollama_json("/api/generate", {"model": self.model, "prompt": prompt,
                                              "stream": False}, timeout=180)
        content = result.get("response")
        if not result.get("done") or not isinstance(content, str) or not content.strip():
            raise ValueError("Ollama returned no completed draft")
        return DraftResult(content.strip() + "\n", ProviderInfo(
            provider="ollama", mode="local-inference", model=self.model,
            input_tokens=result.get("prompt_eval_count"), output_tokens=result.get("eval_count")))
