import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import office_orchestrator as office
import ollama_provider as ollama
from provider_contract import DeterministicDraftProvider, DraftRequest

FIXTURE = json.loads(Path(__file__).with_name("example-request.json").read_text(encoding="utf-8"))


class OllamaTests(unittest.TestCase):
    def test_catalog_excludes_cloud_and_keeps_hosted_planned(self):
        tags = {"models": [{"name": "example:latest"}, {"name": "example:cloud"}, {"name": "example:120b-cloud"},
                           {"name": "remote:latest", "remote_host": "example"}]}
        with patch.object(ollama, "ollama_json", return_value=tags):
            self.assertEqual(ollama.local_models(), ["example:latest"])
            self.assertEqual([p["status"] for p in ollama.provider_catalog()],
                             ["AVAILABLE", "AVAILABLE", "PLANNED", "PLANNED", "PLANNED"])

    def test_unavailable_runtime_is_reported(self):
        with patch.object(ollama, "ollama_json", side_effect=OSError):
            self.assertEqual(ollama.provider_catalog()[1]["status"], "UNAVAILABLE")

    def test_generation_records_usage_after_scope_approval(self):
        request = {**FIXTURE, "provider": "ollama", "model": "example:latest"}
        content = DeterministicDraftProvider().generate(DraftRequest.from_mapping(request)).content
        def response(path, payload=None, timeout=3):
            if path == "/api/tags":
                return {"models": [{"name": "example:latest"}]}
            self.assertEqual(path, "/api/generate")
            self.assertEqual(payload["model"], "example:latest")
            self.assertFalse(payload["stream"])
            return {"done": True, "response": content, "prompt_eval_count": 12, "eval_count": 20}
        with tempfile.TemporaryDirectory() as temp, patch.object(ollama, "ollama_json", side_effect=response):
            run = office.start(temp, request)
            gate = run["gates"]["SCOPE"]
            with self.assertRaises(ValueError):
                office.resume(temp, run["run_id"])
            office.decide(temp, run["run_id"], "SCOPE", gate["artifact"], gate["destination"],
                          "APPROVED", "Founder", "Local fictional test")
            run = office.resume(temp, run["run_id"])
            self.assertEqual(run["state"], "AWAITING_OWNER_APPROVAL")
            self.assertEqual(run["artifacts"][0]["provider"]["model"], "example:latest")
            self.assertEqual(run["artifacts"][0]["provider"]["output_tokens"], 20)

    def test_missing_model_and_hosted_provider_require_clarification(self):
        with tempfile.TemporaryDirectory() as temp:
            for index, selection in enumerate(({"provider": "ollama"}, {"provider": "gemini"})):
                run = office.start(temp, {**FIXTURE, **selection, "request_id": f"test-{index}"})
                self.assertEqual(run["state"], "NEEDS_CLARIFICATION")

    def test_unavailable_model_does_not_generate(self):
        with patch.object(ollama, "ollama_json", return_value={"models": []}) as call:
            with self.assertRaises(ValueError):
                ollama.OllamaDraftProvider("missing").generate(DraftRequest.from_mapping(FIXTURE))
            self.assertEqual(call.call_count, 1)
