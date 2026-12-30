// Episode 4. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "remembering.hgl": ["module remembering", "", "use desk::{desk}", "", "fn on_move(price: f64, by: f64) -> f64 {", "    inject out", "    when modified(price) {", "        if !valid(out) || abs(price - out) >= by {", "            return price", "        }", "    }", "}", "", "test measured_from_the_last_price_sent {", "    assert eval on_move(", "        price: [46.0, 48.0, 50.0, 52.0, 57.0],", "        by: [4.0],", "    ) == [46.0, _, 50.0, _, 57.0]", "}", "", "fn count_prices(price: f64) -> i64 {", "    state count: i64 = 0", "    when modified(price) {", "        count += 1", "        return count", "    }", "}", "", "test counts_arrivals_including_repeats {", "    assert eval count_prices([46.0, 48.0, _, 48.0]) == [1, 2, _, 3]", "    assert eval count_prices([57.0]) == [1]", "}", "", "fn holding_line(price: f64, const shares: i64) -> str {", "    cache caption: str = format(\"holding {} shares\", shares)", "    when { return format(\"{} at {}\", caption, price) }", "}", "", "test reuses_the_caption_across_prices {", "    assert eval holding_line(price: [46.0, _, 48.0], shares: 100)", "        == [\"holding 100 shares at 46.0\", _, \"holding 100 shares at 48.0\"]", "}", "", "fn last_twenty(price: f64) -> rolling_window<f64, 20> {", "    when { return price }", "}", "", "fn oldest_of_twenty(last: rolling_window<f64, 20>) -> f64 {", "    when all_valid(last) { return last[0] }", "}", "", "fn reference_price(price: f64) -> f64 => oldest_of_twenty(last_twenty(price))", "", "test the_twenty_first_price_displaces_the_first {", "    assert eval reference_price([", "        46.0, 48.0, 50.0, 52.0, 57.0,", "        58.0, 59.0, 60.0, 61.0, 62.0,", "        63.0, 64.0, 65.0, 66.0, 67.0,", "        68.0, 69.0, 70.0, 71.0, 72.0, 73.0,", "    ]) == [", "        _, _, _, _, _,", "        _, _, _, _, _,", "        _, _, _, _, _,", "        _, _, _, _, 46.0, 48.0,", "    ]", "}", "", "fn labelled_price(price: f64) -> str {", "    inject global_state", "    when {", "        let symbol: str = get<str>(global_state, \"symbol\")", "        return format(\"{} {}\", symbol, price)", "    }", "}", "", "fn labelled_desk(line: str) -> str {", "    inject global_state", "    when {", "        let symbol: str = get<str>(global_state, \"symbol\")", "        return format(\"{} {}\", symbol, line)", "    }", "}", "", "const fn join_lines(quote: str, summary: str) -> str => format(\"{} | {}\", quote, summary)", "", "fn shared_symbol(price: f64, shares: i64) -> str {", "    inject global_state", "    put(global_state, \"symbol\", \"ABC\")", "    let quote = labelled_price(price)", "    let summary = labelled_desk(desk(price, shares))", "    return join_lines(quote, summary)", "}", "", "test both_readers_use_the_run_symbol {", "    assert eval shared_symbol(", "        price: [46.0, 48.0, 50.0, 52.0],", "        shares: [100],", "    ) == [_, _, \"ABC 50.0 | ABC 5000.0 quiet\",", "                \"ABC 52.0 | ABC 5200.0 quiet\"]", "}"]};
const memory = FILES['remembering.hgl'];

function excerpt(start, source = memory) {
  const first = source.findIndex(line => line.startsWith(start));
  if (first < 0) throw new Error('Missing HGL excerpt: ' + start);
  const end = source.indexOf('', first);
  return source.slice(first, end < 0 ? source.length : end);
}

function showCode(lines, active = null) {
  hglCode(120, 155, 1680, lines.map(s => ({ s })), { size: 29, lh: 43, active });
}

const priceNode = { x: 270, y: 690, label: 'price', kind: 'input' };
const workNode = (label) => ({ x: 760, y: 690, label, kind: 'calc' });

function pulseEdge(from, to, age, delay = 0) {
  const along = (age - delay) / 0.55;
  edge(from, to, { pulse: along <= 1 ? along : -1, live: flash(age - delay) });
}

function branch(label, price, rows, age, outputAge = age, detail = {}) {
  const work = workNode(label);
  const screen = { x: 1310, y: 690 };
  pulseEdge(priceNode, work, age);
  pulseEdge(work, screen, outputAge, 0.55);
  node(priceNode, { value: price, glow: flash(age) });
  node(work, { glow: flash(age - 0.4), ...detail });
  deskScreen(1180, 610, 620, rows, { size: 35, rh: 78, glow: flash(outputAge - 1.05) });
}

scene('open', (t, c, at) => {
  heading(c('title') >= 0 ? 'Remembering' : 'The price we sent');
  const steps = [
    [at('first'), '46.0', '46.0'],
    [at('small'), '48.0', null],
    [at('enough'), '50.0', '50.0'],
    [at('again', 0.35), '52.0', null],
    [at('again', 2.8), '57.0', '57.0'],
  ];
  const p = track(t, [[-1, ''], ...steps.map(([time, price]) => [time, price])]);
  const q = track(t, [[-1, ''], ...steps.filter(([, , sent]) => sent).map(([time, , sent]) => [time, sent])]);
  const testing = c('test') >= 0;
  const active = c('return') >= 0 ? 4 : c('valid') >= 0 ? 3 : c('code') >= 0 ? 1 : null;
  const lines = testing ? excerpt('test measured') : excerpt('fn on_move');
  showCode(lines, testing ? 4 : active);
  branch('on_move', p.v, [{ label: 'last quote', value: q.v }], p.age, q.age,
    { note: c('compare') >= 0 && c('again') < 0 ? '50 − 46 = 4' : 'move of at least 4' });
});

scene('count', (t, c, at) => {
  heading('Count the arrivals');
  const p = track(t, [[-1, ''], [at('tick'), '46.0'], [at('tick', 2), '48.0'],
    [at('repeat'), '48.0'], [at('fresh'), '57.0']]);
  const count = track(t, [[-1, '0'], [at('tick'), '1'], [at('tick', 2), '2'],
    [at('repeat'), '3'], [at('fresh'), '1']]);
  const testing = c('fresh') >= 0 && c('history') < 0;
  showCode(testing ? excerpt('test counts') : excerpt('fn count_prices'), testing ? 2 : c('tick') >= 0 && c('history') < 0 ? 3 : 1);
  branch('count_prices', p.v, [{ label: 'prices received', value: count.v }], p.age, p.age,
    { note: c('idle') >= 0 && c('repeat') < 0 ? 'no price tick' : 'state count' });
});

scene('saved', (t, c, at) => {
  heading('Prepare the caption once');
  const p = track(t, [[-1, ''], [at('read'), '46.0'], [at('reuse'), '48.0']]);
  showCode(excerpt('fn holding_line'), c('read') >= 0 && c('restart') < 0 ? 2 : 1);
  branch('holding_line', p.v, [{ label: '', value: p.v ? 'holding 100 shares at ' + p.v : '' }],
    p.age, p.age, { note: c('cache') >= 0 ? 'cache: holding 100 shares' : '' });
  withAlpha(rise(c('holding')), () => text('fixed holding: 100 shares', 760, 530,
    { size: 34, align: 'center', color: COL.input }));
});

const arrivals = [46, 48, 50, 52, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73];

scene('window', (t, c, at) => {
  heading('Keep the last twenty');
  const receiving = c('guard') < 0;
  showCode(receiving ? excerpt('fn last_twenty') : excerpt('fn oldest_of_twenty'), receiving ? 0 : 1);
  const arrivalsTrack = arrivals.map((_, i) => {
    if (i < 5) return [at('grow', i * 0.35), i + 1];
    if (i < 19) return [at('grow', 2 + (at('guard') - at('grow') - 2) * (i - 5) / 14), i + 1];
    return [i === 19 ? at('full') : at('slide'), i + 1];
  });
  const count = track(t, [[-1, 0], ...arrivalsTrack]);
  const held = arrivals.slice(Math.max(0, count.v - 20), count.v);
  const input = { x: 270, y: 500, label: 'price', kind: 'input' };
  const win = { x: 960, y: 500, label: c('slots') < 0 ? 'average of 3' : 'last_twenty', kind: 'calc' };
  const reader = { x: 1630, y: 500, label: 'oldest price', kind: 'calc' };
  pulseEdge(input, win, count.age);
  pulseEdge(win, reader, count.v >= 20 ? count.age : 99, 0.55);
  node(input, { value: count.v ? String(arrivals[count.v - 1]) : '', glow: flash(count.age) });
  node(win, { glow: flash(count.age) });
  node(reader, { waiting: rise(c('guard')) * Number(count.v < 20), value: count.v >= 20 ? String(held[0]) : '' });
  withAlpha(rise(c('slots')), () => {
    text('oldest', 120, 670, { size: 32, color: COL.muted });
    text('newest when full', 1800, 670, { size: 32, align: 'right', color: COL.muted });
    for (let i = 0; i < 20; i++) {
      const x = 120 + i * 84;
      box(x, 710, 78, 96, { r: 10, stroke: i < held.length ? COL.calc : COL.line,
        glow: i === held.length - 1 ? flash(count.age) : 0 });
      if (i < held.length) text(String(held[i]), x + 39, 758, { size: 34, align: 'center' });
    }
    text(count.v > 20 ? '46 leaves' : held.length + ' of 20', 960, 868,
      { size: 34, align: 'center', color: COL.tick });
  });
});

scene('shared', (t, c) => {
  heading('One label for the run');
  const reading = c('get') >= 0;
  showCode(reading ? excerpt('fn labelled_price') : excerpt('fn shared_symbol'),
    reading ? null : c('put') >= 0 ? 2 : null);
  const price = { x: 270, y: 675, label: 'price', kind: 'input' };
  const summary = { x: 270, y: 850, label: 'summary', kind: 'calc' };
  const quote = { x: 780, y: 675, label: 'labelled_price', kind: 'calc' };
  const desk = { x: 780, y: 850, label: 'labelled_desk', kind: 'calc' };
  const wake = c('wake');
  const screenX = 1180;
  const screenY = 685;
  const rowHeight = 69;
  const screenRow = row => ({ x: screenX + NW / 2, y: screenY + 64 + (row + 0.5) * rowHeight });
  pulseEdge(price, quote, wake);
  pulseEdge(summary, desk, wake, 0.25);
  pulseEdge(quote, screenRow(0), wake, 0.6);
  pulseEdge(desk, screenRow(1), wake, 0.85);
  node(price, { value: reading ? '50.0' : '' });
  node(summary);
  node(quote, { glow: flash(wake - 0.55) });
  node(desk, { glow: flash(wake - 0.8) });
  withAlpha(rise(c('put')), () => {
    box(1180, 607, 620, 62, { stroke: COL.calc });
    text('global state   ·   symbol = ABC', 1490, 638, { size: 32, align: 'center', color: COL.calc });
  });
  deskScreen(screenX, screenY, 620, [
    { label: 'price', value: wake >= 1.15 ? 'ABC 50.0' : '' },
    { label: 'summary', value: wake >= 1.4 ? 'ABC 5000.0 quiet' : '' },
  ], { size: 34, rh: rowHeight });
});

const deskGraph = {
  price: { x: 260, y: 340, label: 'price', kind: 'input' },
  shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
  value: { x: 690, y: 690, label: 'value', kind: 'calc' },
  average: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
  alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
};
const deskEdges = [
  ['price', 'value', { fromDy: 24, toDy: -24 }], ['shares', 'value', { toDy: 14 }],
  ['price', 'average', { fromDy: 6 }], ['price', 'alert', { fromDy: -20, toDy: -20 }],
  ['average', 'alert', { toDy: 24 }],
];

scene('next', (t, c) => {
  const end = rise(c('book'), 5, 0.6);
  withAlpha(1 - end, () => {
    heading('The desk');
    for (const [from, to, options] of deskEdges) edge(deskGraph[from], deskGraph[to], options);
    const screen = { x: 1486, y: 570 };
    edge(deskGraph.value, screen, { toDy: 40 });
    edge(deskGraph.alert, screen, { toDy: -30 });
    const shown = { price: '50.0', shares: '100', value: '5000.0', average: '48.0', alert: 'quiet' };
    for (const [id, point] of Object.entries(deskGraph)) node(point, { value: shown[id] });
    deskScreen(1340, 450, 480, [{ label: 'price', value: 'ABC 50.0' },
      { label: 'summary', value: 'ABC 5000.0 quiet' }], { size: 25, rh: 70 });
  });
  withAlpha(end, () => text('Next: Many of everything', 960, 485,
    { size: 100, weight: 700, align: 'center' }));
});
