"""Regression tests for context-audit.

Run from the repo root:  python3 -m unittest discover -s tests -v

The supabase-app fixture is a fictional Lovable/Supabase project built to
reproduce real mistakes the first version made: calling migrations "data
dumps", suggesting the generated types file be blocked, and missing that
migrations are duplicated into paste-ready SQL bundles.
"""

import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SCRIPT = REPO / "skills" / "context-audit" / "context-audit.py"
FIXTURE = Path(__file__).resolve().parent / "fixtures" / "supabase-app"


def audit(path, *args):
    out = subprocess.run([sys.executable, str(SCRIPT), str(path), "--json", *args],
                         check=True, capture_output=True, text=True).stdout
    data = json.loads(out)
    data["by_path"] = {f["path"]: f for f in data["files"]}
    return data


def tips_about(data, needle):
    return [t for t in data["suggestions"] if needle in t]


class WorkedExample(unittest.TestCase):
    """The headline numbers in the README must not drift."""

    def test_before(self):
        t = audit(REPO / "example" / "before")["totals"]
        self.assertEqual((t["every_session"], t["reachable"], t["blocked"]), (3224, 29384, 0))

    def test_after(self):
        t = audit(REPO / "example" / "after")["totals"]
        self.assertEqual((t["every_session"], t["reachable"], t["blocked"]), (174, 3067, 26068))

    def test_before_flags_the_log_and_export(self):
        d = audit(REPO / "example" / "before")
        self.assertEqual(d["by_path"]["pos-sync.log"]["role"], "dump")
        self.assertEqual(d["by_path"]["pos-export-2026.csv"]["role"], "dump")


class SupabaseApp(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.d = audit(FIXTURE)

    def test_profile_detected(self):
        self.assertIn("profile: supabase-app", self.d["rules_applied"])

    def test_migrations_are_source_and_never_archived_or_denied(self):
        for path, f in self.d["by_path"].items():
            if path.startswith("supabase/migrations/"):
                self.assertEqual(f["role"], "source", path)
        for tip in self.d["suggestions"]:
            if "supabase/migrations/" in tip:
                self.assertNotIn("archive", tip.lower())
                self.assertNotIn("Read(./supabase", tip)

    def test_no_sql_file_is_called_a_data_dump(self):
        for tip in self.d["suggestions"]:
            if ".sql" in tip:
                self.assertNotIn("data dump", tip)

    def test_types_file_is_generated_reference_and_not_blocked(self):
        f = self.d["by_path"]["src/integrations/supabase/types.ts"]
        self.assertEqual(f["role"], "generated")
        tips = tips_about(self.d, "src/integrations/supabase/types.ts")
        self.assertTrue(tips)
        self.assertFalse(any("Read(./src" in t for t in tips))
        self.assertTrue(any("Don't block it" in t for t in tips))

    def test_bundles_are_duplicates_of_migrations(self):
        f = self.d["by_path"]["docs/sql/20261101-venues-customers-RUN-THIS.sql"]
        self.assertEqual(f["role"], "duplicate")
        self.assertIn("supabase/migrations/20261101090000_venues_customers.sql", f["canonical"])
        self.assertTrue(tips_about(self.d, "repeat"))

    def test_check_file_is_load_bearing(self):
        f = self.d["by_path"]["docs/sql/CHECK-database-is-current.sql"]
        self.assertIn("AGENTS.md", f["referenced_by"])

    def test_two_package_managers_flagged(self):
        tips = tips_about(self.d, "package managers")
        self.assertEqual(len(tips), 1)
        self.assertIn("bun.lockb", tips[0])
        self.assertIn("package-lock.json", tips[0])

    def test_lockfile_deny_suggested(self):
        self.assertTrue(tips_about(self.d, "Read(./package-lock.json)"))


class ProjectFileWins(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        self.proj = self.tmp / "app"
        shutil.copytree(FIXTURE, self.proj)

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def test_project_roles_override_profiles(self):
        (self.proj / ".context-diet.json").write_text(json.dumps({
            "files": {"cold": ["docs/sql/*-RUN-THIS.sql"]},
        }))
        d = audit(self.proj)
        self.assertEqual(d["rules_applied"][0], ".context-diet.json")
        f = d["by_path"]["docs/sql/20261101-venues-customers-RUN-THIS.sql"]
        self.assertEqual((f["role"], f["decided_by"]), ("cold", ".context-diet.json"))

    def test_canonical_mapping(self):
        (self.proj / ".context-diet.json").write_text(json.dumps({
            "canonical": {"docs/sql/*-RUN-THIS.sql": "supabase/migrations/"},
        }))
        f = audit(self.proj)["by_path"]["docs/sql/20261108-bookings-reminders-RUN-THIS.sql"]
        self.assertEqual(f["canonical"], ["supabase/migrations/"])

    def test_blocking_a_generated_reference_is_called_out(self):
        (self.proj / ".claude").mkdir()
        (self.proj / ".claude" / "settings.json").write_text(json.dumps(
            {"permissions": {"deny": ["Read(./src/integrations/supabase/types.ts)"]}}))
        d = audit(self.proj)
        self.assertTrue(d["by_path"]["src/integrations/supabase/types.ts"]["denied"])
        self.assertTrue(tips_about(d, "blocked by a deny rule"))


class UnknownMeansAsk(unittest.TestCase):
    def test_big_sql_with_no_profile_is_unknown_not_archived(self):
        tmp = Path(tempfile.mkdtemp())
        try:
            (tmp / "schema.sql").write_text("select 1;\n" * 3000)
            d = audit(tmp)
            self.assertEqual(d["by_path"]["schema.sql"]["role"], "unknown")
            tip = tips_about(d, "schema.sql")[0]
            self.assertIn("can't tell", tip)
            self.assertIn("Don't archive it on a guess", tip)
        finally:
            shutil.rmtree(tmp)


if __name__ == "__main__":
    unittest.main()
