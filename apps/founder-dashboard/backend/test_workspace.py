import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import catalog
import records


class WorkspaceTests(unittest.TestCase):
    def test_legacy_records_are_read_without_rewriting(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            approval = "# Approvals\n\n## First brief\n\n- **Decision:** `APPROVED`\n- **Approver:** Founder\n"
            (folder / "APPROVALS.md").write_text(approval, encoding="utf-8")
            (folder / "BRIEF.md").write_text("# Brief\n\n## Proposed deliverables\n\n1. Draft page\n", encoding="utf-8")
            self.assertEqual(catalog.historical_approvals(folder)[0]["state"], "APPROVED")
            self.assertEqual(catalog.documented_work(folder)[0]["title"], "Draft page")
            self.assertEqual((folder / "APPROVALS.md").read_text(encoding="utf-8"), approval)

    def test_proposed_handoff_is_saved_to_temporary_project(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            projects = root / "projects"
            (projects / "demo").mkdir(parents=True)
            board = root / "PROJECTS.md"
            board.write_text("| demo | Demo | Division | PROPOSED | Founder | Review |\n", encoding="utf-8")
            with patch.object(records, "PROJECTS", projects), patch.object(records, "BOARD", board):
                result = records.append_item("demo", "HANDOFFS.md", "handoff", {
                    "Task": "Draft", "Role": "Analyst", "Inputs": "Brief", "Outputs": "Plan",
                    "Approval needed": "Founder review", "State": "PROPOSED", "Recorded": records.stamp()})
                self.assertEqual(result["handoffs"][0]["state"], "PROPOSED")
                self.assertEqual(result["handoffs"][0]["outputs"], "Plan")

    def test_office_catalog_has_documented_roles_and_routines(self):
        data = catalog.division_catalog()
        self.assertTrue(data["divisions"])
        self.assertTrue(any(d["roles"] for d in data["divisions"]))
        self.assertIn("ASSIGN_WORK", [r["name"] for r in data["routines"]])


if __name__ == "__main__":
    unittest.main()
