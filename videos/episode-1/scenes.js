// Episode 1. c(cue, ...) = seconds since the cue; at(cue, delay) = the cue as scene time (for track).

scene('sheet', (t, c, at) => {
  const out = rise(c('title'), -0.35, 0.4);
  withAlpha(1 - out, () => {
    const X = 480, Y = 190, RH = 130, CA = 380, CB = 330, hd = 64, enter = 1.5, ch = c('change');
    const a = rise(t, 0.1, 0.5);
    withAlpha(a, () => {
      ['A', 'B'].forEach((s, i) => { box(X + 70 + i * CA, Y, i ? CB : CA, hd, { r: 0, fill: COL.raised }); text(s, X + 70 + (i ? CA + CB / 2 : CA / 2), Y + hd / 2, { size: 30, color: COL.muted, align: 'center' }); });
      for (let r = 0; r < 3; r++) {
        box(X, Y + hd + r * RH, 70, RH, { r: 0, fill: COL.raised }); text(r + 1, X + 35, Y + hd + (r + .5) * RH, { size: 30, color: COL.muted, align: 'center' });
        box(X + 70, Y + hd + r * RH, CA, RH, { r: 0 }); box(X + 70 + CA, Y + hd + r * RH, CB, RH, { r: 0 });
      }
    });
    const cy = r => Y + hd + (r + .5) * RH, right = X + 70 + CA + CB;
    const price = ch < 0.3 ? '50' : ch < 0.6 ? '' : ch < 0.9 ? '5' : '52';
    const editing = ch > 0 && ch < enter, val = track(t, [[-1, '5,000'], [at('change', enter + 0.9), '5,200']]);
    [['Price', price, 0.0], ['Quantity', '100', 0.9], ['Value', val.v, 1.8]].forEach(([l, v, d], r) => {
      const p = rise(c('names'), d, 0.4);
      text(l, X + 100, cy(r), { size: 44, color: COL.muted, alpha: p });
      text(v + (editing && r === 0 ? '|' : ''), right - 30, cy(r), { size: 54, weight: 600, align: 'right', alpha: p });
    });
    const f = rise(c('formula'), 0.2, 0.5);
    text('= B1 × B2', right + 190, cy(2), { size: 44, mono: true, color: COL.calc, alpha: f });
    if (editing) box(right - CB, Y + hd, CB, RH, { r: 0, fill: null, stroke: COL.tick, width: 6 });
    if (val.v === '5,200') box(right - CB, Y + hd + 2 * RH, CB, RH, { r: 0, fill: null, stroke: COL.tick, width: 6, alpha: flash(val.age, 1.6) });
    const u = (ch - enter) / 0.9;
    if (u >= 0) withAlpha(u < 1 ? 1 : flash(val.age, 1.6), () => {
      const p = [[right, cy(0)], [right + 150, cy(0)], [right + 150, cy(2)], [right + 8, cy(2)]];
      ctx.strokeStyle = COL.tick; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 40; i++) ctx.lineTo(...bez(p, clamp(u) * i / 40)); ctx.stroke(); dot(...bez(p, clamp(u)));
    });
    text('You say what it is:', 480, 760, { size: 42, color: COL.muted, alpha: rise(c('what'), 0, .5) });
    text('value = price × quantity', 900, 760, { size: 44, weight: 600, color: COL.calc, alpha: rise(c('what'), 0, .5) });
    text('It works out when to calculate it.', 480, 836, { size: 42, color: COL.muted, alpha: rise(c('what'), 1.9, .5) });
  });
  withAlpha(rise(c('title'), 0.1, 0.6), () => {
    text('Programs that react', 960, 430, { size: 110, weight: 700, align: 'center' });
    text('functional reactive programming', 960, 570, { size: 58, color: COL.calc, align: 'center', alpha: rise(c('title'), 1.0, .6) });
    text('Episode 1', 960, 690, { size: 40, color: COL.muted, align: 'center' });
  });
});

scene('desk', (t, c) => {
  heading('A small trading desk');
  const g = k => Math.max(.3 * rise(c('three'), .3 + k * .3), rise(c(['value', 'average', 'alert'][k]), 0, .5)), p = rise(c('value'), 1.6, .5), a = g(1), al = g(2), x = 120, y = 190, rh = 126;
  deskScreen(x, y, 740, [
    { label: 'Price', value: '50', alpha: rise(t, .3, .5), glow: flash(c('price') - .5) },
    { label: 'Shares', value: '100', alpha: p }, { label: 'Value', value: c('value') > 3.4 ? '5,000' : '', alpha: g(0) },
    { label: 'Average of last 3', value: c('average') > 5.2 ? '48' : '', alpha: a }, { label: 'Alert', value: c('gap') > 1.2 ? 'quiet' : '', alpha: al },
  ], { rh, size: 54, alpha: rise(t, 0.2, .6) });
  const sum = (i, s, sub, q) => withAlpha(q, () => { const yy = y + 64 + (i + .5) * rh; text(s, 960, yy - (sub ? 20 : 0), { size: 44, weight: 500 }); if (sub) text(sub, 960, yy + 34, { size: 32, color: COL.muted }); });
  sum(2, '100 × 50 = 5,000', 'what our shares are worth', rise(c('value'), 3.4, .5));
  sum(3, '(46 + 48 + 50) ÷ 3 = 48', 'the last three prices', rise(c('average'), 3.0, .5));
  sum(4, '50 − 48 = 2', 'goes off when this is more than 3', rise(c('gap'), 0, .5));
});

const L_PRICE = 'when a price arrives:', L_TRADE = 'when we trade:';
const HANDLER = [L_PRICE, '    price = new price', '    update value', '    check alert', '    update average', '', L_TRADE, '    shares = shares + bought'];
const rowsOf = (p, s, v, a, al) => [{ label: 'Price', value: num(p) }, { label: 'Shares', value: num(s) }, { label: 'Value', value: num(v) }, { label: 'Average of 3', value: num(a) }, { label: 'Alert', ...alertRow(al) }];
const CX = 120, CY = 190, CW = 960, SX = 1180, SW = 620, SY = 190;

scene('callbacks', (t, c) => {
  heading('The usual way: callbacks');
  const when = [rise(t, .4), rise(c('store'), .6), rise(c('l1'), 0), rise(c('l2'), 0), rise(c('l3'), 0), 1, rise(c('trade'), 0), rise(c('trade'), 1.1)];
  code(CX, CY, CW, HANDLER.map((s, i) => ({ s, alpha: when[i], color: s.startsWith('when') ? COL.calc : COL.ink })), { title: 'made-up code' });
  deskScreen(SX, SY, SW, rowsOf(50, 100, 5000, 48, false));
  ['a forgotten update', 'the wrong order', 'a half-updated view'].forEach((s, i) => {
    const x = 120 + i * 570; withAlpha(rise(c('short'), .7 + i * .3, .4), () => { box(x, 840, 540, 90, { stroke: COL.bad }); text(i + 1, x + 34, 885, { size: 40, weight: 700, color: COL.bad }); text(s, x + 84, 885, { size: 40, max: 440 }); });
  });
});

scene('forgotten', (t, c) => {
  heading('1   A forgotten update');
  const b = c('buy'), sh = b > 2.8 ? 120 : 100, bad = rise(c('still'), .3), who = rise(c('who'), .5), rep = rise(c('crash'), 2.8);
  const lines = HANDLER.map((s, i) => ({ s, color: s.startsWith('when') ? COL.calc : COL.ink, alpha: i < 5 ? mix(.45, 1, rep) : 1 }));
  lines[2].note = '← repairs it, by luck'; lines[2].noteColor = COL.tick; lines[2].noteAlpha = rep;
  lines.push({ s: '    update value', color: COL.bad, alpha: who, note: '← missing' });
  code(CX, CY, CW, lines, { active: b > 0.8 ? 7 : null, activeAlpha: rise(b, .8, .3) * (1 - rep), title: 'made-up code' });
  const rows = rowsOf(50, sh, 5000, 48, false);
  rows[1].glow = b > 2.8 ? flash(b - 2.8, 1.5) : 0; if (bad > .5) rows[2].border = COL.bad;
  deskScreen(SX, SY, SW, rows);
  withAlpha(rise(c('still'), 2.8, .5), () => { text('120 × 50 = 6,000', SX + SW / 2, 850, { size: 50, weight: 600, align: 'center' }); text('the screen says 5,000', SX + SW / 2, 912, { size: 36, color: COL.bad, align: 'center' }); });
});

scene('order', (t, c, at) => {
  heading('2   The wrong order');
  const price = track(t, [[0, 50], [at('back', 3.2), 52]]), val = track(t, [[0, 5000], [at('val', .6), 5200]]);
  const al = track(t, [[0, false], [at('alarm', .9), true]]), avg = track(t, [[0, 48], [at('avg', 1.0), 50]]);
  const act = track(t, [[0, null], [at('back', 2.8), 1], [at('val', 0), 2], [at('check', 0), 3], [at('avg', 0), 4], [at('swap', 0), null]]).v;
  const sw = rise(c('swap'), .5, .9), add = rise(c('add'), .3, .5);
  const lines = HANDLER.slice(0, 5).map(s => ({ s, color: s.startsWith('when') ? COL.calc : COL.ink }));
  lines[3].dy = sw; lines[4].dy = -sw;
  lines.push({ s: '    update something new', color: COL.tick, alpha: add, note: '← before or after?', noteColor: COL.tick });
  code(CX, CY, CW, lines, { active: act, title: 'made-up code' });
  const stale = c('sum') > 2.0 && avg.v === 48, rows = rowsOf(price.v, 100, val.v, avg.v, al.v);
  rows[0].glow = price.v === 52 ? flash(price.age) : 0; rows[2].glow = val.v === 5200 ? flash(val.age) : 0; rows[3].glow = avg.v === 50 ? flash(avg.age) : 0;
  if (stale) { rows[3].border = COL.bad; rows[3].old = 'old'; } if (al.v) { rows[4].glow = flash(al.age, 1.6); rows[4].glowColor = COL.bad; if (c('gap') > 1.4) rows[4].old = 'false'; }
  deskScreen(SX, SY, SW, rows);
  const s1 = rise(c('sum'), 2.6) * (1 - rise(c('avg'), .8, .3)), s2 = rise(c('gap'), 0);
  withAlpha(s1, () => { text('What the alert saw', 120, 745, { size: 36, color: COL.muted }); text('52 − 48 = 4', 120, 815, { size: 60, weight: 600 }); text('more than 3: alarm', 490, 818, { size: 42, color: COL.bad }); });
  withAlpha(s2, () => { text('What was true', 120, 745, { size: 36, color: COL.muted }); text('52 − 50 = 2', 120, 815, { size: 60, weight: 600 }); text('no reason for an alarm', 490, 818, { size: 42, color: COL.good }); });
});

scene('half', (t, c) => {
  heading('3   A half-updated view');
  const Y = 260, W = 500, X = [120, 710, 1300], ap = [rise(t, .2), rise(c('slow'), .8), rise(c('true'), .3)];
  [['before', 50, 5000], ['in between', 52, 5000], ['after', 52, 5200]].forEach(([l, p, v], i) => withAlpha(ap[i], () => {
    const mid = i === 1;
    text(l, X[i] + W / 2, Y - 45, { size: 42, weight: 600, align: 'center', color: mid ? COL.tick : COL.muted });
    const rows = rowsOf(p, 100, v, 0, false).slice(0, 3);
    if (mid) { rows[0].glow = flash(c('s1'), 1); rows[1].glow = flash(c('s2'), 1); rows[2].glow = flash(c('s3'), 1.2); if (c('true') > 0.2) rows[2].border = COL.bad; }
    deskScreen(X[i], Y, W, rows, { rh: 112, size: 52 });
    const q = mid ? rise(c('true'), .2) : rise(c('true'), 1.0), yy = Y + 470;
    text(`100 × ${p} ${mid ? 'is not' : '='} ${num(v)}`, X[i] + W / 2, yy, { size: 44, weight: 500, align: 'center', alpha: q });
    text(mid ? 'never true' : 'true', X[i] + W / 2, yy + 58, { size: 42, weight: 600, align: 'center', color: mid ? COL.bad : COL.good, alpha: q });
  }));
  const b = rise(c('read'), .1);
  withAlpha(b, () => { box(610, 860, 700, 84, { stroke: COL.tick }); text('another part of the program reads this', 960, 902, { size: 35, align: 'center', max: 670 }); arrow(960, 858, 960, 820, { color: COL.tick }); });
});

scene('turn', (t, c, at) => {
  const o = c('box') < -.05 ? 1 : 0; // a plain cut
  withAlpha(o, () => {
    code(200, 300, 720, ['1  price = new price', '2  update value', '3  check alert', '4  update average'].map((s, i) => ({ s, alpha: rise(t, .2 + i * .15) })), { lh: 84, size: 42, active: c('steps') > .2 && c('steps') < 2.6 ? Math.min(3, Math.floor((c('steps') - .2) / .6)) : null });
    text('what to do', 560, 740, { size: 44, color: COL.muted, align: 'center', alpha: rise(c('steps'), .4) });
    const q = rise(c('nowhere'), .2), z = rise(c('defs'), 0);
    withAlpha(q, () => { box(1040, 300, 680, 386, { dash: z > .5 ? null : [14, 12], stroke: z > .5 ? COL.calc : COL.line }); text('what depends on what', 1380, 740, { size: 44, color: z > .5 ? COL.calc : COL.muted, align: 'center' }); });
    text('?', 1380, 493, { size: 170, weight: 600, color: COL.line, align: 'center', alpha: q * (1 - z) });
    ['value  =  price × shares', 'average  =  mean of the last 3', 'alert  =  price − average > 3'].forEach((s, i) => text(s, 1090, 390 + i * 100, { size: 40, weight: 500, alpha: rise(c('defs'), .1 + i * .35), max: 610 }));
  });
  withAlpha(1 - o, () => {
    heading('Values over time');
    const X = 420, W = 960, H = 100, b = c('box'), T = [.04, .2, .55, .78];
    // price: one step for each number as it is spoken
    const say = track(t, [[0, 0], [at('p1'), T[0] + .06], [at('p2'), T[1] + .1], [at('p3'), T[2] + .1], [at('p4'), 1]]);
    const prev = [0, T[0] + .06, T[1] + .1, T[2] + .1, 1]; const k = prev.indexOf(say.v), up = k ? mix(prev[k - 1], say.v, rise(say.age, 0, .5)) : 0;
    const lanes = [['price', COL.input, [46, 48, 50, 52].map((v, i) => [T[i], .15 + i * .22, String(v)]), 1, up],
      ['value', COL.calc, [4600, 4800, 5000, 5200].map((v, i) => [T[i], .15 + i * .22, num(v)]), rise(c('others'), .2), rise(c('others'), .5, 1.2)],
      ['average', COL.calc, [[T[2], .3, '48'], [T[3], .55, '50']], rise(c('oavg'), .2), rise(c('oavg'), .4, 1)],
      ['alert', COL.calc, [[T[2], .3, 'quiet'], [T[3], .3, 'quiet']], rise(c('oal'), 0), rise(c('oal'), .2, 1)]];
    const y = i => 215 + i * 178;
    lanes.forEach(([l, col, pts, a, u], i) => withAlpha(a, () => { text(l, 370, y(i) + 60, { size: 44, weight: 600, color: col, align: 'right' }); stepLine(X, y(i), W, H, pts, { color: col, upto: u }); }));
    text('time →', X + W, 905, { size: 34, color: COL.muted, align: 'right', alpha: rise(b, .4) });
    const tk = c('tick'); if (tk > 0) T.forEach((u, i) => { const a = rise(tk, .2 + i * .45, .25) * (i === 3 ? 1 : 1 - .75 * rise(tk, .7 + i * .45, .5)); withAlpha(a, () => { ctx.strokeStyle = COL.tick; ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(X + u * W, 190); ctx.lineTo(X + u * W, 860); ctx.stroke(); ctx.setLineDash([]); }); });
    text('a tick', X + T[3] * W, 895, { size: 38, weight: 600, color: COL.tick, align: 'center', alpha: rise(tk, 1.6) });
    withAlpha(rise(c('fn'), .8), () => {
      const bx = 1470, bw = 340, by = 330, bh = 96, mx = bx + bw / 2;
      ctx.strokeStyle = '#5b7089'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X + W + 14, 250); ctx.lineTo(mx, 250); ctx.lineTo(mx, by - 20); ctx.stroke(); arrow(mx, by - 25, mx, by);
      box(bx, by, bw, bh, { fill: COL.raised, stroke: COL.calc, width: 3.5 }); text('price × shares', mx, by + bh / 2, { size: 40, weight: 500, align: 'center', max: bw - 30 });
      ctx.strokeStyle = '#5b7089'; ctx.beginPath(); ctx.moveTo(mx, by + bh); ctx.lineTo(mx, 470); ctx.lineTo(X + W + 40, 470); ctx.stroke(); arrow(X + W + 45, 470, X + W + 14, 470);
      text('a function', mx, 525, { size: 34, color: COL.muted, align: 'center' });
    });
  });
});

const G = { price: { x: 280, y: 400, label: 'price', kind: 'input' }, shares: { x: 280, y: 760, label: 'shares', kind: 'input' },
  avg: { x: 700, y: 520, label: 'average of 3', kind: 'calc' }, val: { x: 700, y: 760, label: 'value', kind: 'calc' }, alert: { x: 1130, y: 330, label: 'alert', kind: 'calc' } };
const E = [['price', 'val', { fromDy: 24, toDy: -24 }], ['shares', 'val', { toDy: 14 }], ['price', 'avg', { fromDy: 6 }], ['price', 'alert', { fromDy: -20, toDy: -20 }], ['avg', 'alert', { toDy: 24 }]];

scene('graph', (t, c) => {
  heading('The graph');
  const n = { price: rise(c('inputs'), .1), shares: rise(c('inputs'), .7), val: rise(c('gvalue'), 0), avg: rise(c('gavg'), 0), alert: rise(c('galert'), 0) };
  const d = [rise(c('gvalue'), .4), rise(c('gvalue'), .7), rise(c('gavg'), .4), rise(c('galert'), .5), rise(c('galert'), .9)];
  const w = c('arrow');
  E.forEach(([a, b, o], i) => { const u = (w - .3 - i * .28) / .8; edge(G[a], G[b], { ...o, drawn: d[i], live: w > 0 && u > 0 ? 1 - rise(u, 1, .8) : 0 }); });
  for (const k in G) node(G[k], { alpha: Math.max(.22 * rise(t, .1), n[k]) });
  [['value', 'price × shares', 'gvalue'], ['average', 'mean of the last 3 prices', 'gavg'], ['alert', 'price − average > 3', 'galert']].forEach(([l, s, q], i) => withAlpha(rise(c(q), .5), () => {
    const y = 330 + i * 185; box(1370, y - 60, 480, 145, { glow: flash(c('once') - .2 - i * .25, 1.4) }); text(l + ' =', 1398, y - 18, { size: 34, weight: 600, color: COL.calc }); text(s, 1398, y + 40, { size: 35, max: 435 });
  }));
});

// One tick through the graph. t0..: when each thing happens, in scene time.
scene('step', (t, c, at) => {
  heading('One change, one step');
  const T1 = at('watch', 1.2), V1 = at('mid', 1.0), A1 = at('midavg', 1.3), L1 = at('run', .9), F1 = at('flip', .6);
  const T2 = at('next', .9), V2 = at('next2', .5), A2 = at('next2', 1.4), L2 = at('next3', .9), F2 = at('next3', 3.0);
  const T3 = at('shares', 1.0), V3 = at('shares', 2.6), F3 = at('shares', 3.8);
  const price = track(t, [[-1, 50], [T1, 52], [T2, 57]]), shares = track(t, [[-1, 100], [T3, 120]]);
  const val = track(t, [[-1, 5000], [V1, 5200], [V2, 5700], [V3, 6840]]), avg = track(t, [[-1, 48], [A1, 50], [A2, 53]]), al = track(t, [[-1, false], [L1, false], [L2, true]]);
  const run = [[T1, V1, A1, L1, F1], [T2, V2, A2, L2, F2]];
  const third = rise(t - T3, -.3, .5) * (1 - rise(c('caution'), 0, .5));
  // pulses: each arrives just before its node changes; the price waits at the alert for the average
  E.forEach(([a, b, o], i) => {
    let pulse = -1, live = 0;
    for (const [T, V, A, L, F] of run) {
      const [s, e] = [[T + .3, V], null, [T + .3, A], [T + .3, T + 1.5], [A + .3, L]][i] || [9e9, 9e9];
      const s2 = i === 2 ? Math.max(T + .3, A - 1.2) : i === 0 ? Math.max(T + .3, V - 1.2) : i === 4 ? Math.max(A + .2, L - 1.2) : s;
      if (t >= s2 && t < F + .8) { pulse = (t - s2) / (e - s2); live = 1 - rise(t, F, .8); if (i === 3 && t < L) pulse = Math.min(pulse, 1); }
    }
    if (i === 1 && t >= T3 + .2 && t < F3 + .8) { pulse = (t - T3 - .2) / (V3 - T3 - .2); live = 1 - rise(t, F3, .8); }
    if (pulse > 1) edge(G[a], G[b], { ...o, live }); else edge(G[a], G[b], { ...o, pulse, live, dim: i === 1 ? 0 : third });
  });
  const wait = rise(c('mid'), .2) * (1 - rise(t, L1 - .1, .2)), gap = t >= L2 ? ['57 − 53 = 4', COL.bad] : t >= L1 && t < T2 ? ['52 − 50 = 2', COL.muted] : t < T1 ? ['50 − 48 = 2', COL.muted] : [wait > .5 ? 'waits for the average' : '', COL.tick];
  const gl = (x, first) => x.age < 90 && x.age > 0 ? flash(x.age, 1.4) : 0;
  node(G.price, { value: num(price.v), glow: gl(price), dim: third }); node(G.shares, { value: num(shares.v), glow: gl(shares) });
  node(G.val, { value: num(val.v), glow: gl(val) }); node(G.avg, { value: num(avg.v), glow: gl(avg), dim: third });
  node(G.alert, { value: al.v ? 'ALARM' : 'quiet', valueColor: al.v ? COL.bad : COL.ink, glow: gl(al), waiting: wait, note: gap[0], noteColor: gap[1], dim: third });
  // the screen changes only when the step is over
  const f = track(t, [[-1, [50, 100, 5000, 48, false]], [F1, [52, 100, 5200, 50, false]], [F2, [57, 100, 5700, 53, true]], [F3, [57, 120, 6840, 53, true]]]);
  const busy = [[T1, F1], [T2, F2], [T3, F3]].some(([a, b]) => t >= a && t < b);
  const rows = rowsOf(...f.v); rows[3].label = 'Average'; deskScreen(1385, 235, 440, rows, { rh: 100, size: 44, alpha: rise(t, 0, .5), glow: f.age < 90 ? flash(f.age, 1.5) : 0, title: 'the screen' });
  text(busy ? 'still shows the old view' : f.age < 3 ? 'all at once' : '', 1605, 870, { size: 34, weight: 500, align: 'center', color: busy ? COL.muted : COL.tick });
  const s = rise(c('single'), .2, .6) * (1 - rise(c('next'), -.2, .4));
  withAlpha(s, () => { box(105, 195, 1210, 690, { fill: null, stroke: COL.tick, r: 34, width: 4 }); text('one step', 710, 925, { size: 40, weight: 600, color: COL.tick, align: 'center' }); });
  text('glitch-free: no half-updated view', 710, 925, { size: 40, weight: 600, color: COL.tick, align: 'center', alpha: rise(c('free'), 0) });
});

scene('pure', (t, c) => {
  heading('Pure functions');
  const one = 1 - rise(c('test'), -.4, .4);
  withAlpha(one, () => {
    const m = rise(c('memory'), -.2, .5), y = mix(480, 380, m), p = c('pure');
    withAlpha(1 - m, () => {
      const u = p > .2 ? ((p - .2) % 1.6) / 1.6 : 1, run = p > .2 && p < 5;
      [['price', '52', -80], ['shares', '100', 80]].forEach(([l, v, d]) => { text(l, 330, y + d, { size: 38, color: COL.input, align: 'right' }); text(v, 470, y + d, { size: 58, weight: 600, align: 'right' }); arrow(500, y + d, 690, y + d * .5); if (run && u < .4) dot(mix(500, 690, u / .4), mix(y + d, y + d * .5, u / .4)); });
      box(700, y - 120, 460, 240, { fill: COL.raised, stroke: COL.calc, width: 4, glow: run ? flash((u - .4) * 1.6, .5) * (u > .4 ? 1 : 0) : 0 }); text('price × shares', 930, y, { size: 48, weight: 600, align: 'center' });
      arrow(1170, y, 1360, y); if (run && u > .55 && u < .95) dot(mix(1170, 1360, (u - .55) / .4), y); text('5,200', 1390, y, { size: 72, weight: 600 });
      text('same input, same output', 930, y + 225, { size: 46, color: COL.calc, align: 'center', alpha: rise(p, .8) });
      text('nothing else is touched', 930, y + 295, { size: 46, color: COL.muted, align: 'center', alpha: rise(c('touch'), 0) });
    });
    withAlpha(m, () => {
      text('price', 330, y, { size: 38, color: COL.input, align: 'right' }); text('52', 470, y, { size: 58, weight: 600, align: 'right' }); arrow(500, y, 690, y);
      box(700, y - 90, 460, 180, { fill: COL.raised, stroke: COL.calc, width: 4 }); text('average of 3', 930, y, { size: 48, weight: 600, align: 'center' }); arrow(1170, y, 1360, y); text('50', 1390, y, { size: 72, weight: 600 });
      arrow(930, y + 92, 930, y + 160, { color: COL.tick, p: rise(c('memory'), 1.0) });
      ['48', '50', '52'].forEach((s, i) => withAlpha(rise(c('memory'), 1.4 + i * .35), () => { box(705 + i * 155, y + 170, 140, 110, { stroke: COL.tick }); text(s, 775 + i * 155, y + 225, { size: 50, weight: 600, align: 'center' }); }));
      text('its memory: kept by the graph', 930, y + 335, { size: 42, color: COL.tick, align: 'center', alpha: rise(c('kept'), .2) });
    });
  });
  withAlpha(1 - one, () => {
    const D = [[46, '', '–'], [48, '', '–'], [50, 48, 'quiet'], [52, 50, 'quiet'], [57, 53, 'ALARM']], X = 210, W = 1500, Y = 280, RH = 104, q = c('test'), r = c('replay');
    const cx = [330, 720, 1130, 1540]; ['price in', 'average', 'alert out', 'as expected'].forEach((s, i) => text(s, cx[i], 235, { size: 36, color: i ? COL.muted : COL.input, align: 'center' }));
    const wipe = rise(r, .2, .4);
    D.forEach(([p, a, l], i) => {
      const y = Y + i * RH, k = r > .6 ? r - 1.2 - i * .28 : c('out') - .1 - i * .35, seen = rise(k, 0, .3) * (r > 0 && r < .6 ? 1 - wipe : 1);
      box(X, y, W, RH - 12, { alpha: rise(q, .3 + i * .08), glow: k > 0 ? flash(k, .5) : 0 });
      const yy = y + (RH - 12) / 2; text(p, cx[0], yy, { size: 50, weight: 600, align: 'center', alpha: rise(q, .9 + i * .15) });
      text(a === '' ? '–' : a, cx[1], yy, { size: 50, align: 'center', alpha: seen, color: a === '' ? COL.muted : COL.ink }); text(l, cx[2], yy, { size: 46, weight: 600, align: 'center', color: l === 'ALARM' ? COL.bad : l === '–' ? COL.muted : COL.ink, alpha: seen });
      withAlpha(seen, () => { ctx.strokeStyle = COL.good; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx[3] - 22, yy + 2); ctx.lineTo(cx[3] - 6, yy + 18); ctx.lineTo(cx[3] + 24, yy - 18); ctx.stroke(); });
    });
    text(r > .3 ? "yesterday's prices, run again: the same answers" : 'no screen, no network, no waiting', 960, 860, { size: 44, weight: 500, align: 'center', color: r > .3 ? COL.tick : COL.muted, alpha: r > .3 ? rise(r, .4) : rise(c('no'), .1) * (1 - rise(r, 0, .25)) });
  });
});

scene('honest', (t, c) => {
  const cards = 1 - rise(c('smooth'), -.4, .4);
  withAlpha(cards, () => {
    heading('Limits');
    const pill = (l, x, y, w, col, o = {}) => { box(x - w / 2, y - 40, w, 80, { fill: COL.raised, stroke: col, width: 3.5, ...o }); text(l, x, y, { size: 32, weight: 500, color: col, align: 'center' }); };
    [['circle', 'A value that uses itself', 'needs a delay of one step'], ['slowfn', 'A slow function', 'holds up the whole step'], ['world', 'The edge of the program', 'what is sent stays sent']].forEach(([k, a, b], i) => {
      const x = 120 + i * 570, y = 200, k0 = c(k), p = rise(k0, 0), cx = x + 270;
      box(x, y, 540, 640, { alpha: Math.max(.35 * rise(t, .1), p) });
      withAlpha(p, () => {
        text(a, cx, y + 490, { size: 40, weight: 600, align: 'center', max: 510 }); text(b, cx, y + 555, { size: 34, color: COL.muted, align: 'center', max: 510 });
        if (i === 0) { // a loop: value -> delay -> value
          const L = cx - 150, R = cx + 150, T = y + 130, B = y + 320, u = ((k0 - .8) / 2.4) % 1;
          ctx.strokeStyle = '#5b7089'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(L, T, R - L, B - T, 40); ctx.stroke();
          if (k0 > .8) { const P = [[cx, T], [R, T], [R, B], [cx, B], [L, B], [L, T], [cx, T]], D = [150, 190, 150, 150, 190, 150]; let d = u * 980, j = 0; while (d > D[j]) d -= D[j++]; dot(mix(P[j][0], P[j + 1][0], d / D[j]), mix(P[j][1], P[j + 1][1], d / D[j])); }
          pill('value', cx, T, 170, COL.calc); pill('one step later', cx, B, 236, COL.tick);
        }
        if (i === 1) { const u = clamp((k0 - .3) / 2.4); [[0, .22], [1, .95], [2, .22]].forEach(([j, f]) => { const by = y + 105 + j * 85; box(x + 50, by, 440, 50, { r: 10, fill: '#223042', stroke: null }); const w = 440 * Math.min(f, u); if (w > 20) box(x + 50, by, w, 50, { r: 10, fill: j === 1 ? COL.tick : COL.calc, stroke: null }); }); text(u < .95 ? 'the others wait' : 'the step ends', cx, y + 385, { size: 32, align: 'center', color: COL.muted }); }
        if (i === 2) { const u = rise(c('sent'), 0, 1.4); pill('graph', x + 125, y + 215, 170, COL.calc);
          ctx.strokeStyle = COL.muted; ctx.lineWidth = 4; ctx.setLineDash([12, 11]); ctx.beginPath(); ctx.moveTo(x + 250, y + 90); ctx.lineTo(x + 250, y + 340); ctx.stroke(); ctx.setLineDash([]);
          text('outside', x + 395, y + 110, { size: 32, color: COL.muted, align: 'center' }); if (u > 0) { arrow(x + 214, y + 215, mix(x + 240, x + 320, u), y + 215, { color: COL.tick }); pill('order', mix(x + 330, x + 410, u), y + 215, 150, COL.tick, { alpha: u }); } }
      });
    });
  });
  withAlpha(1 - cards, () => {
    heading('Smooth, or in ticks');
    const f = u => .5 + .3 * Math.sin(u * 5.2 - .6) + .12 * Math.sin(u * 11), Y = 280, H = 380, W = 760, X = [130, 1030];
    const p = rise(c('smooth'), .6, 5), q = rise(c('steps'), .2, 3);
    [0, 1].forEach(i => withAlpha(i ? rise(c('steps'), 0) : 1, () => box(X[i], Y - 40, W, H + 80)));
    ctx.save(); ctx.strokeStyle = COL.muted; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i <= 200 * p; i++) ctx.lineTo(X[0] + 40 + i / 200 * (W - 80), Y + H - f(i / 200) * H); ctx.stroke(); ctx.restore();
    text('smooth: a value at every instant', X[0] + W / 2, 780, { size: 42, align: 'center', color: COL.muted }); text('animation, 1997', X[0] + W / 2, 840, { size: 34, align: 'center', color: COL.muted });
    withAlpha(rise(c('steps'), 0), () => { stepLine(X[1] + 40, Y, W - 80, H, [0.02, .17, .24, .45, .6, .68, .86].map(u => [u, f(u), '']), { color: COL.input, upto: q }); text('in ticks: a value from change to change', X[1] + W / 2, 780, { size: 38, align: 'center', color: COL.input, max: W }); text('what this series uses', X[1] + W / 2, 840, { size: 34, align: 'center', color: COL.muted }); });
  });
});

scene('hgl', (t, c) => {
  const end = rise(c('episode'), -.1, .5), h = rise(c('hgl'), -.3, .4);
  withAlpha((1 - h), () => {
    text('Say what depends on what.', 960, 420, { size: 76, weight: 600, align: 'center', color: COL.calc, alpha: rise(t, .2) });
    text('Let the program work out when.', 960, 550, { size: 64, align: 'center', alpha: rise(c('when'), 0) });
  });
  withAlpha(h * (1 - end), () => {
    text('HGL', 960, 240, { size: 150, weight: 700, align: 'center' });
    ['values over time', 'functions between them', 'a graph that runs in steps'].forEach((s, i) => withAlpha(rise(c('h' + (i + 1)), 0), () => { const x = 120 + i * 570; box(x, 400, 540, 120, { stroke: i ? COL.calc : COL.input }); text(s, x + 270, 460, { size: 40, align: 'center', max: 510 }); }));
    withAlpha(rise(c('line'), 0), () => { box(120, 610, 1680, 150, { glow: flash(c('line') - .2, 1.4) }); text('const fn worth(price: f64, shares: i64) -> f64 => price * shares', 960, 685, { size: 41, mono: true, align: 'center', max: 1640 }); });
  });
  withAlpha(end, () => { text('Next: meet HGL', 960, 450, { size: 100, weight: 700, align: 'center' }); text('the same desk, as a real program', 960, 580, { size: 52, color: COL.calc, align: 'center' }); });
});
