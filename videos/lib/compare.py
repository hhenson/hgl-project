"""Join the samples of several voices: compare.py DIR FFMPEG voice1 voice2 ... -> DIR/build/{timeline.json,narration.wav}, captions, table.tsv"""
import json, pathlib, subprocess, sys
root = pathlib.Path(sys.argv[1]); ff = sys.argv[2]; V = json.loads((pathlib.Path(__file__).parent / "voices.json").read_text())
CARD, TAIL, t, scenes, parts, rows = 2.2, 0.9, 0.0, [], [], []
for i, v in enumerate(sys.argv[3:]):
    d = root / "build" / v; tl = json.loads((d / "timeline.json").read_text()); end = t + CARD + tl["duration"] + TAIL
    scenes.append({"id": "ABCDEFGH"[i], "name": V[v]["name"], "kind": V[v]["kind"], "start": t, "end": end, "cues": {}, "subs": [[a + t + CARD, b + t + CARD, c] for a, b, c in tl["subs"]]})
    parts.append((d / "narration.wav", end - t)); rows.append(("ABCDEFGH"[i], V[v]["name"], tl["stats"])); t = end
args = [ff, "-y", "-v", "error"]
for f, _ in parts: args += ["-i", str(f)]
chain = "".join(f"[{i}:a]aresample=48000,adelay={int(CARD*1000)},apad,atrim=0:{d:.4f}[a{i}];" for i, (_, d) in enumerate(parts))
subprocess.run(args + ["-filter_complex", chain + "".join(f"[a{i}]" for i in range(len(parts))) + f"concat=n={len(parts)}:v=0:a=1", "-ac", "1", str(root / "build" / "narration.wav")], check=True)
(root / "build" / "timeline.json").write_text(json.dumps({"duration": round(t, 3), "scenes": scenes}))
for r in rows: print(r[0], r[1], json.dumps(r[2]))
