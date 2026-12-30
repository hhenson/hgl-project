# Episode 10: Feed and publish

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
The picture is the one of episode 9: screens on the left, the adaptor on the right, what passes between them. Code comes from `hgl/`.

## open: One way only

Seen: a screen and an adaptor with an arrow each way. Then one arrow goes, then the other.

(pause 0.3)
> [both] A subscription goes both ways. The screen says what it wants, and the adaptor answers.
> [feed] Take away the question, and only the adaptor speaks. That is a feed. [publish] Take away the answer, and only the screens speak. That is a publish.
(pause 1.0)

## feed: What every screen needs

Seen: the declaration, then the adaptor with the instrument list and the accounts.

> [need] Some things are the same for every screen: the list of instruments, with the lot size of each, and the accounts that are open.
> [decl] The declaration takes no argument, because there is nothing to ask for. It only says what comes back.
(pause 0.4)
> [adaptor] One adaptor serves both lists. It assigns them, and every screen reads them. [who] It never learns how many screens there are.
(pause 1.0)

## late: A screen opens later

Seen: two instruments in the list. A second screen opens in the third cycle and has both. Then a third instrument is added.

> [first] The list arrives with two instruments, and the first screen has them. [open] A second screen opens later. It has the whole list in the same cycle.
(pause 0.5)
> [add] Then Core is added. [delta] Only Core travels, and both screens have three.
(pause 0.5)
> [trace] The test for the second screen shows both steps. First the whole list, then the one line that is new.
(pause 1.0)

## publish: What every trader tells

Seen: two traders send an instrument and a quantity each. The adaptor has both, each under a key.

> [tell] Now the other direction. Each trader reports a position, the instrument and the quantity held, and waits for nothing. [declp] So the declaration has an argument and no result.
(pause 0.4)
> [keys] The engine gives each trader a key. The adaptor reads the positions under those keys, as holding dot position.
> [apart] Both traders hold one hundred ACME. The positions are equal, and they stay apart, because the keys differ. The desk holds two hundred ACME.
(pause 1.0)

## pair: Both in one adaptor

Seen: the adaptor adds up the positions for each instrument and serves the totals as a feed. Then the test, column by column.

> [sum] An adaptor can serve several services. This one adds up the positions for each instrument, [total] and gives the totals back as a feed.
> [start] Before anyone reports, there are no totals. [one] The first trader reports one hundred ACME. [two] The second reports twenty BOLT. [three] Then the first reports one hundred and fifty ACME, which replaces the hundred.
(pause 1.0)

## four: The four patterns

Seen: a table of the four patterns: who speaks, and who gets an answer.

> [sub] Subscribe: the screen names what it wants, and screens that want the same share the answer. [req] Request: one question, one answer.
> [fd] Feed: nobody asks, and everybody reads. [pub] Publish: everybody tells, and nobody is answered.
(pause 0.5)
> [next] In all of these, the exchange was a list in the test. Next, a real one takes its place.
(pause 1.5)
