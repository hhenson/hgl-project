# Episode 2: Meet HGL

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
All code and all output on the screen comes from the files in `hgl/`, which `../examples/capture.sh` makes.

The numbers, once, so that they can be checked (the same as in episode 1):

| cycle | price | shares | value | average | price − average | the desk says |
|---|---|---|---|---|---|---|
| 1 | 46 | 100 | 4,600 | | | |
| 2 | 48 | | 4,800 | | | |
| 3 | 50 | | 5,000 | 48 | 2 | 5000.0 quiet |
| 4 | 52 | | 5,200 | 50 | 2 | 5200.0 quiet |
| 5 | 57 | | 5,700 | 53 | 4 | 5700.0 ALARM |
| 6 | | 120 | 6,840 | | | 6840.0 ALARM |

## open: The desk becomes a program

Seen: the graph of episode 1 with its values at price 52. Then the title. Then the four promises.

(pause 0.3)
> [desk] A desk watches a price, and [three] three things depend on it: the value of its shares, an average, and an alert.
(pause 0.4)
> [prog] In this episode, the desk becomes a program.
(pause 0.5)
> [hgl] {HGL|H G L} is a language for programs whose inputs change over time.
(pause 1.0)
> [four] Episode one made four promises. [q1] You state what depends on what. [q2] One change is one step. [q3] The functions are pure. [q4] And a test is a list.
(pause 0.4)
> [keep] Here is how {HGL|H G L} keeps them.
(pause 0.6)

## values: Pure functions

Seen: `worth`, with 52 and 100 going in and 5200.0 coming out. Then the other two functions.

> [worth] We start with the value of the shares.
(pause 2.0)
> [f] An {f64|F sixty-four} is a number with a decimal point. [i] An {i64|I sixty-four} is a whole number.
(pause 0.4)
> [call] Give it {52|fifty-two} and {100|one hundred}, and it returns {5,200|five thousand two hundred}.
(pause 0.7)
> [rest] The desk needs two more: [r1] the alarm, [r2] and the text for the screen.
(pause 2.5)
> [const] The word const marks a function that works on plain values. [keeps] It has no memory of the call before.
(pause 0.4)
> [pure] All three are pure. The same input gives the same output.
(pause 1.6)

## time: Values over time

Seen: the first lines of `desk`; below them price and shares as lines over time, and the value that `worth` makes of them.

> [but] But the price at a desk does not stand still.
(pause 0.4)
> [fn] A function without const works on values over time. [price] In here, price means every price of the day, each at its own moment.
(pause 0.4)
> [hold] Between two prices, the last one stays, and it can be read at any time.
(pause 0.7)
> [give] Pass that price to worth, and [out] the result is a value over time as well.
(pause 0.8)
> [once] We wrote worth once, for plain numbers. [both] It works for both.
(pause 0.7)

## wire: What depends on what

Seen: the whole of `desk` on the left. Line by line, the graph is drawn on the right. Then the two arguments of `worth` change places, and the compiler refuses.

> [body] This is the whole desk. [adds] Each line adds a box to the graph, and [args] the arguments are its arrows.
(pause 6.2)
> [start] This function runs once, when the program starts. [builds] It builds the graph, and from then on the graph does the work.
(pause 0.7)
> [no] No line says when to update the value. [forget] So no line can forget it.
(pause 0.6)
> [ord] The order comes from the arrows. [o1] The average runs before the alarm, [o2] and the alarm runs before the screen.
(pause 0.9)
> [types] The compiler checks every arrow. [swap] Here the price and the shares have changed places.
(pause 0.6)
> [refuse] The program is refused before it runs, and [spot] the message points at the spot.
(pause 2.2)

## inside: A graph inside a box

Seen: the box "average of 3" opens and shows two boxes, `last_three` and `mean`, with prices moving through.

> [open] The average is a small graph of its own. [keep3] One box keeps the last three prices, and [mean] the next one takes their mean.
(pause 0.9)
> [node] Both boxes are nodes. [when] The {when|*when*} block of the first one runs each time a price arrives.
(pause 0.6)
> [mem] The three prices live in that node, [stay] and the mean reads them once there are three.
(pause 0.8)

## cycle: One change, one step

Seen: the graph at work, with a list of what it says. Prices 46 and 48: two boxes wait. 50: the first line. 52: the pulse in slow motion. Then 57, and 120 shares.

> [first] The first two prices are {46|forty-six} and {48|forty-eight}. [val] The value is there at once. [wait] The average waits for a third price, and the boxes behind it wait too.
(pause 0.6)
> [third] The third price is {50|fifty}. [line] Now every box has what it needs, and the desk says its first line.
(pause 1.0)
> [tick] Next comes {52|fifty-two}. [wakes] A tick wakes the boxes that read it. [order] Each box runs once, after everything it reads.
(pause 1.6)
> [one] One price went in, and one line came out.
(pause 0.6)
> [cyc] This round is called an engine cycle. [notime] Inside it, no time passes.
(pause 0.6)
> [never] The alarm never sees a new price beside an old average. [mix] In episode one, that mixture set off a false alarm.
(pause 0.8)
> [real] At {57|fifty-seven}, the gap is four, and the alarm is real.
(pause 1.6)
> [trade] Then the desk buys twenty shares. [two] Two boxes run. [reads] The screen reads the alert that is already there.
(pause 1.0)

## list: A test is a list

Seen: first the small test. Then the test of the desk, and under it the same lists as a table with one column for each cycle.

> [small] A pure function is tested with plain values.
(pause 1.6)
> [big] For the whole desk, each input is a list.
(pause 0.6)
> [col] One column is one engine cycle. [gap] An underscore means that nothing ticked.
(pause 0.7)
> [exp] The last list is what the desk should say. [silent] It begins with two silences, and the test checks those too.
(pause 0.5)
> [last] In the last column only the shares change, and the desk speaks again.
(pause 1.0)

## pass: The first test

Seen: a terminal: `hgl test`, and its output. Then the limit in `alarm` changes from 3 to 4, and the test runs again.

> [run] Now we run the tests. [cpp] The compiler turns the program into {C++|C plus plus}, builds it, and starts it.
(pause 0.8)
> [ok] Both tests pass.
(pause 0.8)
> [change] Now change the limit from three to four, and [again] run them again.
(pause 1.6)
> [bad] Both fail. [where] The desk said quiet, where the list says alarm.
(pause 0.6)
> [us] The columns of a test are a microsecond apart, so [five] four microseconds from the start is the fifth column.
(pause 1.0)

## day: The first run

Seen: the program `today` with its two sources. Then the terminal: `hgl run`, and four lines, each with its time.

> [src] To run the desk, we need a source of prices, and one of shares.
(pause 1.5)
> [yield] Each yield waits for a while, and then sends one value. [sec] So there is a price every second, and [buy] the purchase comes after the last of them.
(pause 0.7)
> [know] The desk itself does not know where its prices come from. [both] The test and the run use the same desk.
(pause 0.7)
> [eval] The last line starts the desk. [clock] With {eval|ee-val}, the engine sets the clock itself, so six seconds of trading are over at once.
(pause 0.6)
> [go] Here is the first run.
(pause 1.6)
> [quiet] There is no line for the first two seconds. [l1] Then two quiet lines, [l3] the alarm, [l4] and the purchase.
(pause 0.7)
> [same] These are the four lines from the test. [again] Run the day again, and you get them again.
(pause 0.6)
> [live] Write run in place of {eval|ee-val}, and the same desk follows the clock on the wall.
(pause 3.2)

## next: What comes next

Seen: the graph; the box that keeps the prices lights up. Then the closing title.

> [conn] This episode connected the boxes. [next] The next one opens them: nodes and {when|*when*}, where the work gets done.
(pause 2.6)
