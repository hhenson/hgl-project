// Episode 9. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "export const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "desk_services.hgl": ["module desk_services", "", "use desk::{worth}", "", "subscribe spot(symbol: str) -> f64", "feed following() -> i64", "", "fn exchange() -> dict<str, f64> {", "    yield 1us: {\"ACME\": 50.0, \"BOLT\": 20.0, \"CORE\": 7.0}", "    yield 1us: delta<dict<str, f64>>(updated: {\"ACME\": 52.0})", "    yield 1us: delta<dict<str, f64>>(updated: {\"BOLT\": 21.0, \"CORE\": 8.0})", "    yield 1us: delta<dict<str, f64>>(updated: {\"ACME\": 57.0})", "}", "", "const fn quotes(wanted: set<str>, prices: dict<str, f64>) -> dict<str, f64> {", "    var table: dict<str, f64> = {:}", "    for symbol in wanted { table[symbol] = prices[symbol] }", "    return table", "}", "", "const fn count_of(wanted: set<str>) -> i64 {", "    var count = 0", "    for symbol in wanted { count += 1 }", "    return count", "}", "", "adaptor market_desk serves spot, following {", "    spot = quotes(spot.keys, exchange())", "    following = count_of(spot.keys)", "}", "", "fn screens(first: str, second: str, third: str) -> str =>", "    format(\"{} / {} / {} from {}\", spot(first), spot(second), spot(third), following())", "", "test three_screens_two_symbols {", "    bind market_desk", "    assert eval screens(first: [\"ACME\"], second: [\"ACME\"], third: [\"BOLT\"]) == [_,", "        \"50.0 / 50.0 / 20.0 from 2\", \"52.0 / 52.0 / 20.0 from 2\",", "        \"52.0 / 52.0 / 21.0 from 2\", \"57.0 / 57.0 / 21.0 from 2\"]", "}", "", "fn one(symbol: str) -> str => format(\"{} from {}\", spot(symbol), following())", "", "test a_screen_changes_its_symbol {", "    bind market_desk", "    assert eval one(symbol: [\"ACME\", _, _, \"BOLT\"])", "        == [_, \"50.0 from 1\", \"52.0 from 1\", _, \"21.0 from 1\"]", "}", "", "fn screen(symbol: str) -> f64 => spot(symbol)", "", "adaptor fixed serves spot {", "    spot = {\"ACME\": 52.0}", "}", "", "test a_screen_with_fixed_prices {", "    bind fixed", "    assert eval screen(symbol: [\"ACME\"]) == [52.0]", "}", "", "struct Position {", "    instrument: str", "    qty: i64", "}", "", "request valuation{timeout: duration = 1s}(position: atomic<Position>)", "    -> response<atomic<Position>, f64>", "", "const fn quote(instrument: str) -> f64 =>", "    {\"ACME\": 52.0, \"BOLT\": 20.0}[instrument]", "", "fn mark(position: atomic<Position>) -> result<f64, error> {", "    when {", "        return ok(worth(quote(position.instrument), position.qty))", "    }", "}", "", "adaptor marking_desk serves valuation {", "    valuation = map(mark, valuation.requests)", "}", "", "test replies_carry_the_position {", "    bind marking_desk", "    assert eval valuation(position: [", "        Position(instrument: \"ACME\", qty: 100),", "        Position(instrument: \"BOLT\", qty: 120),", "    ]) == [_, _,", "        response<atomic<Position>, f64>(", "            request: Position(instrument: \"ACME\", qty: 100), outcome: ok(5200.0)),", "        response<atomic<Position>, f64>(", "            request: Position(instrument: \"BOLT\", qty: 120), outcome: ok(2400.0)),", "    ]", "}", "", "fn unanswered(pending: dict<tuple<requestor_id, request_id>, atomic<Position>>)", "    -> dict<tuple<requestor_id, request_id>, result<f64, error>> {", "    when { }", "}", "", "adaptor silent serves valuation {", "    valuation = unanswered(valuation.requests)", "}", "", "fn describe(outcome: result<f64, error>) -> str {", "    when {", "        if is_ok(outcome) { return format(\"{}\", outcome.value) }", "        let code = outcome.error.code", "        if code == null { return \"no code\" }", "        return code", "    }", "}", "", "fn brief(position: atomic<Position>) -> str =>", "    describe(valuation{timeout: 3us}(position).outcome)", "", "test equal_requests_get_two_replies {", "    bind marking_desk", "    let acme = Position(instrument: \"ACME\", qty: 100)", "    assert eval brief(position: [acme, acme]) == [_, _, \"5200.0\", \"5200.0\"]", "}", "", "test a_missing_reply_has_an_outcome {", "    bind silent", "    let acme = Position(instrument: \"ACME\", qty: 100)", "    assert eval brief(position: [acme]) == [_, _, _, _, \"request.timeout\"]", "}", "", "fn both(first: str, second: str) -> str => format(\"{} / {}\", spot(first), spot(second))", "", "test a_second_screen_joins_acme {", "    bind market_desk", "    assert eval both(first: [\"ACME\"], second: [_, _, _, \"ACME\"])", "        == [_, _, _, \"52.0 / 52.0\", \"57.0 / 57.0\"]", "}", "", "test a_second_screen_joins_bolt {", "    bind market_desk", "    assert eval both(first: [\"ACME\"], second: [_, _, _, \"BOLT\"])", "        == [_, _, _, _, \"57.0 / 21.0\"]", "}"]};

function excerpt(start, count) {
  const source = FILES['desk_services.hgl'];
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

scene('open', (t, c) => {
  heading(c('title') < 0 ? 'Three screens, one exchange' : 'Services');
  const s = rise(c('screens'));
  screenAt(0, 'ACME', '', { alpha: s }); screenAt(1, 'ACME', '', { alpha: s }); screenAt(2, 'BOLT', '', { alpha: s });
  exchangeBox(rise(c('exchange')), quoteRows());
  withAlpha(rise(c('gap')), () => {
    box(622, 220, 808, 350, { fill: null, stroke: COL.tick, dash: [14, 12], width: 4 });
    text(c('title') < 0 ? '?' : 'a service', 1026, 395, { size: c('title') < 0 ? 96 : 54, weight: 600, align: 'center', color: COL.tick });
  });
});

scene('sits', (t, c) => {
  heading('Where the work is done');
  screenAt(0, 'ACME', '', { glow: flash(c('call')) }); screenAt(1, 'ACME', '', { glow: flash(c('call')) }); screenAt(2, 'BOLT', '', { glow: flash(c('call')) });
  exchangeBox(1, quoteRows());
  adaptorBox('market_desk', rise(c('adaptor')), flash(c('adaptor')));
  program(rise(c('inside')));
  if (c('bind') >= 0) under(excerpt('test three_screens', 3), 1);
  else if (c('adaptor') >= 0) under(excerpt('adaptor market_desk', 4), 0);
  else under([...excerpt('subscribe spot', 1), { s: '' }, ...excerpt('fn screen(', 1)], c('call') >= 0 ? 2 : 0);
});

scene('collect', (t, c) => {
  heading('What the adaptor is given');
  program(1);
  screenAt(0, 'ACME', '', { glow: flash(c('ask')) }); screenAt(1, 'ACME', '', { glow: flash(c('ask'), 0.3) }); screenAt(2, 'BOLT', '', { glow: flash(c('ask'), 0.6) });
  inFlow(rise(c('ask')));
  wanted([{ label: 'ACME' }, { label: 'BOLT' }], { alpha: rise(c('set')), glow: flash(c('set')) });
  toAdaptor(rise(c('keys')));
  adaptorBox('market_desk', 1, flash(c('keys')));
  exchangeBox(0.4, quoteRows());
  under(excerpt('adaptor market_desk', 4), c('keys') >= 0 ? 1 : null);
});

scene('serve', (t, c) => {
  heading('What the adaptor does');
  program(1);
  screenAt(0, 'ACME', ''); screenAt(1, 'ACME', ''); screenAt(2, 'BOLT', '');
  inFlow(1); toAdaptor(1);
  wanted([{ label: 'ACME' }, { label: 'BOLT' }]);
  adaptorBox('market_desk', 1, flash(c('loop')), 'quotes');
  exchangeBox(1, quoteRows(3, 1 - 0.65 * rise(c('core'))), flash(c('three')));
  fromExchange(rise(c('three')));
  toTable(rise(c('loop'), 1.2));
  table(quoteRows(2), { alpha: rise(c('loop'), 1.6), glow: flash(c('assign')) });
  if (c('assign') >= 0) under(excerpt('adaptor market_desk', 4), 1);
  else under(excerpt('const fn quotes', 5), c('loop') >= 0 ? 2 : 0, { lh: 38, size: 29 });
});

scene('back', (t, c, at) => {
  heading('How a price gets to its screen');
  program(1);
  const { v, age } = track(t, [[-1, ['', '']], [at('entry') + 0.8, ['50', '20']], [at('empty'), ['', '']], [at('first'), ['50', '20']],
    [at('later'), ['52', '20']], [at('later') + 1.3, ['52', '21']], [at('later') + 2.6, ['57', '21']]]);
  const [a, b] = v, g = a ? flash(age) : 0;
  screenAt(0, 'ACME', a, { glow: g }); screenAt(1, 'ACME', a, { glow: g }); screenAt(2, 'BOLT', b, { glow: g });
  inFlow(1); toAdaptor(1); fromExchange(1); toTable(1); toScreens(rise(c('entry')));
  wanted([{ label: 'ACME' }, { label: 'BOLT' }], { glow: Math.max(flash(c('count')), flash(c('empty'))) });
  table([{ label: 'ACME', value: a || '50' }, { label: 'BOLT', value: b || '20' }], { glow: flash(c('entry')), alpha: c('empty') >= 0 && c('first') < 0 ? 0.35 : 1 });
  adaptorBox('market_desk', 1, 0, 'quotes');
  exchangeBox(0.6, [{ label: 'ACME', value: a || '50' }, { label: 'BOLT', value: b || '20' }, { label: 'CORE', value: a === '52' && b === '21' || a === '57' ? '8' : '7' }]);
  if (c('trace') >= 0) under(excerpt('    assert eval screens', 3), c('later') >= 1.3 ? 2 : c('first') >= 0 ? 1 : 0, { size: 28 });
  else under(excerpt('adaptor market_desk', 4), c('count') >= 0 ? 2 : 1);
});

scene('join', (t, c) => {
  heading('A second screen joins later');
  program(1);
  const bolt = c('bolt') >= 0, now = c('now') >= 0, later = c('later') >= 0;
  screenAt(0, 'ACME', later ? '57' : '52', { glow: flash(c('later')) });
  const joined = c('acme') >= 0;
  screenAt(1, bolt ? 'BOLT' : 'ACME', bolt ? (later ? '21' : '') : now ? '52' : '',
    { alpha: joined ? 1 : 0, glow: Math.max(flash(c('acme')), flash(c('now')), flash(c('bolt')), flash(c('later'))) });
  inFlow(1, joined ? 2 : 1); toAdaptor(1); fromExchange(1); toTable(1); toScreens(1, bolt ? (later ? 2 : 1) : now ? 2 : 1);
  wanted(bolt ? [{ label: 'ACME' }, { label: 'BOLT', color: later ? COL.ink : COL.tick }] : [{ label: 'ACME' }], { glow: flash(c('bolt'), 0.8) });
  table([{ label: 'ACME', value: later ? '57' : '52' }, ...(later ? [{ label: 'BOLT', value: '21' }] : [])], { glow: Math.max(flash(c('now')), flash(c('later'))) });
  adaptorBox('market_desk', 1, bolt ? flash(c('bolt') - 2.2, 2) : 0, 'quotes');
  exchangeBox(0.6, [{ label: 'ACME', value: later ? '57' : '52' }, { label: 'BOLT', value: '21' }, { label: 'CORE', value: '8' }]);
  under(bolt ? excerpt('test a_second_screen_joins_bolt', 4) : excerpt('test a_second_screen_joins_acme', 4), (bolt ? later : now) ? 3 : 2);
});

scene('turn', (t, c) => {
  heading('A screen changes its mind');
  program(1);
  const bolt = c('bolt') >= 0, shown = c('cycle') >= 0;
  screenAt(0, bolt ? 'BOLT' : 'ACME', shown ? '21' : bolt ? '' : '52', { glow: Math.max(flash(c('bolt')), flash(c('cycle'))) });
  inFlow(1, 1); toAdaptor(1); fromExchange(1); toTable(1); toScreens(1, 1);
  wanted([{ label: bolt ? 'BOLT' : 'ACME' }], { glow: flash(c('bolt'), 0.6) });
  const made = c('again') >= 1.5;
  table([made ? { label: 'BOLT', value: '21' } : { label: 'ACME', value: '52' }], { glow: flash(c('again'), 1.5) });
  adaptorBox('market_desk', 1, flash(c('again')), 'quotes');
  exchangeBox(0.6, [{ label: 'ACME', value: '52' }, { label: 'BOLT', value: '21' }, { label: 'CORE', value: '8' }]);
  under(excerpt('    assert eval one(', 2), shown ? 1 : 0);
});

scene('swap', (t, c) => {
  heading('Another adaptor');
  program(1);
  screenAt(0, 'ACME', '52', { glow: flash(c('same')) });
  inFlow(1, 1); toScreens(1, 1); toTable(1);
  wanted([{ label: 'ACME' }], { alpha: 0.6 }); table([{ label: 'ACME', value: '52' }]);
  adaptorBox('fixed', rise(c('fixed')), flash(c('fixed')));
  if (c('same') >= 0) under(excerpt('fn screen(', 1), 0);
  else if (c('bindfixed') >= 0) under(excerpt('test a_screen_with_fixed', 3), 1);
  else under(excerpt('adaptor fixed', 3), 1);
});

scene('request', (t, c) => {
  heading('One question, one answer');
  program(1);
  const twice = c('twice') >= 0, a1 = c('answers') >= 0, a2 = c('answers') >= 3.2;
  const q = [['100 ACME', '5,200'], twice ? ['100 ACME', '5,200'] : ['120 BOLT', '2,400']];
  const show = [a1, twice || a2];
  q.forEach(([label, value], i) => screenAt(i, label, show[i] ? value : '',
    { title: 'question ' + (i + 1), color: COL.good, alpha: rise(c('question'), 0.4 * i), glow: twice ? flash(c('twice')) : flash(i ? c('answers') - 3.2 : c('answers')) }));
  inFlow(rise(c('route')), 2);
  panel(622, 180, 280, 200, 'valuation.requests', q.map(([value], i) => ({ label: 'key ' + (i + 1), value, small: true })), { alpha: rise(c('route'), 0.6), glow: flash(c('requests')) });
  toAdaptor(rise(c('requests')));
  adaptorBox('marking_desk', rise(c('route')), flash(c('mark')), 'mark');
  toTable(rise(c('mark'), 1));
  panel(622, 430, 280, 200, 'valuation', q.map(([, value], i) => ({ label: 'key ' + (i + 1), value })), { stroke: COL.tick, alpha: rise(c('mark'), 1.4) });
  toScreens(rise(c('answers')), 2);
  if (c('twice') >= 0) under(excerpt('test equal_requests', 4), 3);
  else if (c('requests') >= 0) under(excerpt('adaptor marking_desk', 3), 1);
  else under(excerpt('request valuation', 2), 0);
});

scene('late', (t, c) => {
  heading('No answer');
  program(1);
  const done = c('error') >= 0, p = clamp(c('limit') / 5);
  screenAt(0, '100 ACME', '', { title: 'question', alpha: done ? 0 : 1 });
  if (done) { deskScreen(110, Y[0], 400, [{ label: '', value: 'request.timeout', color: COL.bad }], { title: 'question', rh: 60, size: 36, glow: flash(c('error')) }); }
  inFlow(1, 1); toAdaptor(1);
  panel(622, 180, 280, 200, 'valuation.requests', [{ label: 'key 1', value: '100 ACME', small: true }]);
  adaptorBox('silent', 1);
  withAlpha(rise(c('limit')), () => {
    text(done ? 'time is up' : 'waiting', 110, 440, { size: 32, color: done ? COL.bad : COL.muted });
    box(110, 475, 792, 34, { r: 17 });
    if (p > 0.04) box(110, 475, 792 * (done ? 1 : p), 34, { r: 17, fill: done ? COL.bad : COL.tick, stroke: null });
    text('3 µs', 902, 540, { size: 30, align: 'right', color: COL.muted });
  });
  if (c('error') >= 0) under(excerpt('test a_missing_reply', 5), 3);
  else under(excerpt('fn brief', 2), c('limit') >= 0 ? 1 : null);
});
