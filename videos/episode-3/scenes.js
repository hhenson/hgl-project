// Re-embed after editing hgl/ with ../examples/embed.py.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}", "", "fn value_on_price(price: f64, shares: i64) -> f64 {", "    when modified(price) {", "        return worth(price, shares)", "    }", "}", "", "test only_a_price_tick_marks_the_holding {", "    assert eval value_on_price(", "        price:  [52.0,   _, 57.0, 57.0],", "        shares: [   _, 120,    _,    _],", "    ) == [_, _, 6840.0, 6840.0]", "}", "", "fn show_early(value: f64, alert: str) -> str {", "    when valid(value) {", "        if valid(alert) { return screen(value, alert) }", "        return format(\"{}\", value)", "    }", "}", "", "test a_value_can_be_shown_before_an_alert {", "    assert eval show_early(", "        value: [4600.0, 4800.0, 5000.0,       _],", "        alert: [     _,      _,      _, \"quiet\"],", "    ) == [\"4600.0\", \"4800.0\", \"5000.0\", \"5000.0 quiet\"]", "}", "", "fn desk_alert(price: f64, average: f64) -> str {", "    when price - average > 3.0 { return \"ALARM\" }", "    when { return \"quiet\" }", "}", "", "test the_first_return_sets_the_alert {", "    assert eval desk_alert(", "        price:   [50.0, 52.0, 57.0],", "        average: [48.0, 50.0, 53.0],", "    ) == [\"quiet\", \"quiet\", \"ALARM\"]", "}", "", "fn session_note(price: f64) {", "    start { debug_print(\"desk open\") }", "    when {}", "    stop {", "        if valid(price) { debug_print(\"closing price {}\", price) }", "    }", "}", "", "test a_session_can_close_without_a_quote {", "    eval session_note(price: [])", "}", "", "export fn open_desk(price: f64, shares: i64) -> str {", "    session_note(price)", "    let value = value_on_price(price, shares)", "    let average = average_of_3(price)", "    let alert = desk_alert(price, average)", "    return show_early(value, alert)", "}", "", "test the_new_desk_marks_on_price_and_shows_early {", "    assert eval open_desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [\"4600.0\", \"4800.0\", \"5000.0 quiet\", \"5200.0 quiet\",", "          \"5700.0 ALARM\", _]", "}"], "today.hgl": ["application today", "", "use desk::{open_desk}", "", "fn prices() -> f64 {", "    for price in [46.0, 48.0, 50.0, 52.0, 57.0] {", "        yield 1s: price", "    }", "}", "", "fn holding() -> i64 {", "    yield 1s: 100", "    yield 5s: 120", "}", "", "fn day() -> str => open_desk(prices(), holding())", "", "eval day()"]};

const deskLines = FILES['desk.hgl'];
function excerpt(start, count) {
  const first = deskLines.findIndex(line => line.startsWith(start));
  if (first < 0) throw new Error('Missing HGL excerpt: ' + start);
  return deskLines.slice(first, first + count).map(s => ({ s }));
}

const deskNodes = {
  price: { x: 260, y: 340, label: 'price', kind: 'input' },
  shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
  avg: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
  val: { x: 690, y: 690, label: 'value', kind: 'calc' },
  alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
  screen: { x: 1610, y: 500 },
  note: { x: 690, y: 180, label: 'session note', kind: 'calc' },
};
const screenIn = { x: 1570, y: 500 };
const connections = [
  ['price', 'val', { fromDy: 24, toDy: -24 }],
  ['shares', 'val', { toDy: 14 }],
  ['price', 'avg', { fromDy: 6 }],
  ['price', 'alert', { fromDy: -20, toDy: -20 }],
  ['avg', 'alert', { toDy: 24 }],
  ['val', 'screen', { toDy: 24 }],
  ['alert', 'screen', { toDy: -24 }],
];
function deskGraph({ values = {}, glows = {}, session = false } = {}) {
  for (const [from, to, options] of connections) {
    edge(deskNodes[from], to === 'screen' ? screenIn : deskNodes[to], options);
  }
  if (session) {
    edge(deskNodes.price, deskNodes.note, { fromDy: -32 });
    node(deskNodes.note);
  }
  for (const key of ['price', 'shares', 'avg', 'val', 'alert']) {
    node(deskNodes[key], { value: values[key], glow: glows[key] });
  }
  const { x, y } = deskNodes.screen;
  const shown = values.screen;
  box(x - 180, y - 75, 360, 150, {
    r: 22, fill: '#0c1118', stroke: '#6a819c', width: 4, glow: glows.screen,
  });
  text('screen', x, shown ? y - 36 : y, { size: shown ? 30 : 40, align: 'center', color: COL.muted });
  if (shown) text(shown, x, y + 22, { size: 46, weight: 600, align: 'center', max: 336 });
}

function trace(y, rows, elapsed) {
  const count = rows[0][1].length;
  const active = elapsed.findLastIndex(age => age >= 0);
  const width = 1390 / count;
  rows.forEach(([label, cells], row) => {
    const cy = y + row * 66;
    text(label, 370, cy + 29, {
      size: 30, color: row === rows.length - 1 ? COL.calc : COL.muted, align: 'right',
    });
    cells.forEach((value, col) => {
      const x = 392 + col * width;
      const visible = col <= active;
      const current = col === active;
      box(x, cy, width - 10, 58, {
        alpha: visible ? 1 : .35, stroke: current ? COL.tick : COL.line,
        glow: current ? flash(elapsed[col], .8) : 0,
      });
      if (visible) {
        text(value, x + (width - 10) / 2, cy + 29, {
          size: 30, weight: 500, align: 'center', max: width - 22,
          color: value.includes('ALARM') ? COL.bad : value === '–' ? COL.muted : COL.ink,
        });
      }
    });
  });
}

scene('wiring', (t, c) => {
  heading('Nodes and when');
  if (c('wire') < 0) {
    deskGraph({ values: { price: '52', shares: '100', avg: '50', val: '5,200', alert: 'quiet', screen: '5200.0 quiet' } });
    return;
  }
  code(120, 195, 1680, excerpt('export fn desk(', 6), { size: 38, lh: 55 });
  withAlpha(rise(c('node')), () => {
    code(120, 610, 1680, excerpt('fn last_three(', 3), {
      size: 38, lh: 55, active: 1, activeAlpha: rise(c('window')),
    });
  });
});

scene('wake', (t, c) => {
  heading('Which input wakes the node?');
  code(120, 165, 940, excerpt('fn value_on_price(', 5), {
    size: 30, lh: 42, active: 1, activeAlpha: rise(c('selector')),
  });
  const price = { ...deskNodes.price, x: 1260, y: 220 };
  const shares = { ...deskNodes.shares, x: 1260, y: 370 };
  const value = { ...deskNodes.val, x: 1610, y: 295 };
  const priceFlash = Math.max(flash(c('first')), flash(c('quote')), flash(c('equal')));
  edge(price, value, { live: priceFlash });
  edge(shares, value);
  node(price, { glow: priceFlash });
  node(shares, { glow: flash(c('holding')) });
  node(value, { glow: Math.max(flash(c('quote')), flash(c('equal'))) });
  withAlpha(rise(c('first')), () => {
    code(120, 460, 1680, excerpt('test only_a_price', 6), { size: 28, lh: 34 });
    trace(730, [
      ['price', ['52', '–', '57', '57']],
      ['shares', ['–', '120', '–', '–']],
      ['value', ['–', '–', '6,840', '6,840']],
    ], ['first', 'holding', 'quote', 'equal'].map(c));
  });
});

scene('ready', (t, c) => {
  heading('What has a value?');
  const body = c('guard') >= 0;
  code(120, 165, 1680, excerpt('fn show_early(', 6), {
    size: 33, lh: 36, active: body ? 2 : 1,
    activeAlpha: rise(body ? c('guard') : c('admit')),
  });
  withAlpha(rise(c('example')), () => {
    code(120, 465, 1680, excerpt('test a_value_can', 6), { size: 28, lh: 33 });
  });
  withAlpha(rise(c('early')), () => {
    trace(730, [
      ['value', ['4,600', '4,800', '5,000', '–']],
      ['alert', ['–', '–', '–', 'quiet']],
      ['screen', ['4600.0', '4800.0', '5000.0', '5000.0 quiet']],
    ], ['early', 'second', 'third', 'later'].map(c));
  });
});

scene('result', (t, c) => {
  heading('One result in a cycle');
  const alarm = c('alarm') >= 0;
  code(120, 175, 1680, excerpt('fn desk_alert(', 4), {
    size: 39, lh: 64, active: alarm ? 1 : 2,
    activeAlpha: rise(alarm ? c('alarm') + .3 : c('quiet')),
  });
  code(120, 480, 1680, excerpt('test the_first_return', 6), {
    size: 33, lh: 38, active: 4, activeAlpha: rise(c('once')),
  });
  withAlpha(rise(c('quiet')), () => {
    node({ ...deskNodes.alert, x: 960, y: 860 }, {
      value: alarm ? 'ALARM' : 'quiet', valueColor: alarm ? COL.bad : COL.ink,
      glow: flash(alarm ? c('alarm') : c('quiet')),
    });
  });
});

scene('lifetime', (t, c) => {
  heading('Start and stop');
  const phase = ['before', 'middle', 'close'].findLastIndex(cue => c(cue) >= 0);
  code(120, 165, 1680, excerpt('fn session_note(', 7), {
    size: 36, lh: 53, active: [1, 2, 4][phase] ?? null,
  });
  if (phase < 0) return;
  arrow(225, 705, 1695, 705);
  const empty = c('empty') >= 0;
  ['start', 'trading', 'stop'].forEach((label, i) => {
    const x = 330 + i * 630;
    if (phase === i) dot(x, 705);
    text(label, x, 756, { size: 38, align: 'center', color: phase === i ? COL.tick : COL.muted });
  });
  text(empty ? 'session without a quote' : 'session with prices', 960, 850, {
    size: 34, align: 'center', color: COL.muted,
  });
  text('desk open', 330, 810, { size: 33, align: 'center' });
  if (phase === 2 && !empty) text('closing price 57.0', 1590, 810, { size: 33, align: 'center' });
});

scene('together', (t, c) => {
  heading('The desk through a session');
  if (c('early') < 0) {
    ctx.save();
    ctx.translate(387, 130);
    ctx.scale(.6, .6);
    deskGraph({ session: true });
    ctx.restore();
    code(120, 615, 1680, excerpt('export fn open_desk(', 7), { size: 34, lh: 40 });
    return;
  }
  code(120, 165, 1680, excerpt('test the_new_desk', 7), {
    size: 34, lh: 53, active: 5, activeAlpha: rise(c('test')),
  });
  trace(680, [
    ['price', ['46', '48', '50', '52', '57', '–']],
    ['shares', ['100', '–', '–', '–', '–', '120']],
    ['screen', ['4600.0', '4800.0', '5000.0 quiet', '5200.0 quiet', '5700.0 ALARM', '–']],
  ], ['early', 'second', 'third', 'fourth', 'fifth', 'buy'].map(c));
});

scene('next', (t, c) => {
  const title = rise(c('remember'), 2.8);
  withAlpha(1 - title, () => deskGraph({ glows: { avg: rise(c('remember')) } }));
  withAlpha(title, () => text('Next: What the node keeps', 960, 520, {
    size: 78, weight: 700, align: 'center',
  }));
});
