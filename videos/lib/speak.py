"""script.md -> narration.wav, captions, timeline.json, pace.tsv.

usage: speak.py EPISODE_DIR VOICE --out DIR [--srt FILE] [--scenes a,b]

The voices are in voices.json. Every voice is brought to the same speaking speed (TARGET), and a
line that is clearly faster than the rest is spoken again, slower.
"""
import argparse, hashlib, json, pathlib, re, statistics, sys, urllib.request, wave
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("ep", type=pathlib.Path); ap.add_argument("voice"); ap.add_argument("--out", type=pathlib.Path, required=True)
ap.add_argument("--srt", type=pathlib.Path); ap.add_argument("--scenes", default="")
ap.add_argument("--target", type=float, default=4.95)      # syllables a second while speaking (episode 1, first version)
args = ap.parse_args()
ROOT = pathlib.Path(__file__).resolve().parent.parent
V = json.loads((ROOT / "lib" / "voices.json").read_text())[args.voice]
THREADS = 6
SENTENCE, LINE, LEAD = 0.30, 0.32, 0.35      # silence after a sentence, after a line, at the start of a scene
FAST = 1.08                                  # a line this much above the middle speed is slowed
NAME = .16                                   # silence on each side of a **name**, in seconds
LOUD = -16.0                                 # LUFS
CUE = re.compile(r"\[(\w+)\]\s*")
shown = lambda s: re.sub(r"\{([^|}]*)\|([^}]*)\}", r"\1", s)
spoken = lambda s: re.sub(r"\{([^|}]*)\|([^}]*)\}", r"\2", s)
sentences = lambda s: re.split(r"(?<=[.?!])\s+", s.strip())

def syllables(s):
    n = 0
    for w in re.findall(r"[a-z']+", s.lower()):
        if len(w) == 1: n += 1; continue
        w = re.sub(r"(?<=[^aeiouy])e(d|s)?$", lambda m: "e" if w[-3:-1] in ("te", "de") and m[1] == "d" else "", w) if not w.endswith("le") else w
        n += max(1, len(re.findall(r"[aeiouy]+", w)))
    return n

# --- engines: raw(text, speed) -> samples, [(first letter, last letter, start, end)] or None ------------
if V["engine"] == "kokoro":
    import torch; torch.set_num_threads(THREADS)
    from kokoro import KPipeline
    pipe, RATE = KPipeline(lang_code=V["lang"], repo_id="hexgrad/Kokoro-82M"), 24000
    def raw(text, speed):
        audio, words, pos, off = [], [], 0, 0.0
        # *word* in a script is said with full stress: a keyword such as `when` is weak without it.
        # **name** is the name of a function or a setting: full stress, and a little space on both sides (see speak).
        say = re.sub(r"\*\*(\w+)\*\*", r"[\1](2)", text); say = re.sub(r"\*\*([\w ]+)\*\*", r"\1", say)
        for r in pipe(re.sub(r"\*(\w+)\*", r"[\1](2)", say), voice=V["model"], speed=speed, split_pattern=None):
            for k in r.tokens:
                i = text.find(k.text, pos)
                if i < 0: continue
                pos = i + len(k.text)
                if k.start_ts is not None and re.search(r"\w", k.text): words.append((i, pos, off + k.start_ts, off + k.end_ts))
            audio.append(r.audio.numpy()); off += len(audio[-1]) / RATE
        return np.concatenate(audio), words
else:
    import onnxruntime as ort
    session = ort.InferenceSession          # onnxruntime would otherwise take every core of the machine
    def limited(*a, **k):
        o = ort.SessionOptions(); o.intra_op_num_threads = THREADS; o.inter_op_num_threads = 1; k["sess_options"] = o
        return session(*a, **k)
    ort.InferenceSession = limited
    from piper import PiperVoice, SynthesisConfig
    f = ROOT / "voices" / (V["model"] + ".onnx")
    for x in (f, f.with_name(f.name + ".json")):
        if not x.exists(): urllib.request.urlretrieve(f"https://huggingface.co/rhasspy/piper-voices/resolve/main/{V['path']}/{x.name}", x)
    pv = PiperVoice.load(str(f)); RATE = pv.config.sample_rate
    def raw(text, speed):
        return np.concatenate([c.audio_int16_array for c in pv.synthesize(text, SynthesisConfig(length_scale=1 / speed))]).astype(np.float32) / 32768, None

def cached(text, speed):
    f = ROOT / ".cache" / "speech" / (hashlib.sha256(f"{args.voice}|{V['model']}|{speed:.3f}|{text}".encode()).hexdigest()[:20] + ".npz")
    if not f.exists():
        f.parent.mkdir(parents=True, exist_ok=True); a, w = raw(text, speed)
        np.savez(f, a=a.astype(np.float32), w=np.array(w if w is not None else [], dtype=np.float64).reshape(-1, 4), t=w is not None)
    z = np.load(f); return z["a"], (z["w"] if bool(z["t"]) else None)

def quiet_runs(a, least):
    """Silences of at least `least` seconds, as (start, end) in seconds."""
    n = int(.01 * RATE); m = len(a) // n
    if not m: return []
    e = np.sqrt((a[:m * n].reshape(m, n) ** 2).mean(1)); q = e < 0.035 * np.percentile(e, 95); out, s = [], None
    for i, v in enumerate(list(q) + [False]):
        if v and s is None: s = i
        if not v and s is not None:
            if (i - s) * .01 >= least: out.append((s * .01, i * .01))
            s = None
    return out

def trim(a):
    r, end = quiet_runs(a, .02), len(a) / RATE
    x = r[0][1] - .03 if r and r[0][0] == 0 else 0
    y = r[-1][0] + .06 if r and r[-1][1] > end - .02 else end
    x = max(0, x); return a[int(x * RATE):int(y * RATE)], x

def spaced(p, b, words):
    """Puts NAME seconds of silence before and after each **name** inside a sentence."""
    for m in reversed(list(re.finditer(r"\*\*([\w ]+)\*\*", p))):
        inside = [x for x in words if m.start() <= x[0] < m.end()]
        if not inside: continue
        for at, edge in ((inside[-1][3], words[-1] is inside[-1]), (inside[0][2], words[0] is inside[0])):
            if edge: continue
            # the quietest 10 ms near the boundary, faded on both sides
            lo, hi = max(0, int((at - .05) * RATE)), min(len(b), int((at + .05) * RATE)); n = int(.01 * RATE)
            i = min(range(lo, max(lo + 1, hi - n), n // 2), key=lambda j: float((b[j:j + n] ** 2).sum())) + n // 2
            have = sum(y - x for x, y in quiet_runs(b, .03) if x - .03 <= i / RATE <= y + .03); need = NAME - have
            if need <= .02: continue
            f = min(int(.008 * RATE), i, len(b) - i); l, r = b[:i].copy(), b[i:].copy()
            if f > 0: l[-f:] *= np.linspace(1, 0, f); r[:f] *= np.linspace(0, 1, f)
            b = np.concatenate([l, np.zeros(int(need * RATE), b.dtype), r])
            for x in words:
                if x[2] >= i / RATE - .02: x[2] += need
                if x[3] > i / RATE + .02: x[3] += need
    return b

def speak(text, speed):
    """One line -> [(sentence, samples, words or None)], each trimmed."""
    parts = sentences(text)
    if V["engine"] == "piper":
        out = []
        for p in parts: a, _ = trim(cached(p, speed)[0]); out.append((p, a, None))
        return out
    a, w = cached(text, speed); out, pos, t0 = [], 0, 0.0
    for i, p in enumerate(parts):
        s = text.index(p, pos); e = pos = s + len(p); mine = [x for x in w if s <= x[0] < e]
        if i + 1 < len(parts):
            nxt = next(x for x in w if x[0] >= e); lo, hi = mine[-1][3] - .12, nxt[2] + .12
            seg = a[int(lo * RATE):int(hi * RATE)]; q = quiet_runs(seg, .03)
            t1 = lo + (sum(max(q, key=lambda r: r[1] - r[0])) / 2 if q else (hi - lo) / 2)
        else: t1 = len(a) / RATE
        b, cut = trim(a[int(t0 * RATE):int(t1 * RATE)])
        words = [[int(x[0]) - s, int(x[1]) - s, x[2] - t0 - cut, x[3] - t0 - cut] for x in mine]
        # a silence inside a phrase (no comma or colon before it) is shortened
        for q0, q1 in reversed(quiet_runs(b, .16)):
            before = [x for x in words if x[2] < (q0 + q1) / 2]
            after = p[before[-1][1]:before[-1][1] + 1] if before else ""
            keep = .34 if after in tuple(",:;") and after else .07
            if q1 - q0 > keep + .02 and q0 > .05:
                m = (q0 + q1) / 2; d = q1 - q0 - keep; b = np.concatenate([b[:int((m - d / 2) * RATE)], b[int((m + d / 2) * RATE):]])
                for x in words:
                    if x[2] > m - d / 2: x[2] = max(m - d / 2, x[2] - d); x[3] -= d
        b = spaced(p, b, words)
        out.append((p, b, words)); t0 = t1
    return out

def rate(parts):
    n = sum(syllables(p) for p, _, _ in parts)
    return n / sum(len(a) / RATE - sum(y - x for x, y in quiet_runs(a, .12)) for _, a, _ in parts)

# --- read the script -----------------------------------------------------------------------------------
want = [x for x in args.scenes.split(",") if x]; items, speed, on = [], 1.0, False
for line in map(str.strip, (args.ep / "script.md").read_text().splitlines()):
    if m := re.match(r"## (\w+): (.*)", line): on = not want or m[1] in want; speed = 1.0; on and items.append(("scene", m[1], m[2]))
    elif not on: continue
    elif m := re.match(r"\(pause ([\d.]+)\)$", line): items.append(("pause", float(m[1])))
    elif m := re.match(r"\(speed ([\d.]+)\)$", line): speed = float(m[1])
    elif line.startswith(">"):
        pieces = CUE.split(line[1:].strip()); cues, n = {}, len(spoken(pieces[0]))
        for i in range(1, len(pieces), 2): cues[pieces[i]] = n; n += len(spoken(pieces[i + 1]))
        body = "".join(pieces[0::2]); items.append(("line", spoken(body), shown(body), cues, speed))
lines = [x for x in items if x[0] == "line"]

# --- one speed for all lines ----------------------------------------------------------------------------
natural = statistics.median(rate(speak(x[1], 1.0)) for x in lines[:12]); base = args.target / natural
sp = [base * x[4] for x in lines]; got = [rate(speak(x[1], s)) for x, s in zip(lines, sp)]; first = list(got)
for _ in range(3):
    mid = statistics.median(got)
    for i, x in enumerate(lines):
        if got[i] > FAST * mid * x[4]: sp[i] *= 1.03 * mid * x[4] / got[i]; got[i] = rate(speak(x[1], sp[i]))
mid = statistics.median(got)

# --- put it together --------------------------------------------------------------------------------------
scenes, subs, audio, t, k, rows, inner = [], [], [], 0.0, 0, [], []
def silence(s):
    global t
    n = int(round(s * RATE)); audio.append(np.zeros(n, np.float32)); t += n / RATE
for x in items:
    if x[0] == "pause": silence(x[1]); continue
    if x[0] == "scene":
        if scenes: scenes[-1]["end"] = t
        scenes.append({"id": x[1], "title": x[2], "start": t, "cues": {}}); silence(LEAD); continue
    _, text, disp, cues, _ = x; parts = speak(text, sp[k]); shows = sentences(disp); pos, start = 0, t
    assert len(shows) == len(parts), text
    for j, (p, a, words) in enumerate(parts):
        s = text.index(p, pos); pos = s + len(p); dur = len(a) / RATE
        for name, at in cues.items():
            if s <= at < pos:
                off = next((w[2] for w in words if w[0] >= at - s), 0) if words else dur * (at - s) / len(p)
                scenes[-1]["cues"][name] = round(t + max(0, off), 3)
        inner += [y - z for z, y in quiet_runs(a, .12)]
        # captions: at most two lines of about 42 letters
        chunks, c = [], shows[j]
        while len(c) > 84:
            cut = c.rfind(", ", 30, 84) + 1 or c.rfind(" ", 0, 84); chunks.append(c[:cut].strip()); c = c[cut:].strip()
        chunks.append(c); total = sum(map(len, chunks)); u = t
        for c in chunks: d = dur * len(c) / total; subs.append([round(u, 3), round(u + d, 3), c]); u += d
        audio.append(a); t += dur; silence(SENTENCE if j + 1 < len(parts) else LINE)
    rows.append((scenes[-1]["id"], got[k] / mid, first[k] / mid, len(text.split()) / (t - LINE - start) * 60, text)); k += 1
scenes[-1]["end"] = t

import pyloudnorm
pcm = np.concatenate(audio); pcm = pcm * 10 ** ((LOUD - pyloudnorm.Meter(RATE).integrated_loudness(pcm.astype(np.float64))) / 20)
over = np.abs(pcm) > .6; pcm[over] = np.sign(pcm[over]) * (.6 + .12 * np.tanh((np.abs(pcm[over]) - .6) / .12))   # soft limit at -2.8 dB; the mp4 sound overshoots a little
args.out.mkdir(parents=True, exist_ok=True)
with wave.open(str(args.out / "narration.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes((pcm * 32767).astype(np.int16).tobytes())
def stamp(s): ms = int(round(s * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def wrap(c):
    if len(c) <= 42: return c
    m = min((i for i, ch in enumerate(c) if ch == " "), key=lambda i: abs(i - len(c) / 2)); return c[:m] + "\n" + c[m + 1:]
if args.srt: args.srt.write_text("\n".join(f"{i}\n{stamp(a)} --> {stamp(b)}\n{wrap(c)}\n" for i, (a, b, c) in enumerate(subs, 1)))
words = sum(len(x[1].split()) for x in lines)
stats = {"voice": args.voice, "words": words, "seconds": round(t, 1), "wpm": round(words / t * 60), "natural_syllables_s": round(natural, 2),
         "syllables_s": round(mid, 2), "speed_setting": round(base, 3), "inner_pauses": len(inner), "inner_median": round(statistics.median(inner), 2) if inner else 0, "inner_max": round(max(inner), 2) if inner else 0,
         "limited_samples": int(over.sum()), "spread": round(statistics.pstdev(g / mid for g in got), 3)}
(args.out / "timeline.json").write_text(json.dumps({"duration": round(t, 3), "scenes": scenes, "subs": subs, "stats": stats}, indent=1))
(args.out / "pace.tsv").write_text("scene\tspeed/middle\tbefore slowing\twords/min\tline\n" + "".join(f"{a}\t{b:.2f}\t{c:.2f}\t{d:.0f}\t{e}\n" for a, b, c, d, e in rows))
print(json.dumps(stats))
if not want:
    for s in scenes: print(f"  {s['start']:6.1f}  {s['id']:10s} {s['title']}")
print(f"lines slowed because they ran more than {FAST-1:.0%} above the middle speed:")
for r in rows:
    if r[2] - r[1] > .015: print(f"  {r[0]:10s} {r[2]:.2f} -> {r[1]:.2f}  {r[4][:90]}")
left = [r for r in rows if r[1] > FAST]; print("still fast:", [(round(r[1], 2), r[4][:60]) for r in left] or "none")
