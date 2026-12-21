"""Scripted rule snapshots and calendar epochs, plus a check of the compiler pin."""

from datetime import datetime
from pathlib import Path
import tomllib
import unittest

from language_status import History, Row, Rule, Support, commit_epoch, render, rules, support, title


class ParsingTest(unittest.TestCase):
    def test_rule_boundaries_and_labels(self):
        parsed = rules("""# Types

Status: TYPE-3 is reviewed.

## Rules

TYPE-4 to TYPE-5, the timing of a yield, are
proposed.

- **TYPE-1.** Ordinary values. Proposed: one exception.

  See TYPE-2.

Unrelated example.
- **TYPE-2.** Proposed: new rule.
- **TYPE-3.** Unsettled.
- **TYPE-4.** First.
- **TYPE-5.** Second.

## Proposed

- **TYPE-6.** Closed calls.
## Agreed
- **TYPE-7 — Older heading.** Contract.
""")
        self.assertEqual([r.label for r in parsed.values()],
                         ["Agreed", "Proposed", "Reviewed", "Proposed",
                          "Proposed", "Proposed", "Agreed"])
        self.assertEqual(parsed["TYPE-1"].text, "Ordinary values. Proposed: one exception.\n\n  See TYPE-2.")
        self.assertEqual(parsed["TYPE-1"].chapter, "Types")
        self.assertEqual(parsed["TYPE-1"].line, 10)
        self.assertEqual(title(parsed["TYPE-7"].text), "Older heading")
        self.assertEqual(title("Proposed: the `...` of [a | b](#terms). More."), r"the ... of a \| b")

    def test_sibling_headings_restore_enclosing_status(self):
        parsed = rules("""## Agreed
### Proposed
#### New operations
- **X-1.** First.
#### Reviewed
- **X-2.** Second.
#### More operations
- **X-3.** Third.
### Existing operations
- **X-4.** Fourth.
""")
        self.assertEqual([r.label for r in parsed.values()],
                         ["Proposed", "Reviewed", "Proposed", "Agreed"])

    def test_only_listed_stages_count(self):
        parsed = support("""## TYPE-1
lexer: done
parser: partial
analyser: done
lowering, optimiser: planned
hgraph: partial
- Left: parser: unscheduled

## TYPE-2
lowering and hgraph: done
runner: unscheduled
## TYPE-3
driver: done
## TYPE-4
lexer: done
analyser: unscheduled
hgraph: done
""")
        self.assertEqual(parsed, {
            "TYPE-1": Support("planned", "partial"),
            "TYPE-2": Support("done", "done"),
            "TYPE-3": Support(),
            "TYPE-4": Support("unscheduled", "done"),
        })

    def test_2026_12_3_runtime_count(self):
        root = Path(__file__).resolve().parents[1]
        with (root / "projects.toml").open("rb") as stream:
            projects = tomllib.load(stream)["project"]
        compiler = next(p for p in projects if p["name"] == "hgl-compiler")
        tables = root / compiler["path"] / "docs/rules"
        if compiler.get("ref") != "480102a3367ea6571e01cf2f44638ab769ae3036" or not tables.is_dir():
            self.skipTest("Requires the 2026.12.3 compiler checkout")
        done = {key for path in tables.glob("*.md")
                for key, entry in support(path.read_text(encoding="utf-8")).items()
                if entry.runtime == "done"}
        self.assertEqual(len(done), 96)


class EpochTest(unittest.TestCase):
    def test_transpiler_rename_preserves_completion(self):
        legacy = """## CTRL-2
transpiler: partial
## CTRL-3
analyser: done
transpiler: done
## CTRL-4
lowering, transpiler: done
## CTRL-5
lowering and transpiler: partial
"""
        entries = support(legacy)
        self.assertEqual(entries, {
            "CTRL-2": Support("unscheduled", "partial"),
            "CTRL-3": Support("done", "done"),
            "CTRL-4": Support("done", "done"),
            "CTRL-5": Support("partial", "partial"),
        })
        tables = History()
        tables.record("2026.11", {"control": entries})
        tables.record("2026.12", {"control": support(legacy.replace("transpiler", "hgraph"))})
        self.assertEqual(tables.first, {"CTRL-3": "2026.11", "CTRL-4": "2026.11"})
        self.assertEqual(tables.changed["CTRL-4"], "2026.11")

    def test_commit_month_and_stability_use_utc(self):
        for local, expected, stable in [
            ("2026-12-01T00:30:00+08:00", "2026.11", True),
            ("2026-11-30T23:30:00-08:00", "2026.12", False),
        ]:
            with self.subTest(local=local):
                timestamp = int(datetime.fromisoformat(local).timestamp())
                changed = commit_epoch(str(timestamp))
                self.assertEqual(changed, expected)
                row = Row("X-1", Rule("Agreed", "Text.", "Types", 1), "spec", "2026.09",
                          Support("done", "done"), "table", "2026.09", changed)
                self.assertEqual(row.stable("2027.01"), stable)

    def test_first_definition_and_changes_follow_rule_across_moves(self):
        spec = History()
        original = rules("- **X-1.** Text.")
        spec.record("2026.10", {"a": original}, mainline=False)
        spec.record("2026.11", {"a": original})
        spec.record("2026.12", {"a": {}, "b": rules("# New\n- **X-1.** Text.\n- **X-2.** Other.")})
        self.assertEqual(spec.first, {"X-1": "2026.10", "X-2": "2026.12"})
        self.assertEqual(spec.changed, {"X-1": "2026.11", "X-2": "2026.12"})
        spec.record("2027.01", {"b": rules("## Proposed\n- **X-1.** Text.")})
        self.assertEqual(spec.changed["X-1"], "2027.01")
        spec.record("2027.02", {"b": rules("## Proposed\n- **X-1.** Edited.")})
        self.assertEqual(spec.changed["X-1"], "2027.02")
        self.assertEqual(spec.first["X-1"], "2026.10")

    def test_first_completion_survives_regression_but_stability_restarts(self):
        tables = History()
        for epoch, runtime in [("2026.09", "partial"), ("2026.10", "done"),
                               ("2026.11", "planned"), ("2026.12", "done")]:
            tables.record(epoch, {"x": {"X-1": Support("done", runtime)}})
        self.assertEqual(tables.first["X-1"], "2026.10")
        self.assertEqual(tables.changed["X-1"], "2026.12")
        row = Row("X-1", Rule("Agreed", "Text.", "Types", 1), "spec", "2026.09",
                  tables.files["x"]["X-1"], "table", tables.first["X-1"], tables.changed["X-1"])
        self.assertFalse(row.stable("2027.01"))
        self.assertTrue(row.stable("2027.02"))
        row.rule = Rule("Proposed", "Text.", "Types", 1)
        self.assertFalse(row.stable("2027.02"))

    def test_summary_and_partial_links(self):
        rule = Rule("Agreed", "Text.", "Types", 1)
        page = render([
            Row("X-1", rule, "spec#L1", "2026.11", Support("done", "done"),
                "table#x-1", "2026.12", "2026.12"),
            Row("X-2", rule, "spec#L2", "2026.12", Support("partial", "partial"),
                "table#x-2", "—", "2026.12"),
        ], "2027.02")
        self.assertIn("| [Types](#status-x-1) | 2 | 1 | 1 | 1 |", page)
        self.assertIn("| 2026.11 | 1 | 1 | 1 | 1 |", page)
        self.assertIn("| 2026.12 | 1 | 0 | 0 | 0 |", page)
        self.assertIn("[X-1](spec#L1) Text | Agreed | 2026.11 | done | done | yes | 2026.12", page)
        self.assertEqual(page.count("[partial](table#x-2)"), 2)


if __name__ == "__main__":
    unittest.main()
