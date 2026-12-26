import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import office_service as service


class OfficeServiceTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.base = Path(self.temp.name)
        self.override = patch.object(service, "RUNS_DIR", self.base)
        self.override.start()
        self.fixture = json.loads((service.MODULE / "example-request.json").read_text(encoding="utf-8"))

    def tearDown(self):
        self.override.stop()
        self.temp.cleanup()

    def approve(self, run, gate):
        item = run["gates"][gate]
        return service.decision(run["run_id"], gate, item["artifact"], item["destination"],
                                "APPROVED", "Fictional test decision")

    def test_run_board_review_and_artifact(self):
        run = service.create(self.fixture, "repairable")
        self.assertEqual(service.list_runs()[0]["run_id"], run["run_id"])
        run = self.approve(run, "SCOPE")
        run = service.resume(run["run_id"])
        self.assertEqual([r["verdict"] for r in run["reviews"]], ["NEEDS_FIX", "PASS"])
        artifact = service.artifact(run["run_id"], run["artifacts"][-1]["version"])
        self.assertIn(self.fixture["title"], artifact["content"])
        run = self.approve(run, "HANDOFF")
        run = service.resume(run["run_id"])
        self.assertEqual(run["state"], "READY_FOR_OWNER_REVIEW")
        self.assertEqual(run["execution"], "NOT_EXECUTED")

    def test_notification_read_persists_without_approval(self):
        run = service.create(self.fixture)
        updated = service.acknowledge(run["run_id"], 0)
        self.assertEqual(updated["read_notifications"], [0])
        self.assertEqual(service.get(run["run_id"])["state"], "AWAITING_OWNER_APPROVAL")
        self.assertEqual(service.acknowledge(run["run_id"], 0)["read_notifications"], [0])
        with self.assertRaises(ValueError):
            service.acknowledge(run["run_id"], 99)

    def test_pending_and_mismatched_decisions_do_not_resume(self):
        run = service.create(self.fixture)
        with self.assertRaises(ValueError):
            service.resume(run["run_id"])
        with self.assertRaises(ValueError):
            service.decision(run["run_id"], "SCOPE", "different", "local pilot", "APPROVED", "Test")
