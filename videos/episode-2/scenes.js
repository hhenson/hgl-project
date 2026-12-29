// Episode 2. c(cue, ...) = seconds since the cue; at(cue, delay) = the cue as scene time (for track).
// All code and output on the screen is taken from FILES by line, so that it is what was checked and run.
// The next line is written by ../examples/embed.py from the files in hgl/; do not edit it.
const FILES = {"check.txt": ["checked 2 files in 1 module and 1 application: no errors", "modules, declarations, imports, names, written types and the bodies of value functions, nodes, sources, graphs and tests are checked; no test is run"], "desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "limit-check.txt": ["checked 1 file in 1 module: no errors", "modules, declarations, imports, names, written types and the bodies of value functions, nodes, sources, graphs and tests are checked; no test is run"], "limit.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 4.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "limit.txt": ["FAILED   executable  desk::a_gap_of_four_is_an_alarm", "    desk.hgl:29:5: the assertion does not hold", "FAILED   executable  desk::the_desk_follows", "    desk.hgl:33:5: the traces differ at 4us from the start: the eval has \"5700.0 quiet\", and the trace written out has \"5700.0 ALARM\"", "rejection cases: 0 passed, 0 failed", "executable cases: 0 passed, 2 failed, 0 not run"], "live-check.txt": ["checked 2 files in 1 module and 1 application: no errors", "modules, declarations, imports, names, written types and the bodies of value functions, nodes, sources, graphs and tests are checked; no test is run"], "live-test.txt": ["passed   executable  desk::a_gap_of_four_is_an_alarm", "passed   executable  desk::the_desk_follows", "rejection cases: 0 passed, 0 failed", "executable cases: 2 passed, 0 failed, 0 not run"], "live.hgl": ["application today", "", "use desk::{desk}", "", "fn prices() -> f64 {", "    for price in [46.0, 48.0, 50.0, 52.0, 57.0] {", "        yield 1s: price", "    }", "}", "", "fn holding() -> i64 {", "    yield 1s: 100", "    yield 5s: 120", "}", "", "fn day() -> str => desk(prices(), holding())", "", "run day()"], "live.txt": ["2026-12-28T14:06:07.467195Z  \"5000.0 quiet\"", "2026-12-28T14:06:08.467195Z  \"5200.0 quiet\"", "2026-12-28T14:06:09.467195Z  \"5700.0 ALARM\"", "2026-12-28T14:06:10.467195Z  \"6840.0 ALARM\"", "ran today on hgraph: 4 publications"], "run.txt": ["1970-01-01T00:00:03.000001Z  \"5000.0 quiet\"", "1970-01-01T00:00:04.000001Z  \"5200.0 quiet\"", "1970-01-01T00:00:05.000001Z  \"5700.0 ALARM\"", "1970-01-01T00:00:06.000001Z  \"6840.0 ALARM\"", "ran today on hgraph: 4 publications"], "swapped.txt": ["checked 1 file in 1 module: 2 errors", "modules, declarations, imports, names, written types and the bodies of value functions, nodes, sources, graphs and tests are checked; no test is run", "error[type/type.mismatch]: this is `i64`, and the parameter `price` is `f64`", "   ┌─ desk.hgl:21:23", "   │", "21 │     let value = worth(shares, price)", "   │                       ^^^^^^", "   │", "   = rule EXPR-5", "", "error[type/type.mismatch]: this is `f64`, and the parameter `shares` is `i64`", "   ┌─ desk.hgl:21:31", "   │", "21 │     let value = worth(shares, price)", "   │                               ^^^^^", "   │", "   = rule EXPR-5"], "test.txt": ["passed   executable  desk::a_gap_of_four_is_an_alarm", "passed   executable  desk::the_desk_follows", "rejection cases: 0 passed, 0 failed", "executable cases: 2 passed, 0 failed, 0 not run"], "today.hgl": ["application today", "", "use desk::{desk}", "", "fn prices() -> f64 {", "    for price in [46.0, 48.0, 50.0, 52.0, 57.0] {", "        yield 1s: price", "    }", "}", "", "fn holding() -> i64 {", "    yield 1s: 100", "    yield 5s: 120", "}", "", "fn day() -> str => desk(prices(), holding())", "", "eval day()"]};
const line = (file, start, n = 1) => { const f = FILES[file], i = f.findIndex(l => l.startsWith(start)); if (i < 0) throw new Error(`${file}: no line ${start}`); return f.slice(i, i + n); };
const CW1 = 0.6; // width of a letter of the code font, in sizes
const WORDS = /("[^"]*")|\b(const|fn|let|return|export|test|assert|eval|when|if|else|for|in|yield|application|use|run)\b/g;

// code lines with coloured words. marks: [{ line, find, nth, color, glow }]: a frame round a word
function codeText(x, y, lines, o = {}) {
  const { size = 36, lh = 56, marks = [], alphas = [], plain = false, colors = {} } = o;
  lines.forEach((s, i) => withAlpha(alphas[i] ?? 1, () => {
    const cy = y + i * lh + lh / 2, put = (p, at, color) => text(p, x + at * CW1 * size, cy, { size, mono: true, color });
    if (colors[i] || plain) return put(s, 0, colors[i] || COL.ink);
    let k = 0; for (const m of s.matchAll(WORDS)) { put(s.slice(k, m.index), k, COL.ink); put(m[0], m.index, m[1] ? COL.good : COL.calc); k = m.index + m[0].length; } put(s.slice(k), k, COL.ink);
  }));
  for (const m of marks) withAlpha(m.a, () => { let i = -1; for (let n = 0; n <= (m.nth || 0); n++) i = lines[m.line].indexOf(m.find, i + 1); if (i < 0) throw new Error('no mark ' + m.find);
    box(x + i * CW1 * size - 7, y + m.line * lh + (lh - size * 1.42) / 2, m.find.length * CW1 * size + 14, size * 1.42, { r: 8, fill: null, stroke: m.color || COL.tick, width: 4 }); });
}
function codeBox(x, y, w, lines, o = {}) {
  const { size = 36, lh = 56, active = null, activeN = 1, activeAlpha = 1, title = '' } = o, h = lines.length * lh + 44;
  const widest = Math.max(...lines.map(l => l.length)) * CW1 * size + 72; if (widest > w) window.WARN.add(`code too wide by ${Math.round(widest - w)}: ${lines[0]}`);
  box(x, y, w, h, { r: 18, glow: o.glow || 0 });
  if (title) text(title, x + w - 24, y + h - 24, { size: 26, color: COL.muted, align: 'right' });
  if (active !== null) withAlpha(activeAlpha, () => { const ay = y + 22 + active * lh; box(x + 12, ay + 2, w - 24, activeN * lh - 4, { r: 8, fill: '#3a3220', stroke: null }); box(x + 12, ay + 2, 8, activeN * lh - 4, { r: 4, fill: COL.tick, stroke: null }); });
  codeText(x + 36, y + 22, lines, o); return h;
}
// a terminal. cmd is typed from `since` = 0; the lines follow 0.5 s after the typing. styles: { index: colour }
const wrapLines = (ls, n) => ls.flatMap((l, i) => { const r = []; do { r.push({ s: l.slice(0, n), i }); l = l.slice(n); } while (l.length); return r; });
function terminal(x, y, w, h, cmd, lines, since, o = {}) {
  const { size = 30, lh = 44, colors = {}, wait = 0.5, alpha = 1, glows = {}, step = 0 } = o, cols = Math.floor((w - 72) / (CW1 * size));
  withAlpha(alpha, () => {
    box(x, y, w, h, { r: 18, fill: '#0a0e14', stroke: '#4b5f78', width: 3.5 }); text('terminal', x + 30, y + 32, { size: 24, color: COL.muted });
    const n = clamp(Math.floor(since * 24), 0, cmd.length), typing = since < cmd.length / 24 + wait;
    text('$ ' + cmd.slice(0, n) + (typing ? '▏' : ''), x + 36, y + 60 + lh / 2, { size, mono: true, color: COL.input });
    const out = wrapLines(lines, cols); if ((out.length + 1) * lh + 76 > h) window.WARN.add(`terminal too low: ${cmd}`);
    if (!typing) out.forEach(({ s, i }, k) => { if (since < cmd.length / 24 + wait + k * step) return; const yy = y + 60 + (k + 1) * lh; if (glows[i]) box(x + 20, yy + 2, w - 40, lh - 4, { r: 8, fill: '#3a3220', stroke: null, alpha: glows[i] }); text(s, x + 36, yy + lh / 2, { size, mono: true, color: colors[i] || COL.ink }); });
  });
}

// ---- the graph of the desk --------------------------------------------------------------------------
const G = { price: { x: 260, y: 340, label: 'price', kind: 'input' }, shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
  avg: { x: 690, y: 460, label: 'average of 3', kind: 'calc' }, val: { x: 690, y: 690, label: 'value', kind: 'calc' }, alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' } };
const SCR = { x: 1610, y: 500 }, SW = 360, SIN = { x: SCR.x - (SW - NW) / 2, y: SCR.y };
const E = { pv: ['price', 'val', { fromDy: 24, toDy: -24 }], sv: ['shares', 'val', { toDy: 14 }], pa: ['price', 'avg', { fromDy: 6 }], pl: ['price', 'alert', { fromDy: -20, toDy: -20 }],
  al: ['avg', 'alert', { toDy: 24 }], vs: ['val', 'scr', { toDy: 24 }], ls: ['alert', 'scr', { toDy: -24 }] };
const drawEdge = (k, o = {}) => { const [a, b, p] = E[k]; edge(G[a], b === 'scr' ? SIN : G[b], { ...p, ...o }); };
function screenNode(o = {}) {
  const { value = '', glow = 0, alpha = 1, waiting = 0 } = o, h = 150;
  withAlpha(alpha, () => {
    box(SCR.x - SW / 2, SCR.y - h / 2, SW, h, { r: 22, fill: '#0c1118', stroke: '#6a819c', width: 4, glow });
    if (waiting > 0) box(SCR.x - SW / 2 - 9, SCR.y - h / 2 - 9, SW + 18, h + 18, { fill: null, stroke: COL.tick, dash: [12, 10], width: 3, r: 28, alpha: waiting });
    text('screen', SCR.x, value ? SCR.y - 36 : SCR.y, { size: value ? 30 : 40, weight: 500, color: COL.muted, align: 'center' });
    if (value) text(value, SCR.x, SCR.y + 22, { size: 46, weight: 600, align: 'center', color: value.endsWith('ALARM') ? COL.bad : COL.ink, max: SW - 24 });
  });
}
const scaled = (x, y, k, f) => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); f(); ctx.restore(); };
const PROMISES = ['You state what depends on what', 'One change is one step', 'Functions are pure', 'A test is a list'];

scene('open', (t, c) => {
  const g = 1 - rise(c('prog'), -.2, .5), ti = rise(c('prog'), .2, .6) * (1 - rise(c('four'), -.5, .4));
  withAlpha(g, () => scaled(260, 60, 1, () => {
    const th = c('three'), gl = d => flash(th - d, 1.2) * (th > d ? 1 : 0);
    ['pv', 'sv', 'pa', 'pl', 'al'].forEach(k => drawEdge(k));
    node(G.price, { value: '52', glow: flash(c('desk') - .6) }); node(G.shares, { value: '100' });
    node(G.val, { value: '5,200', glow: gl(1.3) }); node(G.avg, { value: '50', glow: gl(2.7) }); node(G.alert, { value: 'quiet', glow: gl(3.5) });
  }));
  withAlpha(ti, () => {
    text('Meet HGL', 960, 420, { size: 130, weight: 700, align: 'center' });
    text('a language for programs whose inputs change over time', 960, 570, { size: 50, color: COL.calc, align: 'center', alpha: rise(c('hgl'), .1, .6) });
    text('Episode 2', 960, 680, { size: 40, color: COL.muted, align: 'center' });
  });
  withAlpha(rise(c('four'), 0, .5), () => {
    heading('Four promises');
    PROMISES.forEach((s, i) => { const y = 200 + i * 180, p = Math.max(.25, rise(c('q' + (i + 1)), 0, .4)); withAlpha(p, () => {
      box(320, y, 1280, 145, { glow: Math.max(flash(c('q' + (i + 1)), 1.2), flash(c('keep') - .1 - i * .15, 1)) }); text(i + 1, 390, y + 73, { size: 60, weight: 700, color: COL.tick, align: 'center' }); text(s, 480, y + 73, { size: 52, weight: 500 }); }); });
  });
});

scene('values', (t, c) => {
  heading('Pure functions');
  const one = 1 - rise(c('rest'), -.1, .4), W = line('desk.hgl', 'const fn worth');
  withAlpha(one, () => {
    const f = c('f'), i = c('i'), hold = 1 - rise(c('call'), -.2, .4);
    codeBox(120, 190, 1680, W, { size: 40, lh: 90, marks: [0, 1].map(n => ({ line: 0, find: 'f64', nth: n, a: rise(f, 0, .3) * hold, color: COL.tick })).concat({ line: 0, find: 'i64', a: rise(i, 0, .3) * hold, color: COL.input }) });
    text('52.0', 330, 400, { size: 44, mono: true, color: COL.tick, align: 'center', alpha: rise(f, .5) * hold }); text('a number with a decimal point', 420, 400, { size: 36, color: COL.muted, alpha: rise(f, .5) * hold });
    text('100', 1160, 400, { size: 44, mono: true, color: COL.input, align: 'center', alpha: rise(i, .5) * hold }); text('a whole number', 1240, 400, { size: 36, color: COL.muted, alpha: rise(i, .5) * hold });
    const y = 660, p = c('call'), a = rise(t, .8, .6), u = clamp((p - .6) / 3.0);
    withAlpha(a, () => {
      [['price', '52.0', -85, .3], ['shares', '100', 85, 1.0]].forEach(([l, v, d, w]) => { text(l, 330, y + d, { size: 38, color: COL.input, align: 'right' }); text(v, 500, y + d, { size: 56, weight: 600, align: 'right', alpha: rise(p, w) }); arrow(530, y + d, 700, y + d * .5); if (u > .35 && u < .6) dot(mix(530, 700, (u - .35) / .25), mix(y + d, y + d * .5, (u - .35) / .25)); });
      box(710, y - 120, 460, 240, { fill: COL.raised, stroke: COL.calc, width: 4, glow: flash(p - 2.4) }); text('worth', 940, y, { size: 54, weight: 600, align: 'center' });
      arrow(1180, y, 1370, y); if (u > .7 && u < .95) dot(mix(1180, 1370, (u - .7) / .25), y); text('5200.0', 1400, y, { size: 70, weight: 600, alpha: rise(p, 3.4) });
    });
  });
  withAlpha(1 - one, () => {
    const F = [W, line('desk.hgl', 'const fn alarm', 2), line('desk.hgl', 'const fn screen')], q = [1, rise(c('r1'), 0), rise(c('r2'), 0)];
    const ex = ['52.0, 100  →  5200.0', '57.0, 53.0  →  "ALARM"', '5200.0, "quiet"  →  "5200.0 quiet"']; let y = 230;
    F.forEach((ls, i) => { const h = ls.length * 50 + 90; withAlpha(Math.max(.2, q[i]), () => { box(120, y, 1680, h, { r: 18, glow: flash(c('pure') - i * .12, 1.2) * (c('pure') > 0 ? 1 : 0) });
      withAlpha(i ? q[i] : 1, () => codeText(152, y + 14 + 26 * (1 - rise(c('pure'), .6, .5)), ls, { size: 33, lh: 50, marks: [{ line: 0, find: 'const', a: rise(c('const'), .1 + i * .1, .3) * (1 - rise(c('pure'), -.3, .3)) }] }));
      text(ex[i], 1768, y + h - 34, { size: 32, color: COL.muted, align: 'right', alpha: rise(c('pure'), .9 + i * .25) }); }); y += h + 20; });
    text('no memory', 960, 845, { size: 44, weight: 500, color: COL.tick, align: 'center', alpha: rise(c('keeps'), .2) * (1 - rise(c('pure'), -.3, .3)) });
    text('same input, same output', 960, 845, { size: 44, weight: 500, color: COL.calc, align: 'center', alpha: rise(c('pure'), .4) });
  });
});

scene('time', (t, c) => {
  heading('Values over time');
  const D = line('desk.hgl', 'export fn desk', 2), f = rise(c('fn'), -.1, .5), g = c('give');
  withAlpha(f, () => codeBox(120, 165, 1680, D, { size: 40, lh: 62, marks: [{ line: 0, find: 'price', a: rise(c('price'), 0, .3) * (1 - rise(g, -.2, .3)), color: COL.input }, { line: 1, find: 'worth(price, shares)', a: rise(g, .3, .3) }] }));
  const X = 400, W = 940, H = 120, T = [.02, .17, .33, .5, .66, .86], y = [385, 570, 755];
  const lane = (i, l, col, pts, a, u) => withAlpha(a, () => { text(l, 350, y[i] + 70, { size: 44, weight: 600, color: col, align: 'right' }); stepLine(X, y[i], W, H, pts, { color: col, upto: u, size: 30 }); });
  lane(0, 'price', COL.input, ['46.0', '48.0', '50.0', '52.0', '57.0'].map((v, i) => [T[i], [.12, .25, .38, .5, .78][i], v]), rise(t, .1), rise(t, .5, 2.6));
  lane(1, 'shares', COL.input, [[T[0], .3, '100'], [T[5], .62, '120']], f, rise(c('fn'), .2, 1.6));
  const hd = rise(c('hold'), .8, .4) * (1 - rise(g, -.3, .3)); withAlpha(hd, () => { const hx = X + .43 * W; ctx.strokeStyle = COL.tick; ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(hx, y[0] + 40); ctx.lineTo(hx, y[2] + 20); ctx.stroke(); ctx.setLineDash([]); text('still 50.0, still 100', hx, y[2] + 58, { size: 38, weight: 600, color: COL.tick, align: 'center' }); });
  lane(2, 'value', COL.calc, ['4600.0', '4800.0', '5000.0', '5200.0', '5700.0', '6840.0'].map((v, i) => [T[i], [.1, .2, .3, .4, .55, .78][i], v]), rise(c('out'), -.2), rise(c('out'), 0, 1.8));
  text('time →', X + W, 915, { size: 32, color: COL.muted, align: 'right', alpha: rise(t, .4) });
  const bx = 1460, bw = 340, by = 545, mx = bx + bw / 2;
  withAlpha(rise(g, .3), () => {
    ctx.strokeStyle = '#5b7089'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X + W + 20, y[0] + 60); ctx.lineTo(mx, y[0] + 60); ctx.lineTo(mx, by - 22); ctx.stroke(); arrow(mx, by - 24, mx, by); arrow(X + W + 20, y[1] + 60, bx - 2, y[1] + 60);
    box(bx, by, bw, 150, { fill: COL.raised, stroke: COL.calc, width: 4, glow: flash(c('once'), 1.4) }); text('worth', mx, by + 75, { size: 50, weight: 600, align: 'center' });
    withAlpha(rise(c('out'), -.2), () => { ctx.strokeStyle = '#5b7089'; ctx.beginPath(); ctx.moveTo(mx, by + 150); ctx.lineTo(mx, y[2] + 60); ctx.lineTo(X + W + 45, y[2] + 60); ctx.stroke(); arrow(X + W + 50, y[2] + 60, X + W + 20, y[2] + 60); });
  });
});

const DESK = () => line('desk.hgl', 'export fn desk', 6);
scene('wire', (t, c, at) => {
  const main = 1 - rise(c('swap'), -.2, .4);
  withAlpha(main, () => {
    heading('What depends on what');
    const b = c('adds'), L = [.3, 2.4, 4.4, 6.4], on = i => rise(b, L[i], .4), end = L[3] + 2.0, act = b < L[0] ? null : Math.min(4, 1 + L.filter(x => b >= x).length - 1);
    codeBox(120, 155, 1060, DESK(), { size: 34, lh: 54, active: act, activeAlpha: rise(b, L[0], .3) * (1 - rise(b, end, .5)) });
    const o = c('ord'), note = (s, y, a, col) => text(s, 1230, y, { size: 38, weight: 500, color: col, alpha: a, max: 590 });
    note('runs once, at the start', 230, rise(c('start'), .2), COL.tick); note('then the graph works', 290, rise(c('builds'), .8), COL.muted);
    note('no line says "update"', 390, rise(c('no'), .2), COL.tick); note('the arrows give the order', 480, rise(o, .2), COL.tick);
    scaled(330, 412, .66, () => {
      const e = { sv: [0, .5], pv: [0, .3], pa: [1, .3], pl: [2, .3], al: [2, .6], vs: [3, .3], ls: [3, .6] }, ty = c('types');
      const pul = { al: c('o1') - .3, ls: c('o2') - .3 };
      for (const k in e) { const u = pul[k] === undefined ? -1 : pul[k] / 1.1, live = Math.max(u > 0 ? 1 - rise(u, 1, 1) : 0, flash(ty - .1, 1.3) * (ty > 0 ? 1 : 0)); drawEdge(k, { drawn: rise(b, L[e[k][0]] + e[k][1], .7), live, pulse: u > 0 && u < 1 ? u : -1 }); }
      const inp = rise(t, .2), gl = i => b > L[i] ? flash(b - L[i], 1.2) : 0;
      node(G.price, { alpha: inp }); node(G.shares, { alpha: inp }); node(G.val, { alpha: on(0), glow: gl(0) }); node(G.avg, { alpha: on(1), glow: Math.max(gl(1), flash(c('o1') - .2) * (c('o1') > .2)) });
      node(G.alert, { alpha: on(2), glow: Math.max(gl(2), flash(c('o1') - 1.4) * (c('o1') > 1.4)) }); screenNode({ alpha: on(3), glow: Math.max(gl(3), flash(c('o2') - 1.4) * (c('o2') > 1.4)) });
    });
  });
  withAlpha(1 - main, () => {
    heading('The compiler checks every arrow');
    const s = c('swap'), bad = FILES['swapped.txt'], from = bad.findIndex(l => l.startsWith('error'));
    const cl = [bad.find(l => /^\d+ │/.test(l)).slice(5)].map(x => x.trim());
    codeBox(120, 165, 1680, cl, { size: 40, lh: 76, marks: ['shares', 'price'].map(f => ({ line: 0, find: f, a: rise(s, .8, .4), color: COL.bad })) });
    const out = bad.slice(from), cols = {}; out.forEach((l, i) => { if (l.startsWith('error')) cols[i] = COL.bad; else if (l.includes('^^')) cols[i] = COL.tick; });
    terminal(120, 315, 1680, 620, 'hgl check -q', out, s - 1.2, { size: 27, lh: 33, colors: cols, wait: .4 });
  });
});

scene('inside', (t, c, at) => {
  heading('A graph inside a box');
  const ls = [...line('desk.hgl', 'fn last_three', 4), ...line('desk.hgl', 'fn mean', 4), ...line('desk.hgl', 'fn average_of_3')], w = c('when');
  codeBox(120, 155, 1680, ls, { size: 31, lh: 43, marks: [{ line: 0, find: 'last_three', a: rise(c('keep3'), 0, .3) * (1 - rise(c('mean'), 0, .3)) }, { line: 4, find: 'mean', a: rise(c('mean'), 0, .3) * (1 - rise(c('node'), -.2, .3)) }, ...[1, 5].map(l => ({ line: l, find: 'when', a: rise(c('node'), .1, .3) * (1 - rise(w, -.2, .3)) })), { line: 5, find: 'all_valid(last)', a: rise(c('stay'), 0, .3) }], active: 1, activeAlpha: rise(w, 0, .3) * (1 - rise(c('mem'), 0, .4)) });
  const k = c('keep3'), y = 775, P = track(t, [[-1, null], [at('keep3', .2), 46], [at('keep3', .9), 48], [at('keep3', 1.6), 50], [at('when', .9), 52]]), all = [46, 48, 50, 52], n = P.v ? all.indexOf(P.v) + 1 : 0;
  ctx.save(); ctx.translate(50, 0);
  const win = all.slice(Math.max(0, n - 3), n), op = rise(c('open'), .3, .8);
  arrow(320, y, mix(560, 470, op), y);
  node({ x: 190, y, label: 'price', kind: 'input' }, { value: P.v ? P.v + '.0' : '', glow: P.age < 90 ? flash(P.age, .9) : 0 });
  const fx = mix(560, 400, op), fw = mix(780, 1070, op); box(fx, 605, fw, 320, { r: 26, fill: '#141c27', stroke: COL.calc, width: 3.5 }); text('average of 3', fx + 34, 642, { size: 34, weight: 500, color: COL.calc });
  withAlpha(rise(c('open'), .9, .4), () => {
    box(480, y - 95, 480, 200, { fill: COL.raised, stroke: COL.calc, width: 3.5, glow: Math.max(P.age < 90 ? flash(P.age - .3, .8) * (P.age > .3) : 0, flash(c('node'), 1.2), flash(c('mem'), 1.6)) }); text('last_three', 720, y - 60, { size: 32, weight: 500, color: COL.calc, align: 'center' });
    [0, 1, 2].forEach(i => { box(505 + i * 148, y - 25, 134, 105, { r: 12, stroke: COL.tick }); if (win[i]) text(win[i] + '.0', 572 + i * 148, y + 28, { size: 44, weight: 600, align: 'center' }); });
    arrow(962, y, 1090, y); box(1096, y - 95, 320, 200, { fill: COL.raised, stroke: COL.calc, width: 3.5, glow: Math.max(flash(c('mean'), 1), flash(c('node'), 1.2), flash(c('stay'), 1.6)) }); text('mean', 1256, y - 60, { size: 32, weight: 500, color: COL.calc, align: 'center' });
    const m = n >= 4 ? '50.0' : n === 3 ? '48.0' : '', late = n >= 3 && P.age > .7; const show = late ? m : n === 4 ? '48.0' : '';
    if (show) text(show, 1256, y + 22, { size: 54, weight: 600, align: 'center' });
    if (show) text(show, 1600, y, { size: 66, weight: 600 });
  });
  arrow(mix(1342, 1420, op) + 50, y, 1580, y); ctx.restore();
});

// Six engine cycles. Every pulse arrives just before its box changes.
scene('cycle', (t, c, at) => {
  heading('One change, one step');
  const R = [];
  const run = (T, o) => R.push({ T, ...o });
  run(at('first', 1.6), { p: 46, s: 100, V: 1.0, v: 4600, A: 1.0, F: 1.2 });
  run(at('val', .1), { p: 48, V: 1.0, v: 4800, A: 1.0, F: 1.2 });
  run(at('third', 1.1), { p: 50, V: 1.0, v: 5000, A: 1.0, a: 48, L: 2.0, l: 'quiet', S: 3.2 });
  const T4 = at('tick', .9), wk = at('wakes', .9) - T4, or = at('order', .9) - T4;
  run(T4, { p: 52, V: wk, v: 5200, A: wk + .5, a: 50, L: or, l: 'quiet', S: or + 1.6 });
  run(at('real', .4), { p: 57, V: 1.0, v: 5700, A: 1.0, a: 53, L: 2.0, l: 'ALARM', S: 3.2 });
  run(at('trade', 1.4), { s: 120, V: at('two', .3) - at('trade', 1.4), v: 6840, S: at('two', 1.6) - at('trade', 1.4) });
  const col = (k, w, d) => track(t, [[-1, d], ...R.filter(r => r[k] !== undefined).map(r => [r.T + (w ? r[w] : 0), r[k]])]);
  R.forEach((r, i) => { r.say = r.S ? { 2: '5000.0 quiet', 3: '5200.0 quiet', 4: '5700.0 ALARM', 5: '6840.0 ALARM' }[i] : undefined; r.end = r.T + (r.S || r.F); });
  const pr = col('p', 0, null), sh = col('s', 0, null), va = col('v', 'V', null), av = col('a', 'A', null), al = col('l', 'L', ''), sc = col('say', 'S', '');
  const cur = R.findLast(r => t >= r.T), dimmed = rise(t - R[5].T, 0, .5) * (1 - rise(c('reads'), -.1, .4)), fmt = v => v === null ? '' : v + '.0';
  const never = rise(c('never'), 0, .4) * (1 - rise(c('real'), -.2, .3));
  const pulseOf = (k, r) => { if (!r) return null; const p = r.p !== undefined, x = { pv: p && [.15, r.V], sv: r.s && [r === R[5] ? .15 : .15, r.V], pa: p && [Math.max(.15, r.A - 1.2), r.A], pl: p && [.15, .95], al: r.a && [Math.max(r.A + .15, r.L - 1.2), r.L], vs: [r.V + .15, r.V + 1.0], ls: r.l && [r.L + .15, r.S] }[k]; return x || null; };
  for (const k in E) { const x = pulseOf(k, cur); let pulse = -1, live = 0; if (x) { const d = t - cur.T; if (d >= x[0]) { pulse = (d - x[0]) / (x[1] - x[0]); live = 1 - rise(t, cur.end + .3, .8); } }
    if (never > 0 && (k === 'pl' || k === 'al')) live = Math.max(live, never);
    drawEdge(k, { live, pulse: pulse >= 0 && pulse <= 1 ? pulse : -1, dim: ['pa', 'pl', 'al', 'pv', 'ls'].includes(k) ? dimmed : 0 }); }
  const gl = x => x.age < 90 && x.age > 0 ? flash(x.age, 1.2) : 0, n3 = R[2], held = t >= R[0].T && t < n3.T + n3.A ? 1 : 0;
  node(G.price, { value: fmt(pr.v), glow: gl(pr), dim: dimmed }); node(G.shares, { value: sh.v === null ? '' : String(sh.v), glow: gl(sh) });
  node(G.val, { value: fmt(va.v), glow: gl(va) });
  const cnt = R.slice(0, 3).filter(r => t >= r.T + r.A).length;
  node(G.avg, { value: fmt(av.v), glow: gl(av), dim: dimmed, waiting: rise(c('wait'), 0, .4) * held, note: held && cnt < 3 && cnt ? `${cnt} of 3` : '', noteColor: COL.tick });
  const wl = rise(c('wait'), 1.6, .4) * (t < n3.T + n3.L ? 1 : 0), gapNote = al.v && cur !== R[5] && t >= cur.T + (cur.L || 0) ? `${pr.v}.0 − ${av.v}.0 = ${pr.v - av.v}.0` : '';
  const waits4 = cur === R[3] && t < cur.T + cur.L && t > cur.T + 1.0 ? 1 : 0;
  node(G.alert, { value: al.v, valueColor: al.v === 'ALARM' ? COL.bad : COL.ink, glow: Math.max(gl(al), flash(c('reads') - .3) * (c('reads') > .3)), dim: dimmed, waiting: Math.max(wl, waits4), note: gapNote, noteColor: al.v === 'ALARM' ? COL.bad : COL.muted });
  screenNode({ value: sc.v, glow: gl(sc), waiting: rise(c('wait'), 2.0, .4) * (t < n3.end ? 1 : 0) });
  withAlpha(rise(c('mix'), .1, .4) * (1 - rise(c('real'), -.3, .3)), () => { text('episode 1: 52 − 48 = 4', 1330, 225, { size: 34, weight: 500, color: COL.bad, max: 480 }); text('new price, old average', 1330, 272, { size: 32, color: COL.muted, max: 480 }); });
  const cy = rise(c('cyc'), .1, .5) * (1 - rise(c('never'), -.1, .4)); withAlpha(cy, () => { box(95, 170, 1730, 640, { fill: null, stroke: COL.tick, r: 34, width: 4 }); text('one engine cycle', 1610, 760, { size: 40, weight: 600, color: COL.tick, align: 'center' }); });
  // what the desk says, cycle by cycle
  R.forEach((r, i) => { const x = 120 + i * 283, w = 265, on = rise(t - r.T, 0, .3), done = rise(t - r.end, 0, .3), now = cur === r && t < r.end + .6;
    withAlpha(Math.max(.25, on), () => { box(x, 835, w, 100, { r: 12, stroke: now ? COL.tick : COL.line, glow: r.S ? flash(t - r.end, 1.2) * (t > r.end) : 0 }); text('cycle ' + (i + 1), x + w / 2, 860, { size: 25, color: COL.muted, align: 'center' });
      text(r.say || '–', x + w / 2, 903, { size: 34, weight: 600, align: 'center', color: r.say?.endsWith('ALARM') ? COL.bad : r.say ? COL.ink : COL.muted, alpha: done }); }); });
});

const SAYS = ['_', '_', '5000.0 quiet', '5200.0 quiet', '5700.0 ALARM', '6840.0 ALARM'];
scene('list', (t, c) => {
  heading('A test is a list');
  const one = 1 - rise(c('big'), -.3, .4), b = c('big');
  withAlpha(one, () => {
    codeBox(120, 200, 1680, line('desk.hgl', 'test a_gap', 4), { size: 40, lh: 76 });
    [['52.0', '50.0', 'quiet'], ['57.0', '53.0', 'ALARM']].forEach(([p, a, r], i) => { const y = 660 + i * 150, q = rise(t, 1.0 + i * .7); withAlpha(q, () => {
      text(p, 480, y, { size: 52, weight: 600, align: 'right' }); text(a, 660, y, { size: 52, weight: 600, align: 'right' }); arrow(700, y, 830, y); box(840, y - 55, 300, 110, { fill: COL.raised, stroke: COL.calc, width: 3.5 }); text('alarm', 990, y, { size: 44, weight: 600, align: 'center' }); arrow(1150, y, 1280, y); text(r, 1310, y, { size: 52, weight: 600, color: i ? COL.bad : COL.ink }); }); });
  });
  withAlpha(1 - one, () => {
    const cd = c('col'), g = c('gap'), ex = c('exp'), si = c('silent'), la = c('last');
    const act = la > 0 ? null : ex > 0 ? [4, 2] : b > .6 ? [2, 2] : null;
    codeBox(120, 155, 1680, line('desk.hgl', 'test the_desk', 7), { size: 34, lh: 50, active: act && act[0], activeN: act ? act[1] : 1, activeAlpha: ex > 0 ? rise(ex, 0, .3) : rise(b, .6, .3) });
    const X = 360, CWD = 240, Y = 595, RH = 86, rows = [['price', ['46.0', '48.0', '50.0', '52.0', '57.0', '_']], ['shares', ['100', '_', '_', '_', '_', '120']], ['the desk says', SAYS]];
    const sweep = cd > .2 && cd < 2.6 ? Math.min(5, Math.floor((cd - .2) / .4)) : la > .1 ? 5 : -1;
    for (let i = 0; i < 6; i++) { text('cycle ' + (i + 1), X + (i + .5) * CWD, Y, { size: 30, color: i === sweep ? COL.tick : COL.muted, align: 'center', alpha: rise(cd, i * .1 - .2) });
      if (i === sweep) box(X + i * CWD + 3, Y + 24, CWD - 6, (ex > 0 ? 3 : 2) * RH + 10, { r: 12, fill: '#3a3220', stroke: COL.tick }); }
    rows.forEach(([l, v], r) => withAlpha(r < 2 ? rise(b, .8 + r * .4) : rise(ex, .1), () => { const y = Y + 30 + r * RH; text(l, X - 25, y + RH / 2, { size: 33, weight: 500, color: r < 2 ? COL.input : COL.muted, align: 'right' });
      v.forEach((s, i) => { const dash = s === '_', f = dash ? Math.max(r < 2 ? flash(g - .2, 1.6) * (g > .2) : 0, r === 2 && i < 2 ? flash(si - .2, 1.8) * (si > .2) : 0) : 0; box(X + i * CWD + 7, y + 6, CWD - 14, RH - 12, { r: 10, fill: i === sweep ? null : COL.panel, glow: f });
        text(s, X + (i + .5) * CWD, y + RH / 2, { size: r === 2 && !dash ? 31 : 38, mono: dash, weight: 600, align: 'center', color: dash ? COL.muted : s.endsWith('ALARM') ? COL.bad : COL.ink, max: CWD - 18 }); }); }));
  });
});

const TEST = 'hgl test -q --target hgraph', okColors = { 0: COL.good, 1: COL.good }, badColors = { 0: COL.bad, 2: COL.bad };
scene('pass', (t, c) => {
  heading('The first test');
  const ch = c('change'), lim = ch > 1.6, ls = lim ? line('limit.hgl', 'const fn alarm', 2) : line('desk.hgl', 'const fn alarm', 2), ag = c('again');
  codeBox(120, 160, 1680, ls, { size: 36, lh: 52, marks: [{ line: 1, find: lim ? '4.0' : '3.0', a: rise(ch, .5, .3) }] });
  if (ag < 0) terminal(120, 345, 1680, 430, TEST, FILES['test.txt'], t - .4, { size: 36, lh: 62, colors: okColors, wait: Math.max(.5, (c('ok') < -.3 ? 99 : 0)) });
  else {
    const us = c('us'), fi = c('five'); terminal(120, 335, 1680, 420, TEST, FILES['limit.txt'], ag - .1, { size: 30, lh: 42, colors: badColors, wait: .6, glows: { 3: rise(c('where'), 0, .3) } });
    withAlpha(rise(us, 0), () => SAYS.forEach((s, i) => { const x = 120 + i * 283, w = 265; box(x, 790, w, 120, { r: 12, glow: i === 4 ? rise(fi, .2) : 0 }); text(i + ' us', x + w / 2, 820, { size: 30, weight: 500, color: i === 4 && fi > .2 ? COL.tick : COL.muted, align: 'center' }); text(s, x + w / 2, 872, { size: 34, weight: 600, align: 'center', color: s === '_' ? COL.muted : s.endsWith('ALARM') ? COL.bad : COL.ink }); }));
  }
});

scene('day', (t, c) => {
  heading('The first run');
  const one = 1 - rise(c('go'), -.3, .4);
  withAlpha(one, () => {
    const y0 = c('yield'), ev = c('eval');
    codeBox(120, 160, 1010, FILES['today.hgl'], { size: 28, lh: 40, active: ev > 0 ? 17 : 15, activeAlpha: ev > 0 ? rise(ev, 0, .3) : rise(c('know'), 0, .3), marks: [6, 11, 12].map(l => ({ line: l, find: 'yield', a: rise(y0, .1, .3) * (1 - rise(c('sec'), 0, .3)) })).concat([['prices()', 4, 'src', .9], ['holding()', 10, 'src', 2.2]].map(([f, l, q, d]) => ({ line: l, find: f, a: rise(c(q), d, .3) * (1 - rise(y0, -.3, .3)), color: COL.input }))) });
    const X = [1260, 1470, 1690], Y = 200, k = c('sec'), b = c('buy');
    withAlpha(rise(c('src'), .4), () => { ['time', 'price', 'shares'].forEach((s, i) => text(s, X[i], Y, { size: 34, color: i ? COL.input : COL.muted, align: 'center' }));
      ['46.0', '48.0', '50.0', '52.0', '57.0', ''].forEach((p, i) => { const y = Y + 50 + i * 106, q = i < 5 ? rise(k, .2 + i * .35) : rise(b, .2), s = i === 0 ? '100' : i === 5 ? '120' : ''; box(1180, y, 620, 92, { alpha: .3 + .7 * q, glow: flash(i < 5 ? k - .2 - i * .35 : b - .2, .9) * ((i < 5 ? k - .2 - i * .35 : b - .2) > 0) }); text(i + 1 + ' s', X[0], y + 46, { size: 38, color: COL.muted, align: 'center' }); withAlpha(q, () => { text(p, X[1], y + 46, { size: 46, weight: 600, align: 'center' }); text(s, X[2], y + 46, { size: 46, weight: 600, align: 'center' }); }); }); });
    text('6 seconds, over at once', 1490, 910, { size: 36, weight: 500, color: COL.tick, align: 'center', alpha: rise(c('clock'), 1.4) });
  });
  withAlpha(1 - one, () => {
    const live = c('live'), lv = rise(live, -.1, .4), g = c('go'), h = (a, b, n) => c(a) > 0 && (b === null || c(b) < 0) ? rise(c(a), 0, .3) : 0;
    withAlpha(1 - lv, () => {
      terminal(120, 190, 1680, 440, 'hgl run -q', FILES['run.txt'], g - .3, { size: 38, lh: 58, colors: { 2: COL.bad, 3: COL.bad, 4: COL.muted }, wait: .7, glows: { 0: h('l1', 'l3'), 1: h('l1', 'l3'), 2: h('l3', 'l4'), 3: h('l4', 'same') } });
      withAlpha(rise(c('same'), .1), () => { text('the list in the test', 120, 710, { size: 34, color: COL.muted }); SAYS.forEach((s, i) => { const x = 120 + i * 283, w = 265; box(x, 750, w, 100, { r: 12, glow: i > 1 ? flash(c('same') - .3 - i * .1, 1.4) * (c('same') > .3 + i * .1) : 0 }); text(s, x + w / 2, 800, { size: 34, weight: 600, align: 'center', color: s === '_' ? COL.muted : s.endsWith('ALARM') ? COL.bad : COL.ink }); }); });
    });
    withAlpha(lv, () => { codeBox(120, 190, 1680, [FILES['live.hgl'].at(-1)], { size: 44, lh: 84, marks: [{ line: 0, find: 'run', a: rise(live, .3, .3) }] });
      terminal(120, 350, 1680, 440, 'hgl run -q --config length=8s', FILES['live.txt'], live - .3, { size: 38, lh: 58, colors: { 2: COL.bad, 3: COL.bad, 4: COL.muted }, wait: .8, step: .9 }); });
  });
});

scene('next', (t, c) => {
  const n = c('next'), end = rise(n, 1.3, .6);
  withAlpha(1 - end, () => scaled(20, 60, 1, () => { for (const k in E) drawEdge(k, { live: flash(t - .5, 1.4) * (t > .5) }); node(G.price); node(G.shares); node(G.val); node(G.alert); node(G.avg, { glow: rise(n, .1) }); screenNode(); }));
  withAlpha(end, () => { text('Next: nodes and when', 960, 450, { size: 100, weight: 700, align: 'center' }); text('where the work gets done', 960, 580, { size: 52, color: COL.calc, align: 'center' }); });
});
