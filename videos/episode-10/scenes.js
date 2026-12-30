// Episode 10. Refresh FILES with ../examples/embed.py after editing hgl/. The picture is the one of episode 9.
const FILES = {"desk_data.hgl": ["module desk_data", "", "# A feed: the desk's reference data.", "", "feed instruments() -> dict<str, i64>", "feed accounts() -> set<str>", "", "adaptor reference_data serves instruments, accounts {", "    instruments = lots()", "    accounts = books()", "}", "", "fn lots() -> dict<str, i64> {", "    yield 1us: {\"ACME\": 100, \"BOLT\": 10}", "    yield 3us: {\"CORE\": 50}", "}", "", "fn books() -> set<str> {", "    yield 1us: {\"alpha\", \"beta\"}", "}", "", "fn listed(open: bool) -> dict<str, i64> => if open { instruments() }", "", "fn lot_size(symbol: str) -> i64 => instruments()[symbol]", "", "test open_from_the_start {", "    bind reference_data", "    assert eval listed(open: [true])", "        == [_, {\"ACME\": 100, \"BOLT\": 10}, _, _, {\"CORE\": 50}]", "}", "", "test a_screen_opens_later {", "    bind reference_data", "    assert eval listed(open: [_, _, true])", "        == [_, _, {\"ACME\": 100, \"BOLT\": 10}, _, {\"CORE\": 50}]", "}", "", "test the_lot_size_of_one {", "    bind reference_data", "    assert eval lot_size(symbol: [_, _, \"BOLT\", _, _, \"CORE\"]) == [_, _, 10, _, _, 50]", "}", "", "test the_accounts {", "    bind reference_data", "    assert eval accounts() == [_, {\"alpha\", \"beta\"}]", "}", "", "# A publish: what each trader holds.", "", "struct Position {", "    instrument: str", "    qty: i64", "}", "", "publish holding(position: atomic<Position>)", "feed totals() -> dict<str, i64>", "", "adaptor position_desk serves holding, totals {", "    totals = sums_of(holding.position)", "}", "", "const fn sums_of(held: dict<requestor_id, Position>) -> dict<str, i64> {", "    var sums: dict<str, i64> = {:}", "    for trader, position in held {", "        let name = position.instrument", "        if get(sums, name) == null { sums[name] = 0 }", "        sums[name] += position.qty", "    }", "    return sums", "}", "", "fn trader(position: atomic<Position>) { holding(position) }", "", "fn trading(first: atomic<Position>, second: atomic<Position>) -> dict<str, i64> {", "    trader(first)", "    trader(second)", "    return totals()", "}", "", "const fn pos(instrument: str, qty: i64) -> Position => Position(instrument: instrument, qty: qty)", "", "test two_traders {", "    bind position_desk", "    assert eval trading(", "        first: [pos(\"ACME\", 100), _, pos(\"ACME\", 150)],", "        second: [_, pos(\"BOLT\", 20)],", "    ) == [{:}, {\"ACME\": 100}, {\"ACME\": 100, \"BOLT\": 20}, {\"ACME\": 150, \"BOLT\": 20}]", "}", "", "test equal_positions_stay_apart {", "    bind position_desk", "    assert eval trading(first: [pos(\"ACME\", 100)], second: [pos(\"ACME\", 100)])", "        == [{:}, {\"ACME\": 200}]", "}"]};

function excerpt(start, count) {
  const source = FILES['desk_data.hgl'];
  const index = source.findIndex(line => line.startsWith(start));
  if (index < 0) throw new Error('Missing HGL excerpt: ' + start);
  return source.slice(index, index + count).map(s => ({ s }));
}

// The one picture: screens, what they want, the adaptor, the prices, the exchange.
const Y = [178, 330, 482];
function screenAt(i, symbol, value, o = {}) {
  deskScreen(110, Y[i], 400, [{ label: symbol, value, glow: o.glow || 0, color: o.color }],
    { title: o.title || 'screen ' + (i + 1), rh: 60, size: 40, alpha: o.alpha ?? 1 });
}
function panel(x, y, w, h, title, rows, o = {}) {
  withAlpha(o.alpha ?? 1, () => {
    box(x, y, w, h, { fill: COL.raised, stroke: o.stroke || COL.input, width: 3.5, glow: o.glow || 0 });
    text(title, x + w / 2, y + 30, { size: 27, weight: 500, align: 'center', color: o.stroke || COL.input });
    rows.forEach((r, i) => withAlpha(r.alpha ?? 1, () => {
      const ry = y + 76 + i * 46;
      if (r.value === undefined) text(r.label, x + w / 2, ry, { size: 34, weight: 600, align: 'center', color: r.color || COL.ink });
      else {
        text(r.label, x + 22, ry, { size: r.small ? 25 : 30, color: r.color || COL.muted });
        text(r.value, x + w - 22, ry, { size: r.small ? 29 : 34, weight: 600, align: 'right', color: r.color || COL.ink });
      }
    }));
  });
}
function program(alpha, label = 'one program') {
  withAlpha(alpha, () => {
    box(85, 152, 1385, 500, { fill: null, stroke: COL.muted, dash: [10, 10], r: 26 });
    text(label, 1440, 625, { size: 28, color: COL.muted, align: 'right' });
  });
}
function adaptorBox(name, alpha, glow = 0, inside = '') {
  withAlpha(alpha, () => {
    box(1020, 220, 410, 350, { fill: COL.raised, stroke: COL.calc, width: 4, glow });
    text(name, 1225, 262, { size: 36, weight: 600, align: 'center', color: COL.calc });
    text('adaptor', 1225, 304, { size: 27, align: 'center', color: COL.muted });
    if (inside) { box(1080, 350, 290, 130, { stroke: COL.calc, width: 2.5 }); text(inside, 1225, 415, { size: 36, mono: true, align: 'center' }); }
  });
}
function exchangeBox(alpha, rows, glow = 0) { panel(1550, 270, 260, 260, 'exchange', rows, { alpha, glow, stroke: COL.muted }); }
const inFlow = (p, n = 3) => [[250, 235], [401, 280], [553, 325]].slice(0, n).forEach(([from, to]) => arrow(515, from, 618, to, { p, color: COL.input }));
const toAdaptor = (p) => arrow(904, 285, 1016, 285, { p, color: COL.input });
const fromExchange = (p) => arrow(1546, 400, 1434, 400, { p, color: COL.tick });
const toTable = (p) => arrow(1016, 530, 904, 530, { p, color: COL.tick });
const toScreens = (p, n = 3) => [[485, 275], [530, 426], [575, 578]].slice(0, n).forEach(([from, to]) => arrow(618, from, 515, to, { p, color: COL.tick }));
const wanted = (rows, o) => panel(622, 180, 280, 200, 'spot.keys', rows, o);
const table = (rows, o) => panel(622, 430, 280, 200, 'spot', rows, { stroke: COL.tick, ...o });
const PRICES = [['ACME', '50'], ['BOLT', '20'], ['CORE', '7']];
const quoteRows = (n = 3, coreAlpha = 1) => PRICES.slice(0, n).map(([label, value]) => ({ label, value, alpha: label === 'CORE' ? coreAlpha : 1 }));
const under = (lines, active, o = {}) => hglCode(110, 676, 1700, lines, { size: 31, lh: 42, active, ...o });

// A screen that shows a whole list.
function listScreen(i, rows, o = {}) {
  withAlpha(o.alpha ?? 1, () => deskScreen(110, [178, 410][i], 400, rows.map(([label, value, fresh]) => ({ label, value, color: fresh ? COL.tick : undefined })),
    { title: 'screen ' + (i + 1), rh: 48, size: 31, glow: o.glow || 0 }));
}
const LOTS = [['ACME', '100'], ['BOLT', '10'], ['CORE', '50']];
const listPanel = (rows, o) => panel(622, 250, 280, 230, 'instruments', rows.map(([label, value, fresh]) => ({ label, value, color: fresh ? COL.tick : undefined })), { stroke: COL.tick, ...o });
const holdingPanel = (rows, o) => panel(622, 180, 280, 200, 'holding.position', rows.map(([label, value]) => ({ label, value, small: true })), o);
const totalPanel = (rows, o) => panel(622, 430, 280, 200, 'totals', rows.map(([label, value]) => ({ label, value })), { stroke: COL.tick, ...o });
const positionScreen = (i, [instrument, qty], o) => screenAt(i, instrument || 'no position', qty || '', o);
// The desk's own screen: the totals for each instrument.
const totalsScreen = (rows, o = {}) => withAlpha(o.alpha ?? 1, () => deskScreen(110, Y[2] - 2, 400, (rows.length ? rows : [['no totals', '']]).map(([label, value]) => ({ label, value })), { title: 'desk', rh: 38, size: 29, glow: o.glow || 0 }));

scene('open', (t, c) => {
  heading('One way only');
  const feed = c('feed') >= 0, publish = c('publish') >= 0;
  deskScreen(200, 300, 420, [{ label: '', value: '' }], { title: 'a screen', rh: 120, size: 40 });
  box(1290, 290, 410, 230, { fill: COL.raised, stroke: COL.calc, width: 4 });
  text('adaptor', 1495, 405, { size: 44, weight: 600, align: 'center', color: COL.calc });
  const ask = publish ? 1 : 1 - rise(c('feed')), answer = publish ? 1 - rise(c('publish')) : 1;
  withAlpha(ask, () => { arrow(650, 350, 1270, 350, { p: 1, color: COL.input, width: 6 }); text('what I want', 960, 312, { size: 34, align: 'center', color: COL.input }); });
  withAlpha(answer, () => { arrow(1270, 465, 650, 465, { p: 1, color: COL.tick, width: 6 }); text('the answer', 960, 510, { size: 34, align: 'center', color: COL.tick }); });
  text(publish ? 'publish' : feed ? 'feed' : 'subscribe', 960, 720, { size: 72, weight: 600, align: 'center', mono: true });
});

scene('feed', (t, c) => {
  heading('What every screen needs');
  program(1);
  const read = c('adaptor') >= 3 ? LOTS.slice(0, 2) : [];
  listScreen(0, read, { glow: flash(c('adaptor') - 3) }); listScreen(1, read, { glow: flash(c('adaptor') - 3) });
  const adaptor = rise(c('adaptor'));
  listPanel(LOTS.slice(0, 2), { alpha: rise(c('need')), glow: flash(c('need')) });
  panel(622, 500, 280, 140, 'accounts', [{ label: 'alpha   beta' }], { stroke: COL.tick, alpha: rise(c('need'), 1.8), glow: flash(c('need') - 1.8) });
  adaptorBox('reference_data', adaptor, flash(c('adaptor')), 'lots');
  arrow(1016, 365, 904, 365, { p: rise(c('adaptor'), 0.8), color: COL.tick });
  arrow(1016, 545, 904, 545, { p: rise(c('adaptor'), 0.8), color: COL.tick });
  const p = rise(c('adaptor'), 2.2);
  arrow(618, 340, 515, 270, { p, color: COL.tick }); arrow(618, 390, 515, 500, { p, color: COL.tick });
  if (c('adaptor') >= 0) under(excerpt('adaptor reference_data', 4), c('who') >= 0 ? 0 : 1);
  else under(excerpt('feed instruments', 2), c('decl') >= 0 ? 0 : null);
});

scene('late', (t, c) => {
  heading('A screen opens later');
  program(1);
  const has = c('first') >= 0, open = c('open') >= 0, add = c('add') >= 0, travelled = c('delta') >= 0;
  const mark = travelled && c('delta') < 2.5;
  const rows = has ? LOTS.slice(0, 2) : [], full = [...LOTS.slice(0, 2), [...LOTS[2], mark]];
  listScreen(0, travelled ? full : rows, { glow: Math.max(flash(c('first')), flash(c('delta'))) });
  listScreen(1, travelled ? full : open ? rows : [], { alpha: rise(c('open')), glow: Math.max(flash(c('open')), flash(c('delta'))) });
  listPanel(add ? full : rows, { glow: Math.max(flash(c('first')), flash(c('add'))) });
  adaptorBox('reference_data', 1, flash(c('add')), 'lots');
  arrow(1016, 365, 904, 365, { p: 1, color: COL.tick });
  arrow(618, 340, 515, 270, { p: 1, color: COL.tick });
  arrow(618, 390, 515, 500, { p: rise(c('open')), color: COL.tick });
  if (c('trace') >= 0) under(excerpt('test a_screen_opens_later', 5), 3, { lh: 38, size: 29 });
  else under(excerpt('fn listed', 1), open && !add ? 0 : null);
});

scene('publish', (t, c) => {
  heading('What every trader tells');
  program(1);
  const s = rise(c('tell'));
  [0, 1].forEach(i => positionScreen(i, ['ACME', '100'], { title: 'trader ' + (i + 1), alpha: s, glow: flash(c('tell'), 0.4 * i) }));
  inFlow(rise(c('tell'), 0.8), 2);
  holdingPanel([['key 1', 'ACME 100'], ['key 2', 'ACME 100']], { alpha: rise(c('keys')), glow: Math.max(flash(c('keys')), flash(c('apart'))) });
  toAdaptor(rise(c('keys'), 1));
  adaptorBox('position_desk', rise(c('keys')), 0, 'sums_of');
  if (c('apart') >= 0) under(excerpt('test equal_positions', 4), 3);
  else if (c('keys') >= 0) under(excerpt('adaptor position_desk', 3), 1);
  else if (c('declp') >= 0) under(excerpt('publish holding', 1), 0);
  else under(excerpt('struct Position', 4), null);
});

scene('pair', (t, c, at) => {
  heading('Both in one adaptor');
  program(1);
  const { v, age } = track(t, [
    [-1, [[], [], [], 0]],
    [at('start'), [[], [], [], 3]],
    [at('one'), [['ACME', '100'], [], [['ACME', '100']], 1]],
    [at('two'), [['ACME', '100'], ['BOLT', '20'], [['ACME', '100'], ['BOLT', '20']], 2]],
    [at('three'), [['ACME', '150'], ['BOLT', '20'], [['ACME', '150'], ['BOLT', '20']], 1]]]);
  const [a, b, sums, who] = v, g = who ? flash(age) : 0;
  positionScreen(0, a, { title: 'trader 1', glow: who === 1 ? g : 0 });
  positionScreen(1, b, { title: 'trader 2', glow: who === 2 ? g : 0 });
  totalsScreen(sums, { alpha: rise(c('total')), glow: g });
  inFlow(1, 2); toAdaptor(1);
  holdingPanel([...(a.length ? [['key 1', a.join(' ')]] : []), ...(b.length ? [['key 2', b.join(' ')]] : [])], { glow: who < 3 ? g : 0 });
  adaptorBox('position_desk', 1, flash(c('sum')), 'sums_of');
  toTable(rise(c('total')));
  arrow(618, 530, 515, 540, { p: rise(c('total')), color: COL.tick });
  totalPanel(sums, { alpha: rise(c('total')), glow: g });
  if (c('start') >= 0) under(excerpt('    assert eval trading(', 4), 3);
  else under(excerpt('adaptor position_desk', 3), c('total') >= 0 ? 1 : 0);
});

scene('four', (t, c) => {
  heading('The four patterns');
  const X = [130, 560, 1200], head = ['', 'who speaks first', 'who gets an answer'];
  head.forEach((h, i) => text(h, X[i], 205, { size: 34, color: COL.muted }));
  [['sub', 'subscribe', 'the screen, with a key', 'everyone with that key'], ['req', 'request', 'the screen, with a question', 'that screen alone'],
    ['fd', 'feed', 'the adaptor', 'everyone, unasked'], ['pub', 'publish', 'the screen', 'nobody']].forEach(([cue, name, who, answer], i) => {
    const y = 300 + i * 135;
    withAlpha(rise(c(cue)), () => {
      box(100, y - 52, 1720, 108, { fill: COL.raised, stroke: null, r: 18, glow: flash(c(cue)) });
      text(name, X[0], y, { size: 42, mono: true, weight: 600, color: i < 2 ? COL.muted : COL.tick });
      text(who, X[1], y, { size: 37 }); text(answer, X[2], y, { size: 37 });
    });
  });
});
