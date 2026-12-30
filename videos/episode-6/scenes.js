// Episode 6. Refresh FILES from hgl/ with examples/embed.py.
const FILES = {"desk.hgl": ["module desk", "", "const fn worth(price: f64, shares: i64) -> f64 => price * shares", "", "fn mean(last: rolling_window<f64, 3>) -> f64 {", "    when all_valid(last) { return (last[0] + last[1] + last[2]) / 3.0 }", "}", "", "const fn alarm(price: f64, average: f64) -> str =>", "    if price - average > 3.0 { \"ALARM\" } else { \"quiet\" }", "", "const fn screen(value: f64, alert: str) -> str => format(\"{} {}\", value, alert)", "", "fn last_three(price: f64) -> rolling_window<f64, 3> {", "    when { return price }", "}", "", "fn average_of_3(price: f64) -> f64 => mean(last_three(price))", "", "export fn desk(price: f64, shares: i64) -> str {", "    let value = worth(price, shares)", "    let average = average_of_3(price)", "    let alert = alarm(price, average)", "    return screen(value, alert)", "}", "", "test a_gap_of_four_is_an_alarm {", "    assert alarm(52.0, 50.0) == \"quiet\"", "    assert alarm(57.0, 53.0) == \"ALARM\"", "}", "", "test the_desk_follows {", "    assert eval desk(", "        price:  [46.0, 48.0, 50.0, 52.0, 57.0,   _],", "        shares: [ 100,    _,    _,    _,    _, 120],", "    ) == [_, _, \"5000.0 quiet\", \"5200.0 quiet\",", "                \"5700.0 ALARM\", \"6840.0 ALARM\"]", "}", "", "fn quote_panel(open: bool, price: f64) -> f64 => if open { price }", "", "test the_panel_opens_on_the_held_price {", "    assert eval quote_panel(", "        open:  [false, true,    _, false, true],", "        price: [ 50.0,    _, 52.0,  51.0,    _],", "    ) ==       [    _, 50.0, 52.0,     _, 51.0]", "}", "", "enum Instrument { share, bond }", "", "fn highest_price(price: f64) -> f64 {", "    state highest: f64 = 0.0", "    when {", "        if price > highest {", "            highest = price", "            return highest", "        }", "    }", "}", "", "fn instrument_panel(kind: Instrument, price: f64) -> f64 {", "    switch kind {", "        case .share: { return highest_price(price) }", "        case .bond: { return price }", "    }", "}", "", "test the_share_high_restarts {", "    assert eval instrument_panel(", "        kind: [Instrument.share, _, Instrument.share, Instrument.bond, _, Instrument.share, _],", "        price: [50.0, 52.0, 51.0, _, 49.0, _, 53.0],", "    ) == [50.0, 52.0, _, 51.0, 49.0, 49.0, 53.0]", "}", "", "fn retained_panel(kind: Instrument, price: f64) -> f64 {", "    let high = highest_price(price)", "    switch kind {", "        case .share: { return high }", "        case .bond: { return price }", "    }", "}", "", "test the_high_outside_the_switch_keeps_running {", "    assert eval retained_panel(", "        kind: [Instrument.share, _, Instrument.share, Instrument.bond, _, Instrument.share, _],", "        price: [50.0, 52.0, 51.0, _, 49.0, _, 53.0],", "    ) == [50.0, 52.0, _, 51.0, 49.0, 52.0, 53.0]", "    assert eval retained_panel(", "        kind: [Instrument.share, Instrument.bond, Instrument.share],", "        price: [50.0, 57.0, _],", "    ) == [50.0, 57.0, 57.0]", "}"]};
const source = FILES['desk.hgl'];

function excerpt(start, count, offset = 0) {
  const index = source.findIndex(line => line.startsWith(start));
  if (index < 0) throw new Error('Missing HGL excerpt: ' + start);
  return source.slice(index + offset, index + offset + count).map(s => ({ s }));
}

function cuesReached(c, marks) {
  return marks.filter(mark => c(mark) >= 0).length - 1;
}

function trace(y, rows, step, focus = step) {
  const x = 395, width = 1395 / rows[0][1].length, height = 53;
  for (let i = 0; i <= step; i++) {
    const left = x + i * width;
    if (i === focus) box(left, y, width - 8, height * (rows.length + 1),
      { fill: '#3a3220', stroke: COL.tick, r: 10 });
    text(String(i + 1), left + width / 2, y + height / 2,
      { size: 25, color: i === focus ? COL.tick : COL.muted, align: 'center' });
    rows.forEach(([, values], row) => {
      const value = values[i];
      text(value, left + width / 2, y + (row + 1.5) * height,
        { size: 33, align: 'center', color: value === '_' ? COL.muted : COL.ink });
    });
  }
  rows.forEach(([name], row) => text(name, x - 24, y + (row + 1.5) * height,
    { size: 30, align: 'right', color: COL.muted }));
}

function port(x, y, label, kind = 'calc') {
  return { x, y, label, kind };
}

scene('open', (t, c) => {
  heading('One price, two decisions');
  const price = port(260, 300, 'price', 'input');
  const shares = port(260, 575, 'shares', 'input');
  const average = port(690, 375, 'average of 3');
  const value = port(690, 575, 'value');
  const alert = port(1130, 270, 'alert');
  const screen = port(1540, 418, 'screen');
  withAlpha(0.35, () => {
    edge(price, average, { fromDy: 10 });
    edge(price, value, { fromDy: 27, toDy: -24 });
    edge(shares, value, { toDy: 14 });
    edge(price, alert, { fromDy: -24, toDy: -20 });
    edge(average, alert, { toDy: 23 });
    edge(value, screen, { toDy: 24 });
    edge(alert, screen, { toDy: -24 });
  });
  const calm = c('quiet') >= 0;
  [[price, calm ? '52' : '57'], [shares, '100'], [average, calm ? '50' : '53'], [value, calm ? '5,200' : '5,700'],
    [alert, calm ? 'quiet' : 'ALARM']].forEach(([n, v]) => node(n, { value: v, dim: n === alert ? 0 : 1, glow: n === alert ? flash(c(calm ? 'quiet' : 'alarm')) : 0 }));
  withAlpha(0.35, () => deskScreen(1400, 333, 370, [{ label: '', value: calm ? '5200.0 quiet' : '5700.0 ALARM', color: calm ? undefined : COL.bad }],
    { title: 'screen', rh: 85, size: 36 }));
  withAlpha(rise(c('alarm')), () => {
    hglCode(120, 700, 1680, excerpt('const fn alarm', 2), { size: 37, lh: 56, active: 1 });
    text(c('quiet') < 0 ? '57 − 53 = 4  →  ALARM' : '52 − 50 = 2  →  quiet',
      1755, 895, { size: 32, align: 'right', color: COL.tick });
  });
});

scene('gate', (t, c) => {
  heading('Open the quote panel');
  const marks = ['closed', 'opened', 'update', 'close', 'reopen'];
  const step = cuesReached(c, marks);
  const price = port(285, 514, 'price', 'input');
  const flag = port(820, 360, 'open', 'input');
  const result = port(820, 534, 'if');
  const open = [false, true, true, false, true][step];
  const held = ['50', '50', '52', '51', '51'][step];
  hglCode(120, 153, 1680, excerpt('fn quote_panel', 1), { size: 36, lh: 55 });
  arrow(flag.x, flag.y + NH / 2, result.x, result.y - NH / 2, { color: COL.input });
  if (open) {
    edge(price, result, { live: flash(c(marks[step])) });
    arrow(result.x + NW / 2, result.y, 1260, 514, { color: COL.tick });
  }
  node(price, { value: held });
  node(flag, { value: step < 0 ? '' : String(open) });
  node(result, { dim: open ? 0 : 1 });
  deskScreen(1260, 430, 510, [{ label: 'price', value: open ? held : '' }],
    { title: 'quote panel', rh: 88 });
  if (step >= 0) trace(665, [
    ['open input', ['false', 'true', '_', 'false', 'true']],
    ['price input', ['50', '_', '52', '51', '_']],
    ['panel publication', ['_', '50', '52', '_', '51']],
  ], step);
});

const kindTicks = ['share', '_', 'share', 'bond', '_', 'share', '_'];
const priceTicks = ['50', '52', '51', '_', '49', '_', '53'];
const localTicks = ['50', '52', '_', '51', '49', '49', '53'];
const retainedTicks = ['50', '52', '_', '51', '49', '52', '53'];

function panelGraph({ y, kind, price, high, panel, retained = false, glow = 0 }) {
  const quote = port(255, y + 125, 'price', 'input');
  const key = port(255, y - 40, 'kind', 'input');
  const tracker = port(retained ? 650 : 1050, y + 78, 'highest price');
  const share = kind === 'share';
  const left = retained ? 870 : 825;
  box(left, y - 99, 466, 324, { fill: null, stroke: COL.line });
  text('switch kind', left + 24, y - 73, { size: 27, color: COL.muted });
  arrow(395, y - 40, left, y - 40);
  if (retained || share) edge(quote, tracker, { live: glow * Number(share || retained) });
  const shareY = y + 78, bondY = y + 182;
  if (retained) {
    box(955, shareY - 32, 280, 64, { dash: share ? null : [10, 8], fill: share ? COL.raised : null });
    text('share · high', 1095, shareY, { size: 29, align: 'center', color: share ? COL.calc : COL.muted });
    if (share) arrow(790, shareY, 955, shareY, { color: COL.tick });
  } else {
    text('share', 1050, y - 23, { size: 29, align: 'center', color: share ? COL.calc : COL.muted });
    if (!share) box(910, y + 8, 280, 140, { fill: null, dash: [10, 8] });
  }
  box(955, bondY - 29, 280, 58, { dash: share ? [10, 8] : null, fill: share ? null : COL.raised });
  text('bond · price', 1095, bondY, { size: 29, align: 'center', color: share ? COL.muted : COL.calc });
  if (!share) arrow(395, y + 145, 955, bondY, { color: COL.tick });
  arrow(share && !retained ? 1190 : 1235, share ? shareY : bondY, 1430, y + 103,
    { color: COL.tick });
  node(key, { value: kind });
  node(quote, { value: price });
  if (retained || share) node(tracker, { value: high, glow });
  deskScreen(1430, y + 19, 345, [{ label: kind, value: panel, glow }],
    { title: 'instrument panel', rh: 87, size: 38 });
}

scene('route', (t, c) => {
  heading('Share or bond');
  const bond = c('active') >= 0;
  const high = c('high') >= 0;
  if (high) {
    hglCode(120, 162, 1680, excerpt('fn highest_price', 9), { size: 35, lh: 48, active: 3 });
  } else {
    hglCode(120, 162, 1680, excerpt('enum Instrument', 1), { size: 34, lh: 45 });
    withAlpha(rise(c('switch')), () => {
      hglCode(120, 280, 1680, excerpt('fn instrument_panel', 6), {
        size: 30, lh: 38, active: bond ? 3 : 2,
      });
      panelGraph({ y: 700, kind: bond ? 'bond' : 'share', price: '', high: '', panel: '' });
    });
  }
});

scene('restart', (t, c) => {
  heading('Return to the share');
  const marks = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  const step = Math.max(0, cuesReached(c, marks));
  panelGraph({
    y: 310, kind: ['share', 'share', 'share', 'bond', 'bond', 'share', 'share'][step],
    price: ['50', '52', '51', '51', '49', '49', '53'][step],
    high: ['50', '52', '52', '', '', '49', '53'][step],
    panel: ['50', '52', '52', '51', '49', '49', '53'][step],
    glow: localTicks[step] === '_' ? 0 : flash(c(marks[step])),
  });
  trace(625, [['kind input', kindTicks], ['price input', priceTicks],
    ['panel publication', localTicks]], step);
});

scene('keep', (t, c) => {
  heading('Keep the tracker outside');
  if (c('during') >= 0) {
    hglCode(120, 164, 1680, excerpt('        kind: [Instrument.share, Instrument.bond, Instrument.share]', 4, -1),
      { size: 31, lh: 47 });
    trace(430, [['kind input', ['share', 'bond', 'share']],
      ['price input', ['50', '57', '_']], ['panel publication', ['50', '57', '57']]], 2);
    return;
  }
  hglCode(120, 158, 1680, excerpt('fn retained_panel', 7), { size: 31, lh: 42, active: 1 });
  if (c('same') >= 0) {
    trace(570, [['kind input', kindTicks], ['price input', priceTicks],
      ['Tracker inside', localTicks], ['Tracker outside', retainedTicks]], 6, c('compare') >= 0 ? 5 : -1);
  } else {
    withAlpha(rise(c('outside')), () => panelGraph({
      y: 685, kind: 'bond', price: '49', high: '52', panel: '49', retained: true,
    }));
  }
});

scene('next', (t, c) => {
  const close = rise(c('next'));
  withAlpha(1 - close, () => {
    heading('A choice about lifetime');
    panelGraph({ y: 470, kind: 'share', price: '49', high: '52', panel: '52', retained: true });
  });
  withAlpha(close, () => {
    text('Next episode', 960, 410, { size: 42, align: 'center', color: COL.muted });
    text('When things go wrong', 960, 540, { size: 88, weight: 600, align: 'center' });
  });
});
