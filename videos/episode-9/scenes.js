// Episode 9. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "export const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "desk_services.hgl": ["module desk_services", "", "use desk::{desk, worth}", "", "subscribe spot(symbol: str) -> f64", "", "fn prices() -> f64 {", "    for price in [46.0, 48.0, 50.0, 52.0, 57.0] {", "        yield 1us: price", "    }", "}", "", "const fn quote_table(price: f64) -> dict<str, f64> => {\"ACME\": price}", "", "adaptor replay serves spot {", "    spot = quote_table(prices())", "}", "", "adaptor fixed serves spot {", "    spot = {\"ACME\": 52.0}", "}", "", "fn watched(symbol: str) -> f64 => spot(symbol)", "", "fn subscribed_desk(symbol: str, shares: i64) -> str =>", "    desk(spot(symbol), shares)", "", "fn two_readers(first: str, second: str) -> str =>", "    format(\"{} / {}\", spot(first), spot(second))", "", "test replay_drives_the_desk {", "    bind replay", "    assert eval watched([\"ACME\"]) == [_, 46.0, 48.0, 50.0, 52.0, 57.0]", "    assert eval subscribed_desk(", "        symbol: [\"ACME\"],", "        shares: [100, _, _, _, _, _, 120],", "    ) == [_, _, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                   \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}", "", "test readers_share_the_stream {", "    bind replay", "    assert eval two_readers(first: [\"ACME\"], second: [_, _, \"ACME\"])", "        == [_, _, \"48.0 / 48.0\", \"50.0 / 50.0\", \"52.0 / 52.0\", \"57.0 / 57.0\"]", "}", "", "test a_fixed_quote_drives_the_same_reader {", "    bind fixed", "    assert eval watched([\"ACME\", \"other\"]) == [52.0, _]", "}", "", "request valuation{timeout: duration = 1s}(shares: i64)", "    -> response<i64, f64>", "", "const fn at_52(shares: i64) -> result<f64, error> =>", "    ok(worth(52.0, shares))", "", "adaptor marking_desk serves valuation {", "    valuation = map(at_52, valuation.requests)", "}", "", "fn unanswered(pending: dict<tuple<requestor_id, request_id>, i64>)", "    -> dict<tuple<requestor_id, request_id>, result<f64, error>> {", "    when { }", "}", "", "adaptor silent serves valuation {", "    valuation = unanswered(valuation.requests)", "}", "", "fn describe(outcome: result<f64, error>) -> str {", "    when {", "        if is_ok(outcome) { return format(\"{}\", outcome.value) }", "        let code = outcome.error.code", "        if code == null { return \"no code\" }", "        return code", "    }", "}", "", "fn brief(shares: i64) -> str =>", "    describe(valuation{timeout: 3us}(shares).outcome)", "", "test replies_carry_the_requested_quantities {", "    bind marking_desk", "    assert eval valuation(shares: [100, 120]) == [_, _,", "        response<i64, f64>(request: 100, outcome: ok(5200.0)),", "        response<i64, f64>(request: 120, outcome: ok(6240.0)),", "    ]", "}", "", "test equal_quantities_get_two_replies {", "    bind marking_desk", "    assert eval brief(shares: [100, 100]) == [_, _, \"5200.0\", \"5200.0\"]", "}", "", "test a_missing_reply_has_an_outcome {", "    bind silent", "    assert eval brief(shares: [100]) == [_, _, _, _, \"request.timeout\"]", "}"]};

function excerpt(start, count) {
  const source = FILES['desk_services.hgl'];
  const index = source.findIndex(line => line.startsWith(start));
  if (index < 0) throw new Error('Missing HGL excerpt: ' + start);
  return source.slice(index, index + count).map(s => ({ s }));
}

function deskGraph(x, y, scale, price, average, value, alert, glow = 0, shares = "100") {
  const nodes = {
    price: { x: 260, y: 340, label: 'price', kind: 'input' },
    shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
    average: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
    value: { x: 690, y: 690, label: 'value', kind: 'calc' },
    alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
  };
  const screen = { x: 1540, y: 500 };
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  edge(nodes.price, nodes.value, { fromDy: 24, toDy: -24 });
  edge(nodes.shares, nodes.value, { toDy: 14 });
  edge(nodes.price, nodes.average, { live: glow });
  edge(nodes.price, nodes.alert, { fromDy: -20, toDy: -20 });
  edge(nodes.average, nodes.alert, { toDy: 24 });
  edge(nodes.value, screen, { toDy: 24 });
  edge(nodes.alert, screen, { toDy: -24 });
  const values = { price, shares, average, value: num(value), alert };
  for (const [key, position] of Object.entries(nodes)) {
    node(position, { value: values[key], glow: key === 'price' ? glow : 0,
      valueColor: key === 'alert' && alert === 'ALARM' ? COL.bad : COL.ink });
  }
  deskScreen(1400, 417, 365, [{ label: '', value: value + '.0 ' + alert,
    color: alert === 'ALARM' ? COL.bad : COL.ink }], { rh: 86, size: 39, title: 'screen' });
  ctx.restore();
}

function boundary(x, top, bottom) {
  box(x, top, 1, bottom - top, { fill: null, stroke: COL.line, dash: [10, 10], r: 0 });
}

scene('open', (t, c) => {
  heading(c('title') < 0 ? 'The trading desk' : 'Services');
  const split = rise(c('split'));
  deskGraph(30 + 345 * split, 105, 1 - 0.22 * split, '52', '50', 5200, 'quiet');
  withAlpha(split, () => {
    boundary(430, 225, 790);
    const source = { x: 245, y: 370, label: 'price source', kind: 'input' };
    node(source, { value: '52' });
    arrow(385, 370, 465, 370, { p: split, color: COL.input });
  });
});

scene('stream', (t, c, at) => {
  heading('Follow a price');
  code(120, 180, 1680, [
    ...excerpt('subscribe spot', 1), { s: '' }, ...excerpt('fn subscribed_desk', 2),
  ], { size: 36, lh: 50, active: c('wire') >= 0 ? 3 : 0 });
  const { v, age } = track(t, [
    [-1, ['50', '48', 5000, 'quiet']],
    [at('fifty'), ['50', '48', 5000, 'quiet']],
    [at('fiftytwo'), ['52', '50', 5200, 'quiet']],
    [at('alarm'), ['57', '53', 5700, 'ALARM']],
  ]);
  const [price, average, value, alert] = v;
  const purchased = c('purchase') >= 0;
  withAlpha(rise(c('fifty')), () => {
    deskGraph(253, 340, 0.75, price, average, purchased ? 6840 : value, alert,
      flash(age), purchased ? '120' : '100');
  });
});

scene('bind', (t, c, at) => {
  heading('Choose what serves the stream');
  if (c('fixed') >= 0) {
    code(120, 185, 1680, [
      ...excerpt('adaptor fixed', 3), { s: '' },
      ...excerpt('test a_fixed_quote', 4),
    ], { size: 34, lh: 54, active: 5 });
    code(120, 715, 1680, excerpt('fn watched', 1), { size: 35 });
    return;
  }
  code(120, 185, 1680, [
    ...excerpt('const fn quote_table', 1), ...excerpt('adaptor replay', 3), { s: '' },
    ...excerpt('test replay_drives', 3),
  ], { size: 32, lh: 52, active: c('bind') >= 0 ? 6 : 2 });
  const { v, age } = track(t, [
    [-1, ''], [at('shared48'), '48.0'], [at('shared50'), '50.0'],
    [at('shared52'), '52.0'], [at('shared57'), '57.0'],
  ]);
  deskScreen(960, 670, 840, [
    { label: 'first reader', value: v, glow: flash(age) },
    { label: 'second reader', value: v, glow: flash(age) },
  ], { title: 'ACME', alpha: rise(c('pair')), rh: 80 });
});

scene('ask', (t, c) => {
  heading('Ask for a valuation');
  if (c('equal') >= 0) {
    code(120, 185, 1680, excerpt('test equal_quantities', 4), { size: 32, active: 2 });
  } else if (c('trace') >= 0) {
    code(120, 185, 1680, excerpt('test replies_carry', 7), { size: 31, lh: 45, active: 2 });
  } else if (c('serve') >= 0) {
    code(120, 185, 1680, [
      ...excerpt('const fn at_52', 2), { s: '' }, ...excerpt('adaptor marking_desk', 3),
    ], { size: 36, lh: 49, active: 4 });
  } else {
    code(120, 185, 1680, excerpt('request valuation', 2), { size: 38, active: 0 });
  }
  const equal = c('equal') >= 0;
  const reply = equal ? c('equal') : c('reply');
  withAlpha(rise(c('send')), () => {
    boundary(960, 560, 892);
    text('caller', 150, 582, { size: 29, color: COL.muted });
    text('marking desk', 1770, 582, { size: 29, color: COL.muted, align: 'right' });
    arrow(150, 650, 1770, 650, { p: rise(c('send')), color: COL.input });
    text(equal ? '100 shares, 100 shares' : '100 shares, 120 shares', 960, 616,
      { size: 32, align: 'center', color: COL.input });
    arrow(1770, 705, 150, 705, { p: rise(reply), color: COL.tick });
    deskScreen(120, 746, 795, [{ label: '100 shares', value: '5,200.0', color: COL.good }],
      { title: 'reply', alpha: rise(reply), rh: 64 });
    deskScreen(1005, 746, 795,
      [{ label: equal ? '100 shares' : '120 shares', value: equal ? '5,200.0' : '6,240.0', color: COL.good }],
      { title: 'reply', alpha: rise(reply, 0.5), rh: 64 });
  });
});

scene('timeout', (t, c) => {
  heading('When the answer is due');
  code(120, 180, 1680, [
    ...excerpt('fn brief', 2), { s: '' }, ...excerpt('test a_missing_reply', 4),
  ], { size: 34, lh: 58, active: c('error') >= 0 ? 5 : c('silent') >= 0 ? 4 : 1 });
  deskScreen(120, 695, 1680, [{ label: '100 shares', value: 'request.timeout', color: COL.bad }],
    { title: 'response', alpha: rise(c('error')), rh: 94 });
});

scene('close', (t, c) => {
  heading('Services');
  node({ x: 245, y: 372, label: 'price source', kind: 'input' }, { value: '52' });
  arrow(385, 372, 465, 372, { p: rise(c('stream')), color: COL.input });
  deskGraph(375, 105, 0.78, '52', '50', 5200, 'quiet');
  withAlpha(rise(c('answer')), () => {
    arrow(170, 770, 1750, 770, { color: COL.input });
    text('100 shares', 960, 740, { size: 32, align: 'center', color: COL.input });
    arrow(1750, 867, 170, 867, { color: COL.tick });
    text('valuation 5,200.0', 960, 830, { size: 32, align: 'center', color: COL.good });
  });
});
