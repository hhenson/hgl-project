# Episode 1: Programs that react

How to read this file: `##` starts a scene (id, then title). "Seen" says what is on the screen.
Lines that start with `>` are spoken, one line for each thought; the voice reads a line as a whole.
`[name]` marks a moment that the pictures wait for. `{52|fifty-two}` is written as the first form in
the captions and spoken as the second. `(pause 0.8)` adds silence, in seconds, to the short pause that
follows every line. `(speed 0.95)` slows the voice a little until the scene ends. The build reads this file directly, so a change here changes the sound, the
captions and the timing. Tone, level and pace: see the rules at the top of `../SERIES.md`.

The numbers, once, so that they can be checked:

| price | shares | value = price × shares | average of last 3 | price − average | alert (more than 3) |
|---|---|---|---|---|---|
| 50 (after 46, 48) | 100 | 5,000 | 48 | 2 | quiet |
| 52 | 100 | 5,200 | 50 | 2 | quiet |
| 57 | 100 | 5,700 | 53 | 4 | alarm |
| 57 | 120 | 6,840 | 53 | 4 | alarm |

## sheet: A spreadsheet follows

Seen: a small spreadsheet: price 50, quantity 100, value 5,000 with its formula. The price is typed
over with 52; a pulse runs to the value, which becomes 5,200. Then the title.

(pause 0.3)
> [cells] Here is a spreadsheet with [names] a price, a quantity, and a value. [formula] The value is the price times the quantity.
(pause 0.3)
> [change] Change the price, and the value follows.
(pause 1.2)
> [nobody] Nobody wrote an instruction to update it. [what] The sheet knows what the value is, and it works out when to calculate it.
(pause 0.6)
> [whole] Whole programs can work that way. [title] The idea is called functional reactive programming.
(pause 1.0)

## desk: Three things depend on a price

Seen: the desk's screen with one price. The three things that depend on it appear one after another,
each with its small sum written out.

> [trade] A trading desk watches a price. [price] Right now it is {50|fifty}, and [three] three things depend on it.
(pause 0.4)
> [value] One is the value of what we hold. We have {100|one hundred} shares, so they are worth {5,000|five thousand}.
> [average] Another is the average of the last three prices. Those were {46, 48 and 50|forty-six, forty-eight and fifty}, so the average is {48|forty-eight}.
> [alert] The last is an alert, which goes off when the price is more than three above that average. [gap] The gap is two now, so the alert is quiet.
(pause 0.6)

## callbacks: The usual way

Seen: the callback code (made-up code, not a real language) builds up on the left; the desk's screen
stays on the right.

> [usual] The usual way to write this is with callbacks. [hand] A callback is a function that runs when something happens.
(pause 0.4)
> [store] When a new price arrives, we store it, [l1] update the value, [l2] check the alert, [l3] and update the average.
> [trade] When we buy or sell, we change the number of shares.
(pause 0.4)
> [short] This code can go wrong in three ways.
(pause 0.6)

## forgotten: A forgotten update

Seen: the trade callback runs. Shares go from 100 to 120. The value stays at 5,000 and is marked as
out of date; the true sum, 6,000, appears below.

> [first] The first is a forgotten update. [buy] We buy twenty more shares, so {100|one hundred} becomes {120|one hundred and twenty}.
(pause 0.3)
> [still] The screen still shows a value of {5,000|five thousand}, but the shares are now worth {6,000|six thousand}.
(pause 0.4)
> [who] The code that handles a trade never updates the value. [crash] Nothing crashes. The number stays wrong until the next price comes along and repairs it.
(pause 0.6)

## order: The wrong order

Seen: back to 100 shares. The price callback runs line by line, a marker beside the current line.
At "check the alert" the sum 52 − 48 = 4 is shown and the alarm goes on. Then the average becomes 50
and the true gap, 2, is shown.

> [second] The second is the wrong order. [back] We have {100|one hundred} shares again, and the price moves from {50 to 52|fifty to fifty-two}.
(pause 0.3)
> [val] The value is updated, [check] and then the alert is checked. [sum] It compares the new price, {52|fifty-two}, with the old average, {48|forty-eight}. [alarm] The gap is four, so the alarm goes off.
(pause 0.8)
> [avg] Only then does the average move to {50|fifty}. [gap] The true gap is two, and the alarm was false.
(pause 0.6)
> [swap] Swapping the two lines fixes this case, but [add] every line that we add brings back the question of order.
(pause 0.6)

## half: The half-updated view

Seen: the screen three times: before, in between, after. The middle one is stopped in the change (price
52, shares 100, value 5,000) and is marked "never true".

> [third] The third is a half-updated view. [slow] Stop that same change just after the price is stored.
> [says] The screen shows [s1] a price of {52|fifty-two}, [s2] {100|one hundred} shares, and [s3] a value of {5,000|five thousand}.
(pause 0.4)
> [true] That was never true. It is a mixture of the old and the new.
(pause 0.6)
> [blink] It may last for less than a blink, but [read] another part of the program can read it in that moment and act on it. The alert did exactly that.
(pause 0.7)

## turn: Values over time

Seen: the steps of the code beside an empty box; the box fills with what depends on what. Then a plain cut: the four
numbers of the desk become four lines over time, in steps. An upright line, a tick, crosses all four.

> [root] All three have the same cause. [steps] The program says what to do, and in which order. [nowhere] It never says what depends on what.
(pause 0.4)
> [around] So we turn it around, as the spreadsheet does, and [defs] state what each thing is.
(pause 0.8)
> [box] The price becomes a value over time: [p1] {46|forty-six}, [p2] {48|forty-eight}, [p3] {50|fifty}, [p4] {52|fifty-two}.
> [others] The value of our shares is a value over time as well, [oavg] and so are the average [oal] and the alert.
(pause 0.4)
> [tick] Each moment at which something changes is called a tick.
(pause 0.7)
> [fn] Functions connect these values. A function takes in values over time, and produces a new one.
(pause 0.6)

## graph: The graph

Seen: the graph is drawn node by node: price and shares on the left, value and average in the middle,
alert behind the average. The three definitions appear on the right as they are spoken.

> [draw] Drawn as a picture, this is a graph. [inputs] The price and the shares come in from outside.
> [gvalue] The value needs both of them. [gavg] The average needs the price. [galert] The alert needs the price and the average.
(pause 0.5)
> [arrow] Each arrow says that one thing depends on another, and [once] you state it once, where that thing is defined.
(pause 0.4)
> [see] The program can see the arrows too, so it can decide what to update, and in which order.
(pause 0.6)

## step: One change, one step

Seen: the pulse of a tick runs through the graph. The values inside the graph change one after another,
the screen on the right waits and then changes all at once. Then price 57 (a real alarm), then a trade
of 20 shares (only the value runs, the rest stays dark).

> [watch] Now the price ticks to {52|fifty-two}.
(pause 0.6)
> [mid] The value becomes {5,200|five thousand two hundred}, [midavg] and the average becomes {50|fifty}. [wait] The alert waits for the average, [run] and then it runs. The gap is two, so it stays quiet.
(pause 0.4)
> [flip] Only now does the screen change, all of it at once.
(pause 0.9)
> [single] Seen from outside, the whole wave is one step, and nobody can catch it half done.
(pause 0.8)
> [next] The next price is {57|fifty-seven}. [next2] The average becomes {53|fifty-three}, [next3] the gap is four, and this time the alarm is real.
(pause 1.0)
> [shares] When we buy twenty shares, only the value runs, because nothing else depends on them.
(pause 0.9)
> [caution] A system that keeps this promise is called [free] glitch-free. Not every reactive library does.
(pause 0.6)

## pure: The functional half

Seen: a function as a box with inputs and one output. Then a table: prices in, alerts out, row by row,
with a tick mark at the end. Then the same rows run again as a replay with the same results.

(speed 0.95)
> [half] That is the reactive half. The functional half is about the functions: they are pure.
(pause 0.3)
> [pure] The same input always gives the same output. [touch] Nothing else is touched.
(pause 0.6)
> [memory] The average has to remember three prices. [kept] The graph keeps that memory. It is built only from what came in.
(pause 0.6)
> [test] This turns a test into a list. These prices go in, and [out] these alerts come out.
(pause 0.3)
> [no] There is no screen, no network, and no waiting.
(pause 0.6)
> [replay] Keep yesterday's prices, and you can run yesterday again. The results are the same.
(pause 0.6)

## honest: Limits

Seen: three cards, one for each limit, each with a small moving picture. Then two curves side by side:
smooth, and in steps. (Source for the sentence on animation: Elliott and Hudak, "Functional Reactive
Animation", ICFP 1997, doi 10.1145/258948.258973.)

(speed 0.95)
> [fair] The model has limits.
(pause 0.3)
> [circle] A value that depends on itself needs a delay. It uses its own result from the step before.
(pause 0.4)
> [slowfn] A slow function holds up the whole step.
(pause 0.4)
> [world] And the graph ends at the edge of the program. Networks still fail. [sent] An order that has been sent stays sent.
(pause 0.8)
> [smooth] Functional reactive programming began in {1997|nineteen ninety-seven} with animation, where values change smoothly, at every instant.
(pause 0.4)
> [steps] Here they change in separate ticks. That suits prices, which arrive one at a time.
(pause 0.6)

## hgl: What comes next

Seen: the idea in two lines. Then the name HGL with its three parts, and the one-line function
`worth` (checked with `hgl check`, see hgl/desk.hgl). Then the closing title.

(speed 0.95)
> [idea] Say what depends on what, and [when] let the program work out when.
(pause 0.8)
> [library] Many languages have libraries for this. [hgl] {HGL|H G L} is a language built on it.
(pause 0.3)
> [h1] It has values over time, [h2] functions between them, [h3] and a graph that runs in steps.
(pause 0.6)
> [line] This line defines our value as the price times the shares.
(pause 1.0)
> [episode] In the next episode, the same desk becomes a real program in {HGL|H G L}.
(pause 2.2)
