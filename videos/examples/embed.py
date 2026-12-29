"""Puts the files of episode-N/hgl into episode-N/scenes.js, so that the pictures show them as they are."""
import json, pathlib, re, sys
ep = pathlib.Path(sys.argv[1]); s = (ep / "scenes.js").read_text()
files = {f.name: f.read_text().rstrip("\n").split("\n") for f in sorted((ep / "hgl").iterdir())}
s, n = re.subn(r"(?m)^const FILES = .*$", lambda m: "const FILES = " + json.dumps(files, ensure_ascii=False) + ";", s)
assert n == 1; (ep / "scenes.js").write_text(s)
