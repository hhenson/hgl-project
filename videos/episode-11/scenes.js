// Episode 11. Refresh FILES with ../examples/embed.py after editing hgl/.
const FILES = {"desk_channel.hgl": ["module desk_channel", "", "struct Quote {", "    symbol: str", "    price: f64", "}", "", "subscribe spot(symbol: str) -> f64", "feed link() -> str", "", "channel exchange(send: set<str>) -> atomic<Quote>", "", "adaptor market_desk serves spot, link {", "    spot = book(exchange(spot.keys))", "    link = named(exchange.status)", "}", "", "fn book(quote: atomic<Quote>) -> dict<str, f64> {", "    when {", "        return delta<dict<str, f64>>(updated: {quote.symbol: quote.price})", "    }", "}", "", "fn named(status: channel_status) -> str {", "    when modified(status) { return format(\"{}\", status) }", "}", "", "fn screen(symbol: str) -> f64 => spot(symbol)", "fn light() -> str => link()", "", "# The pretend exchange.", "", "feed asked() -> set<str>", "", "adaptor pretend serves exchange, asked {", "    exchange = recorded()", "    asked = exchange.send", "}", "", "fn recorded() -> atomic<Quote> {", "    yield 1us: Quote(symbol: \"ACME\", price: 50.0)", "    yield 1us: Quote(symbol: \"ACME\", price: 52.0)", "    yield 1us: Quote(symbol: \"ACME\", price: 57.0)", "}", "", "fn screen_and_asked(symbol: str) -> set<str> {", "    screen(symbol)", "    return asked()", "}", "", "test prices_come_in {", "    bind market_desk", "    bind pretend", "    assert eval screen(symbol: [\"ACME\"]) == [_, _, 50.0, 52.0, 57.0]", "}", "", "test the_link_is_up {", "    bind market_desk", "    bind pretend", "    assert eval light() == [\"connected\"]", "}", "", "# Three quotes wait before the desk opens.", "", "feed quotes_taken() -> f64", "feed quotes_together() -> atomic<list<f64>>", "", "fn opening() -> bool {", "    yield 0us: false", "    yield 5us: true", "}", "", "const fn price_of(quote: Quote) -> f64 => quote.price", "", "adaptor one_by_one serves quotes_taken {", "    let open = opening()", "    quotes_taken = if open { price_of(exchange({\"ACME\",})) }", "}", "", "adaptor newest serves quotes_taken {", "    let open = opening()", "    quotes_taken = if open { price_of(conflate(exchange({\"ACME\",}))) }", "}", "", "fn taken() -> f64 => quotes_taken()", "", "test one_in_each_cycle {", "    bind one_by_one", "    bind pretend", "    assert eval taken() == [_, _, _, _, _, 50.0, 52.0, 57.0]", "}", "", "test only_the_newest {", "    bind newest", "    bind pretend", "    assert eval taken() == [_, _, _, _, _, 57.0]", "}", "", "adaptor all_together serves quotes_together {", "    let open = opening()", "    quotes_together = if open { prices_of(burst(exchange({\"ACME\",}))) }", "}", "", "fn prices_of(quotes: atomic<list<Quote>>) -> atomic<list<f64>> {", "    when {", "        var prices: list<f64> = []", "        for quote in quotes { prices += [quote.price] }", "        return prices", "    }", "}", "", "test all_in_one_cycle {", "    bind all_together", "    bind pretend", "    assert eval quotes_together() == [_, _, _, _, _, [50.0, 52.0, 57.0]]", "}", "", "# What the desk sends.", "", "fn two_screens(first: str, second: str) -> set<str> {", "    let a = screen(first)", "    let b = screen(second)", "    return asked()", "}", "", "test the_wanted_symbols_go_out {", "    bind market_desk", "    bind pretend", "    assert eval two_screens(first: [\"ACME\"], second: [_, _, _, \"BOLT\"])", "        == [{\"ACME\",}, _, _, delta<set<str>>(added: {\"BOLT\",})]", "}", "", "# A link that drops and comes back.", "", "adaptor unsteady serves exchange {", "    exchange = recorded()", "    exchange.status = line()", "}", "", "fn line() -> result<channel_status, error> {", "    yield 2us: err(error(message: \"line down\"))", "    yield 1us: ok(channel_status.connecting)", "    yield 1us: ok(channel_status.connected)", "}", "", "test the_link_drops {", "    bind market_desk", "    bind unsteady", "    assert eval light() == [\"connected\", _, _, \"failed\", \"connecting\", \"connected\"]", "}"]};

function excerpt(start, count) {
  const source = FILES['desk_channel.hgl'];
  const index = source.findIndex(line => line.startsWith(start));
  if (index < 0) throw new Error('Missing HGL excerpt: ' + start);
  return source.slice(index, index + count).map(s => ({ s }));
}
const under = (lines, active, o = {}) => hglCode(110, 676, 1700, lines, { size: 31, lh: 42, active, ...o });

// The picture: screens, the adaptor, the connector on the edge of the program, the exchange outside.
function frame(alpha = 1) {
  withAlpha(alpha, () => {
    box(85, 152, 1190, 500, { fill: null, stroke: COL.muted, dash: [10, 10], r: 26 });
    text('one program', 1080, 625, { size: 28, color: COL.muted, align: 'right' });
  });
}
function screenAt(i, symbol, value, o = {}) {
  deskScreen(110, [200, 370][i], 360, [{ label: symbol, value, glow: o.glow || 0, color: o.color }], { title: o.title || 'screen ' + (i + 1), rh: 60, size: 38, alpha: o.alpha ?? 1 });
}
function adaptorBox(name, inside, alpha = 1, glow = 0) {
  withAlpha(alpha, () => {
    box(620, 220, 360, 340, { fill: COL.raised, stroke: COL.calc, width: 4, glow });
    text(name, 800, 262, { size: 34, weight: 600, align: 'center', color: COL.calc });
    text('adaptor', 800, 302, { size: 26, align: 'center', color: COL.muted });
    if (inside) { box(690, 350, 220, 110, { stroke: COL.calc, width: 2.5 }); text(inside, 800, 405, { size: 34, mono: true, align: 'center' }); }
  });
}
function connector(alpha, quotes = [], o = {}) {
  withAlpha(alpha, () => {
    box(1130, 200, 290, 380, { fill: '#141b27', stroke: COL.tick, width: 5, glow: o.glow || 0 });
    text('exchange', 1275, 240, { size: 34, weight: 600, align: 'center', color: COL.tick });
    text('channel', 1275, 278, { size: 26, align: 'center', color: COL.muted });
    for (let i = 0; i < 3; i++) {
      const y = 318 + i * 78, q = quotes[i];
      box(1160, y, 230, 64, { fill: q ? COL.raised : null, stroke: q ? COL.tick : COL.muted, width: q ? 3 : 1.5, r: 12 });
      if (q) { text('ACME', 1180, y + 33, { size: 27, color: COL.muted }); text(q, 1372, y + 33, { size: 34, weight: 600, align: 'right' }); }
    }
  });
}
function outside(alpha, label = 'the exchange', o = {}) {
  withAlpha(alpha, () => {
    box(1560, 250, 250, 280, { fill: null, stroke: o.color || COL.muted, width: 4, r: 40, glow: o.glow || 0 });
    label.split('\n').forEach((l, i, a) => text(l, 1685, 390 + (i - (a.length - 1) / 2) * 44, { size: 34, align: 'center', color: o.color || COL.ink }));
  });
}
const go = (x1, x2, y, p, color) => arrow(x1, y, x2, y, { p, color });

scene('open', (t, c) => {
  heading('The edge of the program');
  screenAt(0, 'ACME', '52'); screenAt(1, 'BOLT', '21'); adaptorBox('market_desk');
  go(476, 616, 270, 1, COL.input); go(616, 476, 450, 1, COL.tick);
  frame();
  outside(rise(c('outside')), 'the exchange', { glow: flash(c('outside')) });
  if (c('channel') >= 0) connector(rise(c('channel')), [], { glow: flash(c('channel')) });
  else withAlpha(rise(c('gap')), () => { box(1130, 200, 290, 380, { fill: '#0f1620', stroke: COL.tick, dash: [14, 12], width: 4 }); text('?', 1275, 390, { size: 96, weight: 600, align: 'center', color: COL.tick }); });
});

scene('out', (t, c) => {
  heading('What the desk sends');
  const bolt = c('send') >= 0;
  screenAt(0, 'ACME', ''); screenAt(1, 'BOLT', '', { alpha: bolt ? rise(c('send')) : 0, glow: flash(c('send')) });
  adaptorBox('market_desk', '', 1, flash(c('call')));
  go(476, 616, 270, 1, COL.input); go(476, 616, 440, bolt ? rise(c('send'), 0.4) : 0, COL.input);
  frame(); connector(1); outside(1);
  const p = rise(c('call'), 1.5), q = rise(c('send'), 0.9);
  go(984, 1126, 270, p, COL.input); go(1424, 1556, 300, p, COL.input);
  withAlpha(p, () => { text('ACME', 1056, 232, { size: 28, align: 'center', color: COL.input }); text('ACME', 1490, 262, { size: 28, align: 'center', color: COL.input }); });
  withAlpha(q, () => { text('BOLT', 1056, 312, { size: 28, align: 'center', color: COL.input }); text('BOLT', 1490, 342, { size: 28, align: 'center', color: COL.input }); });
  if (bolt) under(excerpt('test the_wanted_symbols', 5), 4, { size: 29, lh: 38 });
  else if (c('call') >= 0) under(excerpt('adaptor market_desk', 4), 1);
  else under(excerpt('channel exchange', 1), c('decl') >= 0 ? 0 : null);
});

scene('in', (t, c) => {
  heading('What comes back');
  const n = c('arrive') < 0.6 ? 0 : c('arrive') < 1.6 ? 1 : 2, took = c('take') >= 0.6, booked = c('book') >= 0;
  screenAt(0, 'ACME', c('book') >= 2.2 ? '50' : '', { glow: flash(c('book') - 2.2) });
  adaptorBox('market_desk', 'book', 1, Math.max(flash(c('take') - 0.8), flash(c('book'))));
  go(616, 476, 270, rise(c('book'), 1.6), COL.tick);
  frame(); connector(1, took ? ['52'] : ['50', '52'].slice(0, n), { glow: Math.max(flash(c('arrive') - 0.6), flash(c('arrive') - 1.6), flash(c('wake'))) }); outside(1);
  go(1556, 1424, 440, rise(c('arrive')), COL.tick);
  go(1126, 984, 440, rise(c('take')), COL.tick);
  withAlpha(rise(c('take'), 0.4), () => text('50', 1056, 402, { size: 34, weight: 600, align: 'center', color: COL.tick }));
  withAlpha(rise(c('wake')) * (c('take') >= 3 ? 0 : 1), () => text('a cycle starts', 800, 520, { size: 30, align: 'center', color: COL.tick }));
  if (booked) under(excerpt('fn book', 5), 2); else under(excerpt('adaptor market_desk', 4), 1);
});

scene('take', (t, c) => {
  heading('When several are waiting');
  const rows = [['each', 'exchange(…)', ['50', '52', '57']], ['burst', 'burst(exchange(…))', ['50  52  57', '', '']], ['newest', 'conflate(exchange(…))', ['57', '', '']]];
  withAlpha(rise(c('wait')), () => {
    text('waiting', 120, 215, { size: 32, color: COL.muted });
    ['50', '52', '57'].forEach((q, i) => { box(290 + i * 150, 180, 130, 70, { fill: COL.raised, stroke: COL.tick, width: 3, r: 12 }); text(q, 355 + i * 150, 216, { size: 36, weight: 600, align: 'center' }); });
  });
  ['first cycle', 'second cycle', 'third cycle'].forEach((h, i) => text(h, 960 + i * 330, 330, { size: 30, align: 'center', color: COL.muted }));
  rows.forEach(([cue, code, cells], r) => {
    const y = 420 + r * 125;
    withAlpha(rise(c(cue)), () => {
      hglLine(code, 120, y, 38);
      cells.forEach((v, i) => {
        box(815 + i * 330, y - 46, 290, 92, { fill: v ? COL.raised : null, stroke: v ? COL.tick : COL.muted, width: v ? 3 : 1.5, r: 14, glow: v ? flash(c(cue), 0.8 * i) : 0 });
        if (v) text(v, 960 + i * 330, y, { size: 38, weight: 600, align: 'center' });
      });
    });
  });
  withAlpha(rise(c('choose')), () => {
    text('a price on a screen: the newest is enough', 120, 860, { size: 34, color: COL.muted });
    text('an order: never drop one', 1810, 860, { size: 34, align: 'right', color: COL.tick });
  });
});

scene('link', (t, c) => {
  heading('When the line drops');
  const state = c('back') >= 0 ? 'connected' : c('again') >= 0 ? 'connecting' : c('down') >= 0 ? 'failed' : c('up') >= 0 ? 'connected' : '';
  const color = { connected: COL.good, failed: COL.bad, connecting: COL.tick, '': COL.muted }[state];
  const g = Math.max(flash(c('up')), flash(c('down')), flash(c('again')), flash(c('back')));
  screenAt(0, 'ACME', '52', { glow: flash(c('held')) });
  screenAt(1, 'link', state, { title: 'light', color, glow: g });
  adaptorBox('market_desk', 'named');
  go(616, 476, 270, 1, COL.tick); go(616, 476, 450, rise(c('status'), 2), color);
  go(1126, 984, 450, rise(c('status'), 1), color);
  frame(); connector(1); outside(1);
  const broken = state === 'failed' || state === 'connecting';
  if (!broken) { go(1556, 1424, 390, 1, COL.tick); }
  else { withAlpha(0.6, () => box(1440, 386, 100, 5, { stroke: null, fill: color, r: 2 })); text(state === 'failed' ? '✕' : '…', 1490, 350, { size: 56, weight: 700, align: 'center', color }); }
  if (c('up') >= 0) under(excerpt('test the_link_drops', 5), 3, { size: 29, lh: 38 }); else under(excerpt('adaptor market_desk', 4), 2);
});

scene('swap', (t, c) => {
  heading(c('real') >= 0 ? 'A real exchange' : 'A pretend exchange');
  const real = c('real') >= 0;
  screenAt(0, 'ACME', '52'); adaptorBox('market_desk', 'book', 1, flash(c('same')));
  go(476, 616, 245, 1, COL.input); go(616, 476, 300, 1, COL.tick);
  go(984, 1126, 270, 1, COL.input); go(1126, 984, 440, 1, COL.tick);
  frame(); connector(1, ['57']);
  go(1424, 1556, 300, 1, COL.input); go(1556, 1424, 440, 1, COL.tick);
  outside(rise(c('pretend')), real ? 'socket' : 'pretend', { color: real ? COL.tick : COL.calc, glow: Math.max(flash(c('pretend')), flash(c('real'))) });
  withAlpha(rise(c('pretend')), () => text(real ? 'native adaptor' : 'adaptor', 1685, 436, { size: 26, align: 'center', color: COL.muted }));
  if (c('same') >= 0) under(excerpt('adaptor market_desk', 4), null);
  else if (real) under([{ s: 'bind market_desk' }, { s: 'bind{max_pending: 500} socket{host: "venue.example"}' }], 1);
  else if (c('bind') >= 0) under(excerpt('test prices_come_in', 4), 2);
  else under(excerpt('adaptor pretend', 4), 1);
});
