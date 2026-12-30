// Episode 7. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}"], "refusals.hgl": ["module refusals", "", "use desk::{desk}", "", "errors {", "    \"price.refused\",", "}", "", "const fn checked(given: f64) -> result<f64, error> {", "    if given <= 0.0 {", "        let message = format(\"refused price {}\", given)", "        return err(error(message: message, code: \"price.refused\"))", "    }", "    return ok(given)", "}", "", "fn checked_desk(given: f64, shares: i64) -> str {", "    let outcome = checked(given)", "    return desk(ok_value(outcome), shares)", "}", "", "fn refusal(given: f64) -> str {", "    let outcome = checked(given)", "    return err_value(outcome).message", "}", "", "test a_refusal_leaves_the_desk_history_in_place {", "    assert eval checked_desk(", "        given: [46.0, 48.0, 50.0, -1.0, 52.0, 57.0, 59.0],", "        shares: [100],", "    ) == [_, _, \"5000.0 quiet\", _, \"5200.0 quiet\",", "          \"5700.0 ALARM\", \"5900.0 quiet\"]", "}", "", "test the_refusal_wire_ticks_only_for_a_bad_price {", "    assert eval refusal([50.0, -1.0, 52.0])", "        == [_, \"refused price -1.0\", _]", "}", "", "fn labelled_price(price: f64) -> str {", "    inject global_state", "    when {", "        let symbol: str = get<str>(global_state, \"symbol\")", "        return format(\"{} {}\", symbol, price)", "    }", "}", "", "fn with_symbol(price: f64) -> str {", "    inject global_state", "    put(global_state, \"symbol\", \"ABC\")", "    return labelled_price(price)", "}", "", "fn symbol_read_failed(price: f64) -> bool {", "    inject global_state", "    when modified(price) {", "        let outcome = get<str>(global_state, \"symbol\")", "        return is_err(outcome)", "    }", "}", "", "test a_written_type_reads_the_symbol_as_text {", "    assert eval with_symbol([50.0]) == [\"ABC 50.0\"]", "}", "", "test an_inferred_read_can_report_a_missing_symbol {", "    assert eval symbol_read_failed([50.0]) == [true]", "}"], "restart.hgl": ["module restart", "", "use desk::{desk}", "", "errors {", "    \"price.not_positive\",", "}", "", "const fn sane(given: f64) -> f64", "    expect given > 0.0 raises \"price.not_positive\"", "=> given", "", "const fn tried(given: f64) -> result<f64, error>", "    expect given > 0.0 raises \"price.not_positive\"", "=> ok(given)", "", "fn price_desk(given: f64) -> str => desk(sane(given), 100)", "", "fn protected_desk(given: f64) -> str {", "    let seen = capture(price_desk, given)", "    return seen.value", "}", "", "fn fault_code(given: f64) -> str {", "    let seen = capture(price_desk, given)", "    return seen.error.code", "}", "", "test a_failed_expect_ends_the_uncaptured_run {", "    assert raises(\"price.not_positive\") {", "        eval price_desk([46.0, 48.0, 50.0, -1.0, 52.0])", "    }", "}", "", "test the_captured_desk_needs_three_fresh_prices {", "    assert eval protected_desk([46.0, 48.0, 50.0, -1.0, 52.0, 57.0, 59.0])", "        == [_, _, \"5000.0 quiet\", _, _, _, \"5900.0 quiet\"]", "}", "", "test the_failure_appears_on_the_error_output {", "    assert eval fault_code([46.0, 48.0, 50.0, -1.0, 52.0, 57.0, 59.0])", "        == [_, _, _, \"price.not_positive\", _, _, _]", "}", "", "fn good(given: f64) -> f64 => ok_value(tried(given))", "", "fn refused(given: f64) -> str => err_value(tried(given)).code", "", "test a_result_carries_the_failed_rule {", "    assert eval good([50.0, -1.0, 52.0]) == [50.0, _, 52.0]", "    assert eval refused([50.0, -1.0, 52.0]) == [_, \"price.not_positive\", _]", "}"]};
const prices = ['46', '48', '50', '−1', '52', '57', '59'];
const refusedLines = ['_', '_', '5000.0 quiet', '_', '5200.0 quiet', '5700.0 ALARM', '5900.0 quiet'];
const capturedLines = ['_', '_', '5000.0 quiet', '_', '_', '_', '5900.0 quiet'];

function excerpt(file, start) {
  const lines = FILES[file + '.hgl'];
  const first = lines.findIndex(line => line.startsWith(start));
  if (first < 0) throw new Error('Missing HGL excerpt: ' + start);
  const end = lines.indexOf('', first);
  return lines.slice(first, end < 0 ? lines.length : end);
}

function showCode(file, start, active = null, y = 155) {
  const lines = excerpt(file, start);
  hglCode(120, y, 1680, lines.map(s => ({ s })), { size: 30, lh: 39, active });
}

const graph = {
  price: { x: 260, y: 340, label: 'price', kind: 'input' },
  shares: { x: 260, y: 690, label: 'shares', kind: 'input' },
  average: { x: 690, y: 460, label: 'average of 3', kind: 'calc' },
  value: { x: 690, y: 690, label: 'value', kind: 'calc' },
  alert: { x: 1130, y: 275, label: 'alert', kind: 'calc' },
};

function originalDesk() {
  const screen = { x: 1480, y: 500 };
  edge(graph.price, graph.average);
  edge(graph.price, graph.value, { fromDy: 24, toDy: -24 });
  edge(graph.shares, graph.value, { toDy: 14 });
  edge(graph.price, graph.alert, { fromDy: -20, toDy: -20 });
  edge(graph.average, graph.alert, { toDy: 24 });
  edge(graph.alert, screen, { toDy: -24 });
  edge(graph.value, screen, { toDy: 24 });
  const values = { price: '50', shares: '100', average: '48', value: '5000', alert: 'quiet' };
  for (const [id, point] of Object.entries(graph)) node(point, { value: values[id] });
  deskScreen(1340, 394, 460, [{ label: '', value: '5000.0 quiet' }], { size: 36, rh: 100 });
}

function pulse(from, to, age, options = {}) {
  edge(from, to, { ...options, pulse: age / 0.55, live: flash(age) });
}

function trace(y, rows, through = prices.length - 1) {
  const rowHeight = 78;
  box(120, y, 1680, rowHeight * (rows.length + 1) + 16);
  const cells = [['price', prices], ...rows];
  cells.forEach(([label, values], row) => {
    const cy = y + 8 + (row + 0.5) * rowHeight;
    text(label, 156, cy, { size: 28, color: COL.muted });
    values.slice(0, through + 1).forEach((value, i) => {
      const x = 420 + 200 * i;
      if (i === 4) box(x - 94, cy - 32, 188, 64, { fill: '#3a3220', stroke: null, r: 8 });
      text(value, x, cy, {
        size: 24, mono: true, align: 'center',
        color: i === 3 && row === 0 ? COL.bad : value === '_' ? COL.muted : COL.ink,
      });
    });
  });
}

scene('open', (t, c) => {
  heading('When things go wrong');
  withAlpha(0.4, () => originalDesk());
  withAlpha(rise(c('bad')), () => {
    node({ x: 260, y: 850, label: 'incoming price', kind: 'input' },
      { value: '−1', valueColor: COL.bad, glow: flash(c('bad')) });
  });
});

scene('refuse', (t, c, at) => {
  heading('A refusal on a wire');
  if (c('test') >= 0) {
    showCode('refusals', 'test a_refusal');
    showCode('refusals', 'test the_refusal_wire', null, 506);
    trace(748, [['desk line', refusedLines]]);
    return;
  }
  if (c('split') < 0) {
    showCode('refusals', 'const fn checked', c('ok') < 0 ? 0 : c('err') < 0 ? 5 : 3);
  } else {
    showCode('refusals', 'fn checked_desk', 2);
    showCode('refusals', 'fn refusal', 2, 382);
  }
  const step = track(t, [[-1, 0], [at('ok'), 0], [at('reject'), 1], [at('next'), 2]]);
  const rejected = step.v === 1;
  const input = { x: 260, y: 750, label: 'incoming price', kind: 'input' };
  const outcome = { x: 765, y: 750, label: 'result', kind: 'calc' };
  const desk = { x: 1220, y: 670, label: 'desk', kind: 'calc' };
  const message = { x: 1220, y: 875, label: 'refusal', kind: 'calc' };
  pulse(input, outcome, step.age);
  pulse(outcome, desk, rejected ? 99 : step.age - 0.55, { fromDy: -25 });
  pulse(outcome, message, rejected ? step.age - 0.55 : 99, { fromDy: 25 });
  node(input, { value: ['50', '−1', '52'][step.v], valueColor: rejected ? COL.bad : COL.ink });
  node(outcome, { value: rejected ? 'err' : 'ok', valueColor: rejected ? COL.bad : COL.good });
  node(desk, { value: step.v === 2 ? '5200.0' : '5000.0', dim: Number(rejected),
    note: rejected ? 'no price tick' : 'quiet' });
  node(message, { dim: Number(!rejected) });
  if (rejected) text('refused price −1.0', 1410, message.y, { size: 32, color: COL.bad });
});

scene('lookup', (t, c) => {
  heading('A read that can fail');
  const typed = c('typed') >= 0;
  const caption = c('caption') >= 0 && c('choice') < 0;
  if (caption) {
    showCode('refusals', 'fn with_symbol', 2);
    showCode('refusals', 'test a_written_type', 1, 550);
  } else if (typed) {
    showCode('refusals', 'fn labelled_price', 3);
  } else {
    showCode('refusals', 'fn symbol_read_failed', 3);
    showCode('refusals', 'test an_inferred_read', 1, 550);
  }
  const resultAlpha = typed ? Number(caption) * rise(c('caption')) : rise(c('infer'));
  withAlpha(resultAlpha, () => {
    deskScreen(540, 790, 840, [{ label: typed ? 'caption' : 'is_err',
      value: typed ? 'ABC 50.0' : 'true' }], { size: 38, rh: 76 });
  });
});

scene('fail', (t, c) => {
  heading('A rule on a call');
  if (c('same') >= 0) {
    showCode('restart', 'const fn sane', c('decides') >= 0 ? 0 : 1);
    showCode('restart', 'const fn tried', c('decides') >= 0 ? 0 : c('inside') >= 0 ? null : 1, 348);
    text('fails the call', 1760, 175 + 117 / 2 + 5, { size: 32, weight: 600, align: 'right', color: COL.bad, alpha: rise(c('decides'), 2.2) });
    text('carries the error', 1760, 368 + 117 / 2 + 5, { size: 32, weight: 600, align: 'right', color: COL.good, alpha: rise(c('decides'), 0.8) });
    withAlpha(rise(c('inside')), () => {
      const cols = ['50', '−1', '52'], rows = [['given', cols], ['ok', ['50.0', '_', '52.0']], ['err', ['_', 'price.not_positive', '_']]];
      box(120, 580, 1680, 300);
      rows.forEach(([label, cells], r) => {
        const y = 635 + r * 95; text(label, 170, y, { size: 32, color: COL.muted });
        cells.forEach((v, i) => text(v, [600, 1060, 1520][i], y, { size: 34, mono: true, align: 'center', alpha: rise(c('inside'), i * 0.7),
          color: v === '_' ? COL.muted : v === '−1' || r === 2 ? COL.bad : COL.ink }));
      });
    });
    return;
  }
  showCode('restart', 'const fn sane', 1);
  showCode('restart', 'fn price_desk', null, 348);
  showCode('restart', 'test a_failed_expect', c('assert') >= 0 ? 1 : null, 464);
  if (c('raise') >= 0) {
    trace(733, [['desk line', capturedLines]], 3);
    text('price.not_positive', 1020, 927, { size: 30, align: 'center', color: COL.bad });
  }
});

function windowCells(x, y, values) {
  values.forEach((value, i) => {
    const left = x + i * 105;
    box(left, y, 94, 76, { stroke: value ? COL.calc : COL.line, r: 10 });
    text(value, left + 47, y + 38, { size: 34, align: 'center' });
  });
}

scene('capture', (t, c, at) => {
  heading('Where the failure stops');
  showCode('restart', c('break') < 0 ? 'fn protected_desk' : 'fn fault_code', 1);
  const steps = [[-1, 0], [at('warm'), 1], [at('warm', 1), 2], [at('warm', 2), 3], [at('break'), 4]];
  const step = track(t, steps);
  const failed = step.v === 4;
  const gone = c('discard') >= 0;
  const input = { x: 260, y: 657, label: 'given', kind: 'input' };
  const part = { x: 762, y: 657, label: 'price_desk', kind: 'calc' };
  const value = { x: 1330, y: 586 };
  const error = { x: 1330, y: 796 };
  box(514, 465, 500, 455, { stroke: failed ? COL.bad : COL.calc, fill: null });
  text('capture', 546, 512, { size: 32, color: failed ? COL.bad : COL.calc });
  pulse(input, part, step.age);
  pulse(part, value, step.v === 3 ? step.age - 0.55 : 99, { fromDy: -22 });
  pulse(part, error, failed ? step.age - 0.55 : 99, { fromDy: 22 });
  node(input, { value: ['', '46', '48', '50', '−1'][step.v], valueColor: failed ? COL.bad : COL.ink });
  if (gone) {
    text('instance ended', 764, 674, { size: 38, align: 'center', color: COL.bad });
  } else {
    node(part, { value: failed ? 'failed' : '', valueColor: COL.bad });
    windowCells(608, 774, ['46', '48', '50'].map((price, i) => i < step.v ? price : ''));
  }
  deskScreen(1190, 482, 610, [
    { label: '.value', value: step.v >= 3 ? '5000.0 quiet' : '', old: failed ? 'held' : '' },
  ], { size: 36, rh: 92 });
  deskScreen(1190, 692, 610, [
    { label: '.error', value: failed ? 'price.not_positive' : '', color: COL.bad },
  ], { size: 36, rh: 92, title: 'failure report' });
});

scene('fresh', (t, c, at) => {
  heading('The next three prices');
  showCode('restart', 'test the_captured_desk', 2);
  if (c('compare') >= 0) {
    trace(500, [['result desk', refusedLines], ['captured desk', capturedLines]]);
    if (c('next') >= 0) text('Next: Testing time', 960, 914, { size: 52, align: 'center' });
    return;
  }
  const step = track(t, [[-1, 0], [at('first'), 1], [at('second'), 2], [at('third'), 3]]);
  text('new price window', 350, 645, { size: 34, color: COL.calc });
  windowCells(350, 700, prices.slice(4).map((price, i) => step.v > i ? price : ''));
  deskScreen(1000, 615, 680, [
    { label: 'desk line', value: step.v === 3 ? '5900.0 quiet' : '5000.0 quiet',
      old: step.v < 3 ? 'held' : '' },
  ], { size: 40, glow: step.v === 3 ? flash(step.age) : 0 });
});
