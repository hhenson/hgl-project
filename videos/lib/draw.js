// Shared drawing pieces. Everything is drawn from a time value; nothing keeps state between frames.
// Coordinates are always 1920 x 1080; the canvas may be smaller. Keep y > 950 free for captions.
const COL = { bg: '#10161f', panel: '#18212d', raised: '#202c3b', line: '#33445a', ink: '#eef2f6', muted: '#9fb0c1',
  input: '#5cc8b8', calc: '#7fb0f5', tick: '#f5b84b', bad: '#f27d76', good: '#8ad49a' };
const SANS = '"Noto Sans", "DejaVu Sans", sans-serif', MONO = '"Noto Sans Mono", "DejaVu Sans Mono", monospace';
let ctx;

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
// 0 -> 1, starting when `since` (seconds after a cue) reaches `delay`
const rise = (since, delay = 0, dur = 0.5) => { const p = clamp((since - delay) / dur); return p * p * (3 - 2 * p); };
const flash = (age, dur = 1.1) => age < 0 ? 0 : 1 - rise(age, 0.15, dur);
const mix = (a, b, p) => a + (b - a) * p;
const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
// track(t, [[t0, v0], [t1, v1]...]): the value that holds at t, and how long it has held
function track(t, list) { let r = { v: list[0][1], age: 99 }; for (const [a, v] of list) if (t >= a) r = { v, age: a < 0 ? 99 : t - a }; return r; }

function withAlpha(a, f) { if (a <= 0.003) return; ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); }

function text(s, x, y, o = {}) {
  const { size = 40, weight = 400, color = COL.ink, align = 'left', mono = false, alpha = 1, max } = o;
  withAlpha(alpha, () => {
    ctx.font = `${weight} ${size}px ${mono ? MONO : SANS}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
    if (max && ctx.measureText(s).width > max) window.WARN.add(`too wide: "${s}"`);
    ctx.fillText(s, x, y);
  });
}
function box(x, y, w, h, o = {}) {
  const { r = 16, fill = COL.panel, stroke = COL.line, width = 2.5, dash = null, glow = 0, glowColor = COL.tick, alpha = 1 } = o;
  withAlpha(alpha, () => {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
    if (glow > 0.01) { ctx.save(); ctx.shadowColor = glowColor; ctx.shadowBlur = 45 * glow; ctx.fillStyle = fill || COL.panel; ctx.fill(); ctx.restore(); }
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.setLineDash(dash || []); ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(); }
    if (glow > 0.01) withAlpha(glow, () => { ctx.setLineDash([]); ctx.lineWidth = 5; ctx.strokeStyle = glowColor; ctx.stroke(); });
  });
}
const heading = (s, a = 1) => text(s, 120, 105, { size: 46, weight: 600, color: COL.muted, alpha: a });

// ---- graph -------------------------------------------------------------------------------------
// node: { x, y (centre), label, kind: 'input' | 'calc' }
const NW = 280, NH = 140;
function node(n, o = {}) {
  const { value = '', glow = 0, alpha = 1, dim = 0, valueColor = COL.ink, note = '', noteColor = COL.muted, waiting = 0 } = o;
  withAlpha(alpha * (1 - 0.6 * dim), () => {
    const c = n.kind === 'input' ? COL.input : COL.calc, x = n.x - NW / 2, y = n.y - NH / 2;
    box(x, y, NW, NH, { fill: COL.raised, stroke: c, width: 3.5, r: n.kind === 'input' ? NH / 2 : 18, glow });
    if (waiting > 0) box(x - 9, y - 9, NW + 18, NH + 18, { fill: null, stroke: COL.tick, dash: [12, 10], width: 3, r: 24, alpha: waiting });
    text(n.label, n.x, value === '' ? n.y : n.y - 34, { size: value === '' ? 40 : 30, weight: 500, color: c, align: 'center' });
    if (value !== '') text(value, n.x, n.y + 22, { size: 48, weight: 600, align: 'center', color: valueColor });
    if (note) text(note, n.x, n.y + NH / 2 + 34, { size: 32, weight: 500, align: 'center', color: noteColor });
  });
}
function edgePts(a, b, o = {}) {
  const x0 = a.x + NW / 2, y0 = a.y + (o.fromDy || 0), x1 = b.x - NW / 2 - 6, y1 = b.y + (o.toDy || 0), k = (x1 - x0) * 0.5;
  return [[x0, y0], [x0 + k, y0], [x1 - k, y1], [x1, y1]];
}
const bez = (p, u) => [0, 1].map(i => (1 - u) ** 3 * p[0][i] + 3 * (1 - u) ** 2 * u * p[1][i] + 3 * (1 - u) * u * u * p[2][i] + u ** 3 * p[3][i]);
// drawn: how much of the arrow exists; pulse: place of the tick on it (0..1; outside = none); live: arrow lit after the pulse
function edge(a, b, o = {}) {
  const { drawn = 1, pulse = -1, live = 0, dim = 0 } = o; if (drawn <= 0) return;
  const p = edgePts(a, b, o), N = 40;
  const path = (u0, u1) => { ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = bez(p, mix(u0, u1, i / N)); i ? ctx.lineTo(...q) : ctx.moveTo(...q); } };
  withAlpha(1 - 0.6 * dim, () => {
    ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.strokeStyle = '#5b7089'; path(0, drawn); ctx.stroke();
    if (drawn > 0.98) { const [x, y] = p[3]; ctx.fillStyle = '#5b7089'; ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x - 16, y - 11); ctx.lineTo(x - 16, y + 11); ctx.fill(); }
    if (live > 0) withAlpha(live, () => { ctx.strokeStyle = COL.tick; ctx.lineWidth = 5; path(0, clamp(pulse < 0 ? 1 : pulse)); ctx.stroke(); });
  });
  if (pulse >= 0 && pulse <= 1) dot(...bez(p, pulse));
}
function dot(x, y, r = 15, color = COL.tick) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 30; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
function arrow(x0, y0, x1, y1, o = {}) {
  const { color = '#5b7089', width = 4, p = 1 } = o; if (p <= 0) return;
  const x = mix(x0, x1, p), y = mix(y0, y1, p), a = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - 12 * Math.cos(a), y - 12 * Math.sin(a)); ctx.stroke();
  ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-20, -11); ctx.lineTo(-20, 11); ctx.fill(); ctx.restore();
}

// ---- the desk's screen ---------------------------------------------------------------------------
// rows: [{ label, value, color, glow, glowColor, alpha, old (text of a small tag) }]
function deskScreen(x, y, w, rows, o = {}) {
  const { rh = 104, size = 46, title = 'the desk', alpha = 1, glow = 0 } = o;
  withAlpha(alpha, () => {
    box(x, y, w, 64 + rows.length * rh + 16, { r: 22, fill: '#0c1118', stroke: '#4b5f78', width: 4, glow });
    text(title, x + 32, y + 38, { size: 27, color: COL.muted });
    rows.forEach((r, i) => withAlpha(r.alpha ?? 1, () => {
      const ry = y + 64 + i * rh;
      box(x + 16, ry + 5, w - 32, rh - 10, { r: 12, stroke: r.border || null, dash: r.border ? [12, 9] : null, width: 4, glow: r.glow || 0, glowColor: r.glowColor || COL.tick });
      text(r.label, x + 40, ry + rh / 2, { size: size * 0.74, color: COL.muted });
      text(r.value, x + w - 40, ry + rh / 2, { size, weight: 600, align: 'right', color: r.color || COL.ink });
      if (r.old) { ctx.font = `600 ${size}px ${SANS}`; const vw = ctx.measureText(r.value).width; text(r.old, x + w - 62 - vw, ry + rh / 2, { size: size * 0.6, weight: 600, align: 'right', color: COL.bad }); }
    }));
  });
}
const alertRow = on => on ? { value: 'ALARM', color: COL.bad } : { value: 'quiet' };

// ---- code ----------------------------------------------------------------------------------------
// Keywords from the episode programs. Match strings and comments as whole tokens.
const HGL_TOKENS = /("(?:\\.|[^"\\])*")|(#.*)|\b(?:module|var|impl|operator|publish|subscribe|request|feed|channel|serves|bind|switch|case|capture|expect|requires|mesh|fn|export|struct|enum|adaptor|inject|state|cache|start|stop|when|if|else|for|let|const|return|test|assert|eval|run|raises|use|true|false|null|in|yield|application)\b/g;

function hglLine(s, x, y, size, charWidth) {
  ctx.save();
  ctx.font = `400 ${size}px ${MONO}`;
  const put = (part, at, color) => {
    const offset = charWidth === undefined ? ctx.measureText(s.slice(0, at)).width : at * charWidth * size;
    text(part, x + offset, y, { size, mono: true, color });
  };
  let end = 0;
  for (const token of s.matchAll(HGL_TOKENS)) {
    put(s.slice(end, token.index), end, COL.ink);
    put(token[0], token.index, token[1] ? COL.good : token[2] ? COL.muted : COL.calc);
    end = token.index + token[0].length;
  }
  put(s.slice(end), end, COL.ink);
  ctx.restore();
}

// HGL panels share the plain panel layout used for episode 1's made-up code.
const hglCode = (x, y, w, lines, o) => code(x, y, w, lines, { ...o, hgl: true });

// lines: [{ s, alpha, dy (in lines), color, note, noteColor, box }]; active: index with fraction, or null
function code(x, y, w, lines, o = {}) {
  const { lh = 66, size = 38, active = null, activeAlpha = 1, h = lines.length * lh + 50, title = '', hgl = false } = o;
  box(x, y, w, h, { r: 18 });
  if (title) text(title, x + w - 28, y + h + 30, { size: 26, color: COL.muted, align: 'right' });
  if (active !== null) withAlpha(activeAlpha, () => { const ay = y + 25 + active * lh; box(x + 12, ay + 3, w - 24, lh - 6, { r: 8, fill: '#3a3220', stroke: null }); box(x + 12, ay + 3, 8, lh - 6, { r: 4, fill: COL.tick, stroke: null }); });
  lines.forEach((line, i) => {
    const l = typeof line === 'string' ? { s: line } : line;
    withAlpha(l.alpha ?? 1, () => {
      const ly = y + 25 + (i + (l.dy || 0)) * lh + lh / 2;
      if (hgl && !l.color) hglLine(l.s, x + 40, ly, size);
      else text(l.s, x + 40, ly, { size, mono: true, color: l.color || COL.ink });
      if (l.note) { ctx.font = `400 ${size}px ${MONO}`; const tw = ctx.measureText(l.s).width; text(l.note, x + 40 + tw + 36, ly, { size: 32, weight: 500, color: l.noteColor || COL.bad, alpha: l.noteAlpha ?? 1 }); }
    });
  });
}

// ---- a value over time, in steps -------------------------------------------------------------------
// pts: [[time 0..1, height 0..1, label]]; upto: how much of the time axis has passed
function stepLine(x, y, w, h, pts, o = {}) {
  const { color = COL.calc, upto = 1, size = 34 } = o;
  ctx.save(); ctx.strokeStyle = '#2a394b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); let py = null;
  pts.forEach(([u, v], i) => {
    if (upto < u) return; const px = x + u * w, yy = y + h - v * h, end = x + Math.min(upto, pts[i + 1]?.[0] ?? 1) * w;
    if (py === null) ctx.moveTo(px, yy); else { ctx.lineTo(px, py); ctx.lineTo(px, yy); } ctx.lineTo(end, yy); py = yy;
  });
  ctx.stroke(); ctx.restore();
  pts.forEach(([u, v, s]) => { if (upto >= u) { dot(x + u * w, y + h - v * h, 9, color); text(s, x + u * w + 16, y + h - v * h - 30, { size, weight: 600, alpha: rise(upto - u, 0, 0.02) }); } });
}

// ---- scenes ----------------------------------------------------------------------------------------
const SCENES = {};
const scene = (id, f) => { SCENES[id] = f; };
window.WARN = new Set();
let TL;
function setup(timeline, width) {
  TL = timeline; const c = document.getElementById('c'); c.width = width; c.height = width * 9 / 16;
  ctx = c.getContext('2d'); ctx.scale(width / 1920, width / 1920);
}
// The whole film is this function of time (seconds).
function render(t) {
  const s = TL.scenes.findLast(s => t >= s.start) || TL.scenes[0], d = t - s.start, last = s === TL.scenes.at(-1);
  ctx.fillStyle = COL.bg; ctx.fillRect(0, 0, 1920, 1080);
  // c(name): seconds since that cue (negative before it)
  const c = name => { if (!(name in s.cues)) throw new Error(`no cue ${name} in ${s.id}`); return t - s.cues[name]; };
  // at(name, delay): the same cue as a time inside the scene, for track()
  const at = (name, delay = 0) => s.cues[name] - s.start + delay;
  withAlpha(rise(d, 0, 0.35) * (1 - rise(d, s.end - s.start - (last ? 0.9 : 0.3), last ? 0.8 : 0.28)), () => SCENES[s.id](d, c, at, s));
}
