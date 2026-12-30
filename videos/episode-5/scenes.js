// Episode 5. The embed script reads hgl/desk.hgl and replaces FILES.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}", "", "struct Quote {", "    bid: f64", "    ask: f64?", "}", "", "fn has_ask(quote: Quote) -> bool => quote.ask != null", "", "fn quote_desk(quote: Quote, shares: i64) -> str =>", "    desk(quote.bid, shares)", "", "test the_ask_is_withdrawn {", "    let both = Quote(bid: 50.0, ask: 51.0)", "    let bid_only = Quote(bid: 50.0, ask: null)", "    assert eval has_ask([both, bid_only, _, both]) == [true, false, _, true]", "}", "", "test the_desk_can_read_a_bid_only_quote {", "    assert eval quote_desk(", "        quote: [", "            Quote(bid: 46.0, ask: 47.0),", "            Quote(bid: 48.0, ask: 49.0),", "            Quote(bid: 50.0, ask: null),", "        ],", "        shares: [100],", "    ) == [_, _, \"5000.0 quiet\"]", "}", "", "fn book(quotes: list<Quote, 2>, holdings: list<i64, 2>) -> list<str, 2> =>", "    map(quote_desk, quotes, holdings)", "", "fn first_row(a: Quote, b: Quote) -> str => book([a, b], [100, 10])[0]", "fn second_row(a: Quote, b: Quote) -> str => book([a, b], [100, 10])[1]", "", "test the_book_keeps_two_price_histories {", "    let a0 = Quote(bid: 46.0, ask: 47.0)", "    let a1 = Quote(bid: 48.0, ask: 49.0)", "    let a2 = Quote(bid: 50.0, ask: null)", "    let a3 = Quote(bid: 57.0, ask: 58.0)", "    let b0 = Quote(bid: 80.0, ask: 81.0)", "    let b1 = Quote(bid: 82.0, ask: 83.0)", "    let b2 = Quote(bid: 84.0, ask: 85.0)", "    assert eval first_row(", "        a: [a0, a1, a2, a3], b: [b0, b1, b2, _],", "    ) == [_, _, \"5000.0 quiet\", \"5700.0 ALARM\"]", "    assert eval second_row(", "        a: [a0, a1, a2, a3], b: [b0, b1, b2, _],", "    ) == [_, _, \"840.0 quiet\", _]", "}"]};
const source = FILES['desk.hgl'];
function excerpt(start, count) {
  const index = source.findIndex(line => line.startsWith(start));
  if (index < 0) throw new Error('Missing HGL excerpt: ' + start);
  return source.slice(index, index + count).map(s => ({ s }));
}

function graph(x, y, scale, values = {}, glow = 0) {
  const positions = {
    price: { x: 260, y: 340, label: 'price', kind: 'input' },
    shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
    avg: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
    val: { x: 690, y: 690, label: 'value', kind: 'calc' },
    alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
  };
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  edge(positions.price, positions.val, { fromDy: 24, toDy: -24 });
  edge(positions.shares, positions.val, { toDy: 14 });
  edge(positions.price, positions.avg, { fromDy: 6 });
  edge(positions.price, positions.alert, { fromDy: -20, toDy: -20 });
  edge(positions.avg, positions.alert, { toDy: 24 });
  edge(positions.val, { x: 1540, y: 500 }, { toDy: 24 });
  edge(positions.alert, { x: 1540, y: 500 }, { toDy: -24 });
  for (const key of ['price', 'shares', 'avg', 'val', 'alert']) {
    node(positions[key], { value: values[key], glow: key === 'price' ? glow : 0 });
  }
  deskScreen(1400, 417, 360, [{ label: values.screen ? '' : 'value and alert', value: values.screen || '' }],
    { rh: 86, size: 39, title: 'screen' });
  ctx.restore();
}

const a = { price: '50', shares: '100', avg: '48', val: '5,000', alert: 'quiet', screen: '5000.0 quiet' };
const b = { price: '84', shares: '10', avg: '82', val: '840', alert: 'quiet', screen: '840.0 quiet' };

scene('open', (t, c) => {
  heading(c('more') < 0 ? 'One price' : 'Many of everything');
  const more = rise(c('more'));
  withAlpha(0.35, () => graph(560, 90, 0.68, {}, 0));
  withAlpha(rise(c('screen')) * (1 - more), () => box(150, 270, 300, 190, { fill: null, stroke: COL.tick, dash: [12, 10], width: 4 }));
  withAlpha(more, () => {
    deskScreen(110, 230, 400, [{ label: 'bid', value: '50' }, { label: 'ask', value: '51' }], { title: 'a quote', rh: 72, size: 42 });
    withAlpha(rise(c('more'), 2.4), () => {
      node({ x: 250, y: 610, label: 'instrument A', kind: 'input' });
      node({ x: 250, y: 780, label: 'instrument B', kind: 'input' });
    });
  });
});

scene('quote', (t, c) => {
  heading('Two sides of a quote');
  const adapter = rise(c('bid'));
  withAlpha(1 - adapter, () => {
    withAlpha(rise(c('fields')), () => hglCode(120, 210, 730, excerpt('struct Quote', 4), { size: 44 }));
    deskScreen(1030, 210, 770, [
      { label: 'bid', value: '50.0' }, { label: 'ask', value: '51.0' },
    ], { title: 'quote', alpha: rise(c('sides')) });
    withAlpha(rise(c('names')), () => hglCode(120, 560, 1680, excerpt('    let both =', 1), { size: 43 }));
    withAlpha(rise(c('field')), () => {
      hglCode(120, 700, 1680, excerpt('fn quote_desk', 2), { size: 42, active: 1 });
    });
  });
  withAlpha(adapter, () => {
    hglCode(120, 160, 1680, excerpt('fn quote_desk', 2), { size: 42, active: 1, activeAlpha: rise(c('same')) });
    graph(300, 205, .76, a, flash(c('same')));
    withAlpha(rise(c('same')), () => {
      deskScreen(120, 395, 200, [{ label: 'bid', value: '50.0' }], { title: 'quote', size: 27, rh: 68 });
      arrow(320, 463, 391, 463, { color: COL.tick });
    });
  });
});

scene('missing', (t, c) => {
  heading('The ask is withdrawn');
  const trace = rise(c('trace')), desk = rise(c('still'));
  withAlpha(1 - trace, () => {
    hglCode(120, 210, 730, excerpt('struct Quote', 4), { size: 44, active: 2, activeAlpha: rise(c('nullable')) });
    deskScreen(1030, 210, 770, [
      { label: 'bid', value: '50.0' },
      { label: 'ask', value: 'null', color: COL.tick, glow: flash(c('withdraw')) },
    ], { title: 'quote' });
  });
  withAlpha(trace * (1 - desk), () => {
    hglCode(120, 160, 1680, excerpt('fn has_ask', 1), { size: 36, lh: 45 });
    hglCode(120, 270, 1680, excerpt('test the_ask_is_withdrawn', 5), { size: 33, lh: 57 });
    const cards = [
      { label: 'ask 51.0', value: 'true' },
      { label: 'ask null', value: 'false' },
      { label: 'no new quote', value: '_' },
      { label: 'ask 51.0', value: 'true' },
    ];
    const reveal = [c('trace'), c('withdrawn'), c('gap'), c('returns')];
    cards.forEach((row, i) => {
      deskScreen(120 + 425 * i, 630, 405, [row], { title: 'cycle ' + (i + 1), size: 35, alpha: rise(reveal[i]) });
    });
  });
  withAlpha(desk, () => {
    hglCode(120, 155, 1680, excerpt('test the_desk_can_read', 10), { size: 34, lh: 52 });
    deskScreen(120, 760, 650, [{ label: 'screen', value: '5000.0 quiet' }], { title: 'third cycle', rh: 84 });
  });
});

scene('collection', (t, c) => {
  heading('Two positions');
  withAlpha(rise(c('lists')), () => hglCode(120, 160, 1680, excerpt('fn book', 1), { size: 33 }));
  const lanes = [
    { name: 'A', quote: '50.0 / null', shares: '100', result: '5000.0 quiet' },
    { name: 'B', quote: '84.0 / 85.0', shares: '10', result: '840.0 quiet' },
  ];
  lanes.forEach((lane, i) => {
    const y = 390 + i * 218;
    text(lane.name, 120, y + 67, { size: 52, color: COL.input, alpha: rise(c('book'), i * .4) });
    deskScreen(245, y, 490, [{ label: 'bid / ask', value: lane.quote }], { title: 'quote', size: 35, alpha: rise(c('lists')) });
    deskScreen(775, y, 410, [{ label: 'shares', value: lane.shares }], { title: 'holding', size: 38, alpha: rise(c('pair')) });
    deskScreen(1275, y, 525, [{ label: '', value: lane.result }], { title: 'screen', size: 42, alpha: rise(c('rows')) });
  });
});

scene('mapping', (t, c) => {
  heading('One desk per position');
  hglCode(120, 150, 1680, excerpt('fn book', 2), { size: 33, lh: 52, active: 1, activeAlpha: rise(c('map')) });
  const result = rise(c('result'));
  for (const [i, value] of [a, b].entries()) {
    const cue = c(i === 0 ? 'first' : 'second');
    const y = 330 + i * 302;
    withAlpha(rise(cue), () => {
      box(120, y, 970, 284);
      text(i === 0 ? 'A' : 'B', 160, y + 142, { size: 56, color: COL.input });
      graph(230, y - 78, .47, value, flash(cue));
      withAlpha(result, () => {
        arrow(1058, y + 157, 1250, 618 + i * 104, { color: COL.tick });
      });
    });
  }
  deskScreen(1250, 502, 550, [
    { label: 'A', value: a.screen },
    { label: 'B', value: b.screen },
  ], { title: 'result list', alpha: result });
});

scene('check', (t, c) => {
  heading('Two price histories');
  const assertions = rise(c('asserts'));
  withAlpha(1 - assertions, () => {
    const bids = [['46', '48', '50', '57'], ['80', '82', '84', '_']];
    bids[0].forEach((_, i) => {
      const x = 310 + i * 370;
      const age = i === 3 ? c('new') : c('warm');
      withAlpha(rise(age), () => {
        box(x, 210, 340, 260, { glow: flash(age) });
        text('cycle ' + (i + 1), x + 170, 252, { size: 34, color: COL.muted, align: 'center' });
        bids.forEach((row, j) => text(row[i], x + 170, 330 + j * 85, { size: 55, align: 'center' }));
      });
    });
    text('A bid', 250, 330, { size: 36, color: COL.input, align: 'right' });
    text('B bid', 250, 415, { size: 36, color: COL.input, align: 'right' });
    const moved = c('new') >= 0;
    deskScreen(480, 530, 960, [
      { label: 'A', value: moved ? '5700.0 ALARM' : a.screen, color: moved ? COL.bad : COL.ink, glow: flash(c('new')) },
      { label: 'B', value: b.screen, glow: flash(c('quiet')) },
    ], { alpha: rise(c('third')) });
  });
  withAlpha(assertions, () => {
    hglCode(120, 160, 1680, excerpt('fn first_row', 2), { size: 32, lh: 46 });
    hglCode(120, 320, 800, excerpt('test the_book_keeps', 8), { size: 26, lh: 50 });
    hglCode(945, 320, 855, excerpt('    assert eval first_row', 6), { size: 26, lh: 62 });
  });
});
