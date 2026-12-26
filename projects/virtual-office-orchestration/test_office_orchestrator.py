import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import office_orchestrator as office

HERE = Path(__file__).resolve().parent
FIXTURE = json.loads((HERE / "example-request.json").read_text(encoding="utf-8"))


class OfficeTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.base = Path(self.temp.name)

    def tearDown(self):
        self.temp.cleanup()

    def approve(self, run, gate, decision="APPROVED"):
        item = run["gates"][gate]
        return office.decide(self.base, run["run_id"], gate, item["artifact"], item["destination"],
                             decision, "Founder", "Fictional test decision")

    def test_plan_and_duplicate(self):
        run = office.start(self.base, FIXTURE)
        self.assertEqual(run["state"], "AWAITING_OWNER_APPROVAL")
        self.assertEqual(len(run["tasks"]), 5)
        self.assertEqual(office.start(self.base, FIXTURE)["run_id"], run["run_id"])
        with self.assertRaises(ValueError):
            office.start(self.base, {**FIXTURE, "objective": "Different"})

    def test_missing_input(self):
        run = office.start(self.base, {**FIXTURE, "objective": ""})
        self.assertEqual(run["state"], "NEEDS_CLARIFICATION")
        self.assertIn("objective", run["missing_fields"])
        self.assertTrue(run["notifications"])

    def test_dependency_and_pending_gate(self):
        run = office.start(self.base, FIXTURE)
        with self.assertRaises(ValueError):
            office.begin_task(run, "T3")
        with self.assertRaises(ValueError):
            office.resume(self.base, run["run_id"])

    def test_rework_review_and_persistence(self):
        run = office.start(self.base, FIXTURE, "repairable")
        run = self.approve(run, "SCOPE")
        run = office.resume(self.base, run["run_id"])
        self.assertEqual([r["verdict"] for r in run["reviews"]], ["NEEDS_FIX", "PASS"])
        self.assertEqual(run["state"], "AWAITING_OWNER_APPROVAL")
        self.assertEqual(len(run["artifacts"]), 2)
        self.assertTrue(run["handoffs"])
        run = self.approve(run, "HANDOFF")
        run = office.resume(self.base, run["run_id"])
        self.assertEqual(run["state"], "READY_FOR_OWNER_REVIEW")
        self.assertEqual(run["execution"], "NOT_EXECUTED")
        self.assertEqual(office.load(self.base, run["run_id"]), run)
        self.assertTrue((self.base / run["run_id"] / "deliverable-v2.md").is_file())

    def test_failed_review_stops_after_bounded_rework(self):
        run = self.approve(office.start(self.base, FIXTURE, "persistent"), "SCOPE")
        run = office.resume(self.base, run["run_id"])
        self.assertEqual(run["state"], "BLOCKED")
        self.assertEqual(len(run["reviews"]), office.MAX_REWORK + 1)
        self.assertNotIn("HANDOFF", run["gates"])
        self.assertTrue(run["notifications"])

    def test_denial_and_mismatched_decision(self):
        run = office.start(self.base, FIXTURE)
        with self.assertRaises(ValueError):
            office.decide(self.base, run["run_id"], "SCOPE", "other", "local pilot", "APPROVED", "Founder", "test")
        run = self.approve(run, "SCOPE", "DENIED")
        self.assertEqual(run["state"], "BLOCKED")
        with self.assertRaises(ValueError):
            office.resume(self.base, run["run_id"])

    def test_changed_artifact_requires_new_review(self):
        run = self.approve(office.start(self.base, FIXTURE), "SCOPE")
        run = office.resume(self.base, run["run_id"])
        run = self.approve(run, "HANDOFF")
        (self.base / run["run_id"] / run["artifacts"][-1]["path"]).write_text("Changed draft", encoding="utf-8")
        with self.assertRaises(ValueError):
            office.resume(self.base, run["run_id"])

    def test_cli_demo_and_restart(self):
        command = [sys.executable, str(HERE / "office_cli.py"), "--runs-dir", str(self.base)]
        result = subprocess.run(command + ["demo"], check=True, capture_output=True, text=True)
        run = json.loads(result.stdout)
        self.assertEqual(run["state"], "READY_FOR_OWNER_REVIEW")
        shown = subprocess.run(command + ["show", run["run_id"]], check=True, capture_output=True, text=True)
        self.assertEqual(json.loads(shown.stdout), run)


if __name__ == "__main__":
    unittest.main()
