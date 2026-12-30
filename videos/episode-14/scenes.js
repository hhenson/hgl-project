// Episode 14. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "fn position_value(price: f64, qty: f64) -> f64 => price * qty", "", "fn over_limit(value: f64, const limit: f64) -> bool => value > limit", "", "fn alarm(price: f64, qty: f64, const limit: f64) -> bool =>", "    over_limit(position_value(price, qty), limit)", "", "test alarm_rings {", "    assert eval alarm{limit: 5000.0}(", "        price: [12.0, 13.0],", "        qty: [400.0, _],", "    ) == [false, true]", "}"]};
// The C++ is what `hgl emit` of 2026.12.18 writes for line 3, with the types of the inputs and the namespaces left out.
const CPP = ['static void eval(In lhs, In rhs, Out out)', '{', '    #line 3 "desk.hgl"', '    out.set(mul(lhs.value(), rhs.value()));', '}'];
const STATIONS = ['text', 'check', 'C++', 'program'];
const SX = i => 330 + i * 420;
const lineOf = s => FILES['desk.hgl'].find(l => l.startsWith(s));

// The row of stations. lit: how many are done; at: the one at work.
function road(lit, at = -1, glow = 0, y = 215) {
  STATIONS.forEach((s, i) => {
    const on = i < lit || i === at;
    if (i) arrow(SX(i - 1) + 130, y, SX(i) - 134, y, { color: on ? COL.tick : '#3a4a5e' });
    box(SX(i) - 125, y - 38, 250, 76, { r: 38, fill: i === at ? '#3a3220' : COL.panel, stroke: on ? COL.tick : COL.line, width: 3.5, glow: i === at ? glow : 0 });
    text(s, SX(i), y, { size: 33, weight: 600, align: 'center', color: on ? COL.ink : COL.muted });
  });
}
const G = { price: { x: 330, y: 520, label: 'price', kind: 'input' }, qty: { x: 330, y: 760, label: 'qty', kind: 'input' },
  value: { x: 810, y: 640, label: 'value', kind: 'calc' }, limit: { x: 1290, y: 640, label: 'over limit', kind: 'calc' } };

scene('open', (t, c) => {
  heading('Text and a program');
  withAlpha(rise(c('text')), () => {
    hglCode(110, 420, 800, ['fn position_value(price: f64, qty: f64)', '    -> f64 => price * qty', '', 'fn over_limit(value: f64,', '    const limit: f64) -> bool', '    => value > limit'], { size: 30, lh: 52 });
    text('desk.hgl', 510, 380, { size: 30, color: COL.muted, align: 'center' });
  });
  if (c('runs') >= 0) {
    const tick = Math.floor(c('runs') / 1.6) % 2, price = tick ? '13' : '12', g = flash(c('runs') % 1.6, 0.8);
    deskScreen(1240, 420, 520, [{ label: 'price', value: price, glow: g }, { label: 'value', value: num(Number(price) * 400) }, { label: 'alert', ...alertRow(tick === 1) }], { alpha: rise(c('runs')) });
  }
  withAlpha(rise(c('between')), () => { road(0); arrow(930, 600, 1220, 600, { color: COL.tick, width: 7, p: rise(c('between'), 0.3, 0.8) }); });
});

scene('check', (t, c) => {
  heading('Is it right?'); road(1, 1, flash(c('parts')));
  const bad = c('wrong') >= 0, a = rise(c('parts')), ty = bad ? 1 : rise(c('types'));
  // The outer call holds the inner one.
  withAlpha(a, () => {
    box(150, 330, 1620, 230, { stroke: COL.calc, width: 3.5 }); text('over_limit', 190, 372, { size: 32, mono: true, color: COL.calc });
    box(210, 405, 960, 130, { stroke: COL.calc, width: 3.5, fill: COL.raised }); text('position_value', 245, 437, { size: 30, mono: true, color: COL.calc });
    [['price', 260, 'f64'], [bad ? '"400"' : 'qty', 640, bad ? 'str' : 'f64']].forEach(([s, x, k], i) => {
      const w = bad && i === 1; box(x, 462, 350, 58, { r: 10, stroke: w ? COL.bad : COL.input, glow: w ? flash(c('wrong')) : 0, glowColor: COL.bad });
      text(s, x + 20, 492, { size: 30, mono: true, color: w ? COL.bad : COL.ink }); text(k, x + 330, 492, { size: 28, mono: true, align: 'right', color: w ? COL.bad : COL.good, alpha: ty });
    });
    text('f64', 1150, 437, { size: 28, mono: true, align: 'right', color: COL.good, alpha: ty });
    box(1230, 440, 440, 58, { r: 10, stroke: COL.input }); text('limit', 1250, 470, { size: 30, mono: true }); text('f64', 1650, 470, { size: 28, mono: true, align: 'right', color: COL.good, alpha: ty });
    text('bool', 1750, 372, { size: 28, mono: true, align: 'right', color: COL.good, alpha: ty });
  });
  withAlpha(rise(c('message')), () => {
    code(150, 610, 1620, [
      { s: 'this is `str`, and the parameter `qty` is `f64`', color: COL.bad },
      { s: '8 |     over_limit(position_value(price, "400"), limit)' },
      { s: '  |                                      ^^^^^', color: COL.bad },
      { s: '  = rule EXPR-5', color: c('rule') >= 0 ? COL.tick : COL.muted }], { size: 34, lh: 58 });
  });
});

scene('write', (t, c) => {
  heading('One line becomes C++'); road(2, 2, flash(c('target')));
  withAlpha(rise(c('line')), () => {
    hglCode(150, 330, 1620, [lineOf('fn position_value')], { size: 35 }); text('line 3', 1740, 296, { size: 28, align: 'right', color: c('mark') >= 0 ? COL.tick : COL.muted });
    arrow(960, 465, 960, 525, { color: COL.tick, p: rise(c('line'), 0.5) });
  });
  withAlpha(rise(c('line'), 0.8), () => code(150, 545, 1620, CPP.map((s, i) => ({ s, color: i === 2 ? (c('mark') >= 0 ? COL.tick : COL.muted) : COL.ink })),
    { size: 34, lh: 58, active: c('mark') >= 0 ? 2 : c('out') >= 0 ? 3 : c('node') >= 0 ? 0 : null }));
});

scene('build', (t, c) => {
  heading('Into a program'); road(3, 3, flash(c('link')));
  const files = ['the desk', 'core library', 'the test'];
  files.forEach((f, i) => {
    const y = 330 + i * 92, p = rise(c('compile'), i * 0.35);
    box(150, y, 330, 74, { r: 12, stroke: COL.calc }); text(f, 315, y + 38, { size: 31, align: 'center' });
    arrow(490, y + 37, 640, y + 37, { p, color: COL.tick });
    withAlpha(p, () => { box(650, y, 250, 74, { r: 12, fill: COL.raised, stroke: COL.tick }); text('01101001', 775, y + 38, { size: 28, mono: true, align: 'center', color: COL.muted }); });
    arrow(910, y + 37, 1230, 459, { p: rise(c('link'), 0.2), color: '#5b7089' });
  });
  withAlpha(rise(c('link')), () => { box(1240, 340, 450, 236, { r: 22, stroke: COL.good, width: 5, fill: COL.raised, glow: flash(c('link') - 0.8), glowColor: COL.good });
    text('one program', 1465, 400, { size: 38, weight: 600, align: 'center', color: COL.good }); box(1290, 450, 350, 88, { r: 12 }); text('HGraph engine', 1465, 495, { size: 32, align: 'center', color: COL.muted }); });
  [['first', 'first run', 73, '73 s'], ['edit', 'one line changed', 9, '9 s'], ['same', 'nothing changed', 0.5, '0.5 s']].forEach(([cue, l, v, s], i) => {
    const y = 690 + i * 82, w = Math.max(6, v / 73 * 1050) * rise(c(cue), 0.1, 0.9);
    withAlpha(rise(c(cue)), () => { text(l, 490, y, { size: 33, align: 'right', color: COL.muted }); box(520, y - 26, Math.max(6, w), 52, { r: 6, fill: COL.tick, stroke: null }); text(s, 545 + w, y, { size: 36, weight: 600 }); });
  });
});

scene('start', (t, c) => {
  heading('The program starts'); road(4);
  const w = c('wire'), k = c('tick');
  const run = k >= 0 ? k % 3.2 : -1, n = k >= 0 ? Math.floor(k / 3.2) : -1, price = n < 0 ? '' : n % 2 ? '13' : '12';
  const pulse = (d) => run < 0 ? -1 : (run - d) / 0.7, lit = d => run < 0 ? 0 : flash(run - d);
  edge(G.price, G.value, { drawn: rise(w, 1.6), toDy: -22, pulse: pulse(0.2) });
  edge(G.qty, G.value, { drawn: rise(w, 1.9), toDy: 22 });
  edge(G.value, G.limit, { drawn: rise(w, 2.6), pulse: pulse(1.1) });
  const V = Number(price) * 400, done = run >= 0.9, done2 = run >= 1.8, old = n > 0 ? (n % 2 ? 4800 : 5200) : null;
  node(G.price, { alpha: rise(w), value: price, glow: lit(0) }); node(G.qty, { alpha: rise(w, 0.4), value: n < 0 ? '' : '400' });
  node(G.value, { alpha: rise(w, 0.8), value: n < 0 ? '' : done ? num(V) : old ? num(old) : '', glow: lit(0.9) });
  const v = done2 ? V : old; node(G.limit, { alpha: rise(w, 1.2), value: v ? (v > 5000 ? 'true' : 'false') : '', valueColor: v > 5000 ? COL.bad : COL.ink, glow: lit(1.8) });
  text(k >= 0 ? 'only ticks move' : 'put together once', 1500, 850, { size: 36, color: k >= 0 ? COL.tick : COL.muted, align: 'center', alpha: k >= 0 ? rise(k) : rise(c('once')) });
});

scene('target', (t, c) => {
  heading('Another engine');
  const y = 540, f = rise(c('fork'));
  [['text', 330], ['check', 750]].forEach(([s, x], i) => { if (i) arrow(465, y, 610, y, { color: COL.tick }); box(x - 125, y - 45, 250, 90, { r: 45, stroke: COL.tick, width: 4, glow: i ? flash(c('fork')) : flash(c('text2')) }); text(s, x, y, { size: 36, weight: 600, align: 'center' }); });
  text('knows nothing of the engine', 540, 655, { size: 32, color: COL.muted, align: 'center', alpha: f });
  const h = rise(c('hgraph')), r = rise(c('rust'));
  arrow(890, 520, 1180, 400, { color: COL.tick, p: h }); arrow(890, 560, 1180, 700, { p: r });
  withAlpha(h, () => { box(1200, 320, 520, 150, { stroke: COL.good, width: 4, glow: flash(c('hgraph')), glowColor: COL.good }); text('HGraph', 1460, 372, { size: 42, weight: 600, align: 'center', color: COL.good }); text('C++', 1460, 426, { size: 32, align: 'center', color: COL.muted }); });
  withAlpha(r, () => { box(1200, 630, 520, 150, { stroke: COL.muted, dash: [14, 11], width: 4 }); text('a second engine', 1460, 682, { size: 42, weight: 600, align: 'center', color: COL.muted }); text('Rust, being built', 1460, 736, { size: 32, align: 'center', color: COL.muted }); });
});

scene('daily', (t, c) => {
  heading('Where you see it');
  withAlpha(rise(c('cmd')), () => box(110, 210, 760, 560, { fill: '#0c1118', stroke: '#4b5f78', width: 4, r: 20 }));
  [['c1', 'hgl check .', 'types, no program'], ['c2', 'hgl test .', 'builds, runs the tests'], ['c3', 'hgl run .', 'starts an application']].forEach(([cue, s, n], i) => withAlpha(rise(c(cue)), () => {
    text('$ ' + s, 160, 300 + i * 160, { size: 42, mono: true, color: COL.ink }); text(n, 200, 360 + i * 160, { size: 32, color: COL.muted });
  }));
  withAlpha(rise(c('editor')), () => {
    const src = FILES['desk.hgl'], i = src.findIndex(l => l.startsWith('test '));
    box(930, 210, 880, 560, { stroke: '#4b5f78', width: 4, r: 20 }); text('desk.hgl', 970, 252, { size: 28, color: COL.muted });
    const wrap = ['test alarm_rings {', '    assert eval alarm{limit: 5000.0}(', '        price: [12.0, 13.0],', '        qty: [400.0, _],', '    ) == [false, true]', '}'];
    wrap.forEach((l, k) => hglLine(l, 1040, 340 + k * 60, 31));
    const g = flash(c('editor') - 1.2); ctx.save(); ctx.fillStyle = COL.good; ctx.shadowColor = COL.good; ctx.shadowBlur = 40 * g; ctx.beginPath(); ctx.moveTo(975, 322); ctx.lineTo(1008, 340); ctx.lineTo(975, 358); ctx.fill(); ctx.restore();
    text('✓ 1 passed', 1040, 725, { size: 32, color: COL.good, alpha: rise(c('editor'), 2) });
  });
});
