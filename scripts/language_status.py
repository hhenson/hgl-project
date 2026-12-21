#!/usr/bin/env python3
"""Generate docs/reference/language-status.md from the checked-out member histories."""

from collections import defaultdict
from dataclasses import dataclass, field
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
import re
import subprocess
import textwrap
import tomllib


ID = r"[A-Z]+-[0-9]+"
# Older chapter revisions also put a short title inside the bold span.
HEAD = re.compile(rf"^- \*\*({ID})(?:\. | — |\.\*\* )")
LABEL = re.compile(r"^(Agreed|Proposed|Reviewed):\s*")
HEADING = re.compile(r"^(#{2,6})\s+(?:(Proposed|Agreed|Reviewed)\b)?")
# Some mixed chapters label an ID or range in prose before the list.
DECLARATION = re.compile(
    r"(?:^|[.:] )([A-Z]+)-(\d+)(?: (?:to|through) \1-(\d+))?"
    r"(?:, [^.,\n]+,)? (?:is|are) (proposed|reviewed)\b", re.M
)
STATES = ("unscheduled", "planned", "partial", "done")
COMPILER = {"lexer", "parser", "analyser", "lowering"}
RUNTIME = {"hgraph", "transpiler"}
STAGE = re.compile(r"^([a-z, ]+): (done|partial|planned|unscheduled)\s*$")


@dataclass(frozen=True)
class Rule:
    label: str
    text: str
    chapter: str = field(compare=False)
    line: int = field(compare=False)


@dataclass(frozen=True)
class Support:
    compiler: str = "unscheduled"
    runtime: str = "unscheduled"

    @property
    def done(self):
        return self.compiler == self.runtime == "done"


def rules(markdown):
    """Read rule list items, including indented paragraphs but not adjacent examples."""
    lines = markdown.splitlines()
    chapter = next((line[2:] for line in lines if line.startswith("# ")), "")
    paragraphs = "\n".join(p.replace("\n", " ") for p in markdown.split("\n\n"))
    declarations = defaultdict(list)
    for match in DECLARATION.finditer(paragraphs):
        family, first, last, label = match.groups()
        declarations[family].append((int(first), int(last or first), label.title()))
    default = "Proposed" if re.search(r"^Status: proposed\b", markdown, re.M) else "Agreed"
    result = {}
    sections = [(0, default)]
    for i, line in enumerate(lines):
        if heading := HEADING.match(line):
            level = len(heading[1])
            while sections[-1][0] >= level:
                sections.pop()
            if heading[2]:
                sections.append((level, heading[2]))
        head = HEAD.match(line)
        if not head:
            continue
        key = head[1]
        end = i + 1
        while end < len(lines) and (not lines[end] or lines[end][0].isspace()):
            end += 1
        body = "\n".join([line[head.end():], *lines[i + 1:end]]).rstrip()
        if not head[0].endswith(".** "):
            body = body.replace(".**", ".", 1)
        label = sections[-1][1]
        family, number = key.split("-")
        for first, last, status in declarations[family]:
            if first <= int(number) <= last:
                label = status
        if explicit := LABEL.match(body):
            label = explicit[1]
        result[key] = Rule(label, body, chapter, i + 1)
    return result


def support(markdown):
    result = {}
    for section in re.split(r"^## ", markdown, flags=re.M)[1:]:
        key, _, body = section.partition("\n")
        if not re.fullmatch(ID, key):
            continue
        stages = defaultdict(list)
        for line in body.splitlines():
            match = STAGE.fullmatch(line)
            if match:
                for stage in re.split(r",\s*|\s+and\s+", match[1]):
                    stages[stage].append(match[2])

        def least(names):
            return min((s for name in names for s in stages[name]),
                       key=STATES.index, default="unscheduled")

        result[key] = Support(least(COMPILER), least(RUNTIME))
    return result


@dataclass
class History:
    files: dict = field(default_factory=dict)
    first: dict = field(default_factory=dict)
    changed: dict = field(default_factory=dict)

    def record(self, epoch, updates, mainline=True):
        """Count first appearances on any ancestor, changes on the published line."""
        before = {key: entry for path in updates for key, entry in self.files.get(path, {}).items()}
        for path, entries in updates.items():
            for key, entry in entries.items():
                if isinstance(entry, Rule) or entry.done:
                    self.first[key] = min(epoch, self.first.get(key, epoch))
                if mainline and before.get(key) != entry:
                    self.changed[key] = epoch
            if mainline:
                self.files[path] = entries


def git(repo, *args):
    return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()


def commit_epoch(timestamp):
    return datetime.fromtimestamp(int(timestamp), timezone.utc).strftime("%Y.%m")


def history(repo, revision, directory, parse):
    """Read changed blobs in batches, without switching branches or walking submodules."""
    mainline = set(git(repo, "rev-list", "--first-parent", revision).splitlines())
    log = git(repo, "log", "--reverse", "--topo-order", "--full-history",
              "--diff-merges=first-parent", "--raw", "--no-renames", "--no-abbrev",
              "--format=%H %ct", revision, "--", f":(glob){directory}/*.md")
    result = History()
    with subprocess.Popen(["git", "cat-file", "--batch"], cwd=repo,
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE) as batch:
        @lru_cache(maxsize=128)
        def read(oid):
            batch.stdin.write(f"{oid}\n".encode())
            batch.stdin.flush()
            _, kind, size = batch.stdout.readline().split()
            if kind != b"blob":
                raise ValueError(f"Expected Markdown blob in {repo.name}")
            data = batch.stdout.read(int(size))
            batch.stdout.read(1)  # separator
            return parse(data.decode())

        updates = {}
        for line in log.splitlines():
            if line.startswith(":"):
                raw, path = line.split("\t", 1)
                _, _, _, oid, action = raw.split()
                updates[path] = {} if action == "D" else read(oid)
            elif line:
                if updates:
                    result.record(epoch, updates, commit in mainline)
                    updates = {}
                commit, timestamp = line.split()
                epoch = commit_epoch(timestamp)
        if updates:
            result.record(epoch, updates, commit in mainline)
    if batch.returncode or not any(result.files.values()):
        raise RuntimeError(f"Cannot read {repo.name}/{directory} history")
    return result


def member(root, project, directory, parse):
    repo = root / project["path"]
    if not (repo / ".git").exists():
        raise RuntimeError(f"Missing {project['name']}. Run scripts/checkout")
    if git(repo, "rev-parse", "--is-shallow-repository") == "true":
        raise RuntimeError(f"{project['name']} is shallow. "
                           f"Run git fetch --unshallow origin in {project['path']}.")
    revision = git(repo, "rev-parse", "HEAD")
    ref = project.get("ref", "main")
    if git(repo, "rev-parse", f"{ref}^{{commit}}") != revision:
        raise RuntimeError(f"{project['name']} is not at {ref}. Run scripts/checkout")
    url = project["url"].removesuffix(".git")
    return f"{url}/blob/{revision}", history(repo, revision, directory, parse)


def month(epoch):
    year, number = map(int, epoch.split("."))
    return year * 12 + number


def title(text):
    """Take a short opening sentence when a rule has no separate title."""
    text = LABEL.sub("", text)
    text = re.sub(r"\[([^]]+)\]\([^)]+\)", r"\1", " ".join(text.split()))
    text = re.split(r"(?<!\.)\.(?: |$)", text, maxsplit=1)[0].replace("`", "")
    text = textwrap.shorten(text, width=76, placeholder="…")
    return re.sub(r"([\\|*_[\]<>])", r"\\\1", text)


@dataclass
class Row:
    key: str
    rule: Rule
    source: str
    specified: str
    status: Support
    table: str
    complete: str
    changed: str

    def stable(self, now):
        return (self.rule.label == "Agreed" and self.status.done
                and month(now) - month(self.changed) >= 2)

    def render(self, now):
        def cell(state):
            return f"[partial]({self.table})" if state == "partial" else state

        label = "Proposed¹" if self.rule.label == "Reviewed" else self.rule.label
        return (f"| [{self.key}]({self.source}) {title(self.rule.text)} | {label} | "
                f"{self.specified} | {cell(self.status.compiler)} | {cell(self.status.runtime)} | "
                f"{'yes' if self.stable(now) else 'no'} | {self.complete} |")


def rows(root):
    with (root / "projects.toml").open("rb") as stream:
        projects = {p["name"]: p for p in tomllib.load(stream)["project"]}
    compiler, tables = member(root, projects["hgl-compiler"], "docs/rules", support)
    entries = {key: (entry, f"{compiler}/{path}#{key.lower()}")
               for path, table in tables.files.items() for key, entry in table.items()}
    for name, directory in (("hgl_spec", "spec/language"), ("hgl_core", "spec")):
        base, spec = member(root, projects[name], directory, rules)
        for path, chapter in sorted(spec.files.items()):
            for key, rule in chapter.items():
                status, table = entries.get(key, (Support(), ""))
                yield Row(key, rule, f"{base}/{path}?plain=1#L{rule.line}", spec.first[key],
                          status, table, tables.first.get(key, "—"),
                          max(spec.changed[key], tables.changed.get(key, "")))


def render(items, now):
    chapters = defaultdict(list)
    epochs = defaultdict(list)
    for row in items:
        chapters[row.rule.chapter].append(row)
        epochs[row.specified].append(row)

    def counts(name, group):
        compiler = sum(row.status.compiler == "done" for row in group)
        runtime = sum(row.status.runtime == "done" for row in group)
        stable = sum(row.stable(now) for row in group)
        return f"| {name} | {len(group)} | {compiler} | {runtime} | {stable} |"

    out = [
        "# Language status", "",
        f"Status as of {now}. Counts include proposals. "
        "Epochs group rules by the month first specified.", "",
        "| Epoch specified | Specified | Compiler done | Runtime done | Stable |",
        "| --- | ---: | ---: | ---: | ---: |",
        *(counts(epoch, epochs[epoch]) for epoch in sorted(epochs)),
        counts("**Total**", items), "",
        "| Chapter | Specified | Compiler done | Runtime done | Stable |",
        "| --- | ---: | ---: | ---: | ---: |",
    ]
    for chapter, group in chapters.items():
        out.append(counts(f"[{chapter}](#status-{group[0].key.lower()})", group))
    out.extend([
        "", "Compiler shows the least complete listed stage among lexer, parser, analyser "
        "and lowering. Runtime shows hgraph, called `transpiler` in older tables. "
        "Missing entries read unscheduled. "
        "Follow a partial cell for remaining work.", "",
        "Epoch complete marks the first month both columns read done. Stable requires "
        "an agreed rule with both done and no change to its text, label or support "
        "throughout the previous calendar month and since. These counts describe "
        "the checked-out revisions and make no conformance claim.",
    ])
    if any(row.rule.label == "Reviewed" for row in items):
        out.extend(["", "¹ The chapter labels this rule reviewed. It counts as proposed until agreed."])
    for chapter, group in chapters.items():
        out.extend([
            "", f"(status-{group[0].key.lower()})=", f"## {chapter}", "",
            "| Rule | Specified | Epoch specified | Compiler | Runtime (hgraph) | Stable | Epoch complete |",
            "| --- | --- | --- | --- | --- | --- | --- |",
            *(row.render(now) for row in group),
        ])
    return "\n".join(out) + "\n"


def generate(site):
    page = render(list(rows(site.parent)), datetime.now(timezone.utc).strftime("%Y.%m"))
    target = site / "reference" / "language-status.md"
    target.parent.mkdir(exist_ok=True)
    target.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    generate(Path(__file__).resolve().parents[1] / "docs")
