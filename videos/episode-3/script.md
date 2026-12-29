# Episode 3: Nodes and when

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
Code on screen comes from `hgl/`.

## wiring: Where the work happens

Seen: the desk from episode 2 at price 52. Then the wiring of `desk` and the body of `last_three`.

(pause 0.3)
> [desk] A trading desk watches one price. It follows the value of its shares, keeps a running average, and raises an alarm when the price is more than three above that average.
(pause 0.5)
> [wire] Here is the function that connects the desk. Follow the price into the average. Follow the average into the alert. The return line connects the screen to the result of the desk.
(pause 0.6)
> [node] Open the average and look at the box that takes prices. Its function contains a when block. That makes it a node. The graph connects it. The node handles prices as they arrive.
(pause 0.6)
> [window] Here, when has no condition written beside it. A price arrives, and the block sends it into the window. The window supplies the three prices the mean will read.
(pause 0.6)
> When the graph is built, the price connection is already in place. The price itself arrives later, while the graph is running.
(pause 1.0)

## wake: Which input wakes the node?

Seen: `value_on_price` and its test. The price and shares have separate paths into the value box. The trace advances at each spoken tick.

> [mark] The desk wants to mark its holding when a quote arrives. A purchase changes the number of shares it holds. The next quote will put a value on that new holding.
(pause 0.5)
> [selector] The value node still takes two inputs. In the when header, modified price picks the price as the input that wakes this node. The body multiplies it by the shares on hand.
(pause 0.6)
> [first] Read the test from left to right. The first price is {52|fifty-two}. The desk has yet to receive the number of shares. By default the block needs both inputs to hold a value. This column stays empty.
(pause 0.7)
> [holding] Next the shares tick with {120|one hundred and twenty}. The holding is now available. The value node waits for a price tick.
(pause 0.6)
> Think of the empty price cell in this column as a gap in the arrivals. The price input still holds {52|fifty-two} from the column before.
(pause 0.6)
> [quote] Then a price of {57|fifty-seven} arrives. The block reads {120|one hundred and twenty} from the shares input, and returns {6,840|six thousand eight hundred and forty}.
(pause 0.6)
> [equal] Another quote comes in at {57|fifty-seven}. It is a new tick with the same number. The value node sends {6,840|six thousand eight hundred and forty} again.
(pause 1.0)

## ready: What has a value?

Seen: the screen gets a value while the alert is still empty. Show `show_early` and its test.

> [wait] At the start of the day, the desk can value the holding as soon as it has both a price and a share count. The alert has to wait for three prices. We can show the value while the average is filling.
(pause 0.6)
> [admit] In the screen node, when valid value means the block can run as soon as the value input is ready. A tick on either input wakes the node. The alert may still have no value when the block runs.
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

> [two] The alert node has two when blocks. The engine checks them in the order they are written. Both blocks need a price and an average.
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
> [middle] The empty when block makes this function a node. It does nothing as prices arrive, and sends no result to the screen. The price connection gives it access to the last quote at closing.
(pause 0.6)
> [close] Stop runs as the node shuts down. It checks valid price before reading the quote. If the last quote was {57|fifty-seven}, it prints closing price {57|fifty-seven}.
(pause 0.6)
> [empty] If the session ends before a quote arrives, the guard fails and the closing price is left out.
(pause 1.0)

## together: The desk through a session

Seen: the updated graph and `open_desk`. Then the full desk test, column by column.

> [connect] Here is the desk with the new nodes connected. The session note takes the price. The value node takes the price and shares. The alert takes the price and the average. The screen takes the value and the alert.
(pause 0.6)
> [early] The first price gives the screen a value. [second] The second price updates it, and the window now has two prices.
(pause 0.5)
> [third] On the third price the alert joins the value. [fourth] On the fourth, the value rises and the alert still says quiet. [fifth] On the fifth, the price reaches {57|fifty-seven} and the screen shows alarm.
(pause 0.6)
> [buy] The purchase is the last column. The share count moves from {100|one hundred} to {120|one hundred and twenty}, and the screen has no new line. The price has held at {57|fifty-seven} since the previous column.
(pause 0.6)
> [test] The underscore in the result list checks that silence. Each quoted line checks what the desk sent in its own cycle.
(pause 1.0)

## next: What the node keeps

Seen: the average lights up and gives way to the closing title.

> [remember] The average already keeps the last three prices. Next we look at what nodes keep between ticks, and how a node can read the value it sent last.
(pause 2.2)
