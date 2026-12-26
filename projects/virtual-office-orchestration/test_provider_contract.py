import json
from pathlib import Path
import tempfile
import unittest

import office_orchestrator as office
from provider_contract import DeterministicDraftProvider, DraftRequest, DraftResult, ProviderInfo

FIXTURE = json.loads(Path(__file__).with_name("example-request.json").read_text(encoding="utf-8"))


class FixtureProvider:
    def generate(self, request):
        result = DeterministicDraftProvider().generate(request)
        return DraftResult(result.content, ProviderInfo(provider="test-fixture", mode="offline-test"))


class FailingProvider:
    def generate(self, request):
        raise RuntimeError("Fictional failure")


class ProviderTests(unittest.TestCase):
    def test_contract_is_repeatable_and_reports_unknown_usage(self):
        request = DraftRequest.from_mapping(FIXTURE)
        provider = DeterministicDraftProvider()
        first = provider.generate(request)
        self.assertEqual(first, provider.generate(request))
        self.assertEqual(office.review_text(FIXTURE, first.content)["verdict"], "PASS")
        self.assertIsNone(first.metadata()["input_tokens"])

    def test_provider_result_is_recorded(self):
        with tempfile.TemporaryDirectory() as temp:
            run = office.start(temp, FIXTURE)
            gate = run["gates"]["SCOPE"]
            office.decide(temp, run["run_id"], "SCOPE", gate["artifact"], gate["destination"],
                          "APPROVED", "Founder", "Fictional test")
            run = office.resume(temp, run["run_id"], provider=FixtureProvider())
            self.assertEqual(run["artifacts"][0]["provider"]["provider"], "test-fixture")
            self.assertEqual(run["state"], "AWAITING_OWNER_APPROVAL")

    def test_provider_failure_stops_and_notifies(self):
        with tempfile.TemporaryDirectory() as temp:
            run = office.start(temp, FIXTURE)
            gate = run["gates"]["SCOPE"]
            office.decide(temp, run["run_id"], "SCOPE", gate["artifact"], gate["destination"],
                          "APPROVED", "Founder", "Fictional test")
            run = office.resume(temp, run["run_id"], provider=FailingProvider())
            self.assertEqual(run["state"], "BLOCKED")
            self.assertEqual(run["events"][-1]["kind"], "PROVIDER_FAILURE")
            self.assertTrue(run["notifications"])
