// Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}", "", "test the_desk_through_the_day {", "    assert eval desk(", "        price: [1s: 46.0, 2s: 48.0, 3s: 50.0, 4s: 52.0, 5s: 57.0],", "        shares: [1s: 100, 6h: 120],", "    ) == [3s: \"5000.0 quiet\", 4s: \"5200.0 quiet\",", "          5s: \"5700.0 ALARM\", 6h: \"6840.0 ALARM\"]", "}", "", "test the_buy_arrives_with_the_last_price {", "    assert eval desk(", "        price: [1s: 46.0, 2s: 48.0, 3s: 50.0, 4s: 52.0, 5s: 57.0],", "        shares: [1s: 100, 5s: 120],", "    ) == [3s: \"5000.0 quiet\", 4s: \"5200.0 quiet\", 5s: \"6840.0 ALARM\"]", "}"], "eval_day.hgl": ["application eval_day", "", "use session::{day}", "", "eval day()"], "run_day.hgl": ["application run_day", "", "use session::{day}", "", "run day()"], "session.hgl": ["module session", "", "use desk::{desk}", "", "fn prices() -> f64 {", "    for price in [46.0, 48.0, 50.0, 52.0, 57.0] {", "        yield 1s: price", "    }", "}", "", "fn holding() -> i64 {", "    yield 1s: 100", "    yield 6h: 120", "}", "", "export fn day() -> str => desk(prices(), holding())"]};
const deskSource = FILES['desk.hgl'];

function testSource(name) {
  const start = deskSource.indexOf('test ' + name + ' {');
  const end = deskSource.indexOf('}', start);
  return deskSource.slice(start, end + 1);
}

const dayTest = testSource('the_desk_through_the_day');
const earlyTest = testSource('the_buy_arrives_with_the_last_price');

function outputTrace(source) {
  const expected = source.join('\n').split('==')[1];
  return Array.from(expected.matchAll(/(\d+)(s|h): "([\d.]+) (quiet|ALARM)"/g),
    ([, time, unit, value, alert]) => ({ seconds: Number(time) * (unit === 'h' ? 3600 : 1), value, alert }));
}

const dayTrace = outputTrace(dayTest);
const earlyTrace = outputTrace(earlyTest);

function sourcePanel(lines, y, active = null, x = 120, w = 1680, size = 35, lh = 59) {
  hglCode(x, y, w, lines.map(s => ({ s })), { size, lh, active });
}

// The desk geometry and edges from episode 2.
const graph = {
  price: { x: 260, y: 340, label: 'price', kind: 'input' },
  shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
  average: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
  value: { x: 690, y: 690, label: 'value', kind: 'calc' },
  alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
};
const screenInput = { x: 1570, y: 500 };

function drawDesk(seconds, age = 99) {
  const price = [46, 48, 50, 52, 57][Math.min(seconds, 5) - 1];
  const shares = seconds >= 21600 ? 120 : 100;
  const average = [48, 50, 53][Math.min(seconds, 5) - 3];
  const latest = dayTrace.findLast(row => row.seconds <= seconds);
  const tick = flash(age);
  const quoteTick = seconds >= 1 && seconds <= 5 ? tick : 0;
  edge(graph.price, graph.value, { fromDy: 24, toDy: -24, live: quoteTick });
  edge(graph.shares, graph.value, { toDy: 14, live: seconds === 1 || shares === 120 ? tick : 0 });
  edge(graph.price, graph.average, { fromDy: 6, live: quoteTick });
  edge(graph.price, graph.alert, { fromDy: -20, toDy: -20, live: quoteTick });
  edge(graph.average, graph.alert, { toDy: 24, live: average === undefined ? 0 : quoteTick });
  edge(graph.value, screenInput, { toDy: 24, live: latest ? tick : 0 });
  edge(graph.alert, screenInput, { toDy: -24, live: latest ? quoteTick : 0 });
  node(graph.price, { value: price ? String(price) : '', glow: quoteTick });
  node(graph.shares, { value: seconds ? String(shares) : '' });
  node(graph.average, { value: average === undefined ? '' : String(average) });
  node(graph.value, { value: price ? num(price * shares) : '' });
  node(graph.alert, { value: latest?.alert ?? '', valueColor: latest?.alert === 'ALARM' ? COL.bad : COL.ink });
  deskScreen(1430, 360, 360, [
    { label: 'value', value: latest ? num(Number(latest.value)) : '—' },
    { label: 'alert', value: latest?.alert ?? '—', color: latest?.alert === 'ALARM' ? COL.bad : COL.ink },
  ], { title: 'screen', size: 39, glow: latest ? tick : 0 });
}

function timeLabel(seconds) {
  return seconds === 21600 ? '6h' : seconds + 's';
}

// The long gap has a broken axis. The lower row shows cycle order.
function timeline(seconds, y, active = seconds.length, close = '6h') {
  arrow(170, y, 1170, y);
  arrow(1430, y, 1760, y);
  text('⋯', 1300, y, { size: 46, color: COL.muted, align: 'center' });
  seconds.forEach((s, i) => {
    const x = s === 21600 ? 1650 : 180 + s * 175;
    if (i < active) dot(x, y, 11);
    text(s === 21600 ? close : timeLabel(s), x, y - 42, { size: 32, align: 'center', color: i < active ? COL.ink : COL.muted });
  });
}

function publications(rows, y) {
  rows.forEach(({ seconds, value, alert }, i) => {
    const x = 120 + i * 420;
    box(x, y, 390, 104);
    text(timeLabel(seconds), x + 24, y + 30, { size: 25, color: COL.muted });
    text(value + ' ' + alert, x + 24, y + 71, { size: 34, mono: true, color: alert === 'ALARM' ? COL.bad : COL.ink });
  });
}

scene('open', (t, c) => {
  heading('Testing time');
  const closed = c('close') >= 0;
  const quoted = c('fifth') >= 0;
  drawDesk(closed ? 21600 : quoted ? 5 : 0, closed ? c('close') : quoted ? c('fifth') : 99);
  if (quoted) text(closed ? 'Six hours from the start' : 'The fifth second', 960, 850,
    { size: 39, color: COL.muted, align: 'center' });
});

scene('timed', (t, c) => {
  heading('A test with times');
  const active = c('only') >= 0 ? null : c('expected') >= 0 ? 4 : c('shares') >= 0 ? 3 : c('first') >= 0 ? 2 : 1;
  sourcePanel(dayTest, 180, active);
  withAlpha(rise(c('expected')), () => publications(dayTrace, 710));
});

scene('clock', (t, c) => {
  heading('Simulated time');
  const active = c('jump') >= 0 ? 6 : clamp(1 + Math.floor(c('schedule') * 0.8), 0, 5);
  text('Elapsed time inside the program', 150, 245, { size: 36, color: COL.muted });
  timeline([1, 2, 3, 4, 5, 21600], 400, active);
  withAlpha(rise(c('wall')), () => {
    text('Cycles in execution order', 150, 550, { size: 36, color: COL.muted });
    arrow(170, 650, 785, 650);
    for (let i = 0; i < 6; i++) dot(230 + i * 90, 650, 10);
  });
  withAlpha(rise(c('assertion')), () => publications(dayTrace, 790));
});

scene('together', (t, c) => {
  const combined = c('combined') >= 0;
  heading('A purchase at the fifth second');
  sourcePanel(c('move') >= 0 ? earlyTest : dayTest, 180, combined ? 4 : 3);
  publications(combined ? earlyTrace : dayTrace, 710);
});

scene('sources', (t, c) => {
  heading('The simulated application');
  const source = FILES['session.hgl'];
  const active = c('relative') >= 0 ? 8 : c('waits') >= 0 ? 2 : null;
  sourcePanel(source.slice(4), 164, active, 120, 1100, 31, 44);
  withAlpha(rise(c('sim')), () => {
    sourcePanel(FILES['eval_day.hgl'].slice(-1), 164, 0, 1260, 540, 41);
    timeline([1, 2, 3, 4, 5, 21600], 850, 6, '6h 1s');
  });
});

scene('live', (t, c) => {
  heading('The same day by the wall clock');
  sourcePanel(FILES['eval_day.hgl'].slice(-1), 156, null, 120, 800, 37);
  sourcePanel(FILES['run_day.hgl'].slice(-1), 156, 0, 1000, 800, 37);
  const elapsed = Math.max(0, c('seconds'));
  const seconds = Math.min(5, Math.floor(elapsed));
  ctx.save();
  ctx.translate(160, 120);
  ctx.scale(0.83, 0.83);
  drawDesk(seconds, elapsed - seconds);
  ctx.restore();
  text(seconds < 5 ? 'Elapsed  ' + seconds + 's' : 'Opening 5s', 960, 840,
    { size: 39, color: COL.muted, align: 'center' });
});
