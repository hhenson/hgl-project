# Episode 3: Nodes and when

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
Code on screen comes from `hgl/`.

## wiring: Where the work happens

Seen: the desk from episode 2 at price 52. Then the wiring of `desk` and the body of `last_three`.

(pause 0.3)
> [desk] The desk connects its boxes. [wire] The work gets done inside them.
(pause 0.5)
> [node] Open the average. The box that takes the prices has a {when|*when*} block. That makes it a node, and it handles each price as it arrives.
(pause 0.6)
> [window] This {when|*when*} has no condition beside it. A price arrives, and the block sends it into the window.
(pause 0.6)
> The graph is built once. The node runs again for every price.
(pause 0.6)
(pause 1.0)

## wake: Which input wakes the node?

Seen: `value_on_price` and its test. The price and shares have separate paths into the value box. The trace advances at each spoken tick.

> [mark] The desk wants to mark its holding when a quote arrives. A purchase changes the number of shares it holds. The next quote will put a value on that new holding.
(pause 0.5)
> [selector] The value node still takes two inputs. In the {when|*when*} header, modified price picks the price as the input that wakes this node. The body multiplies it by the shares on hand.
(pause 0.6)
> [first] Read the test from left to right. The first price is {52|fifty-two}. The desk has yet to receive the number of shares. By default the block needs both inputs to hold a value. This column stays empty.
(pause 0.7)
> [holding] Next the shares tick with {120|one hundred and twenty}. The holding is now available. The value node waits for a price tick.
(pause 0.6)
> The price input still holds {52|fifty-two} from the column before.
(pause 0.6)
> [quote] Then a price of {57|fifty-seven} arrives. The block reads {120|one hundred and twenty} from the shares input, and returns {6,840|six thousand eight hundred and forty}.
(pause 0.6)
> [equal] Another quote comes in at {57|fifty-seven}. It is a new tick with the same number. The value node sends {6,840|six thousand eight hundred and forty} again.
(pause 1.0)

## ready: What has a value?

Seen: the screen gets a value while the alert is still empty. Show `show_early` and its test.

> [wait] At the start of the day, the desk can value the holding as soon as it has both a price and a share count. The alert has to wait for three prices. We can show the value while the average is filling.
(pause 0.6)
> [admit] In the screen node, {when|*when*} valid value means the block can run as soon as the value input is ready. A tick on either input wakes the node. The alert may still have no value when the block runs.
(pause 0.6)
> [guard] Inside the block, valid alert tests whether the alert can be read. If it can, the screen puts it beside the value. Otherwise the screen shows the value on its own.
(pause 0.6)
> [example] This test gives the screen three values before the alert arrives.
(pause 0.5)
> [early] In the first column, the screen shows {4,600|four thousand six hundred}. [second] In the second it shows {4,800|four thousand eight hundred}. [third] In the third it shows {5,000|five thousand}.
(pause 0.6)
> [later] In this test the alert arrives on its own in the last column. The value input still holds {5,000|five thousand}. The screen wakes and puts quiet beside it.
(pause 1.0)

## result: One result in a cycle

Seen: `desk_alert` and its test. Highlight the condition and the line that returns on each price.

> [two] The alert node has two {when|*when*} blocks. The engine checks them in the order they are written. Both blocks need a price and an average.
(pause 0.6)
> [quiet] At {52|fifty-two}, the average is {50|fifty}. The gap is two. The first condition fails. The second block returns quiet.
(pause 0.7)
> [alarm] At {57|fifty-seven}, the average is {53|fifty-three}. The gap is four. The first block returns alarm and ends the evaluation there. The quiet block is never reached in that cycle.
(pause 0.6)
> [once] Even with two inputs ticking together, the node evaluates at most once in the cycle. It can publish at most one result. This cycle has one alarm for the screen.
(pause 1.0)

## lifetime: Start and stop

Seen: `session_note` above a timeline. The timeline moves from opening through trading to closing.

> [open] The desk can also leave a note when the session opens and closes. This node has a start block for the opening and a stop block for the close.
(pause 0.6)
> [before] Start runs once when the node starts. It runs before the inputs have values. Here it prints desk open.
(pause 0.6)
> [middle] The empty {when|*when*} block makes this function a node. It does nothing as prices arrive, and sends no result to the screen. The price connection gives it access to the last quote at closing.
(pause 0.6)
> [close] Stop runs as the node shuts down. It checks valid price before reading the quote. If the last quote was {57|fifty-seven}, it prints closing price {57|fifty-seven}.
(pause 0.6)
> [empty] If the session ends before a quote arrives, the guard fails and the closing price is left out.
(pause 1.0)

## together: The desk through a session

Seen: the updated graph and `open_desk`. Then the full desk test, column by column.

> [connect] With these nodes in place, the screen no longer waits for the average.
(pause 0.6)
> [early] It speaks at the first price, [second] and at the second.
(pause 0.5)
> [third] At the third the alert joins in. [fourth] The fourth is quiet, [fifth] and the fifth raises the alarm.
(pause 0.6)
> [buy] In the last column the desk buys twenty shares. No line comes out, because only a price wakes the value now.
(pause 0.6)
> [test] The underscore checks that silence.
(pause 1.0)

## next: What the node keeps

Seen: the average lights up and gives way to the closing title.

> [remember] The average already keeps the last three prices. Next we look at what nodes keep between ticks, and how a node can read the value it sent last.
(pause 2.2)
