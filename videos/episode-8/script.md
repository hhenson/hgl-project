# Episode 8: Testing time

Read the scene and cue marks as in [episode 1](../episode-1/script.md). Code comes from `hgl/`. Times in the diagrams are elapsed from the start.

## open: A day at the desk

Seen: the episode 2 graph, then the desk at the fifth second and again six hours from the start.

> [desk] A trading desk watches one price. It starts the day with a hundred shares. Five quotes come in during the first five seconds.
> [fifth] On the fifth quote, the price is fifty-seven. The desk shows a value of five thousand seven hundred and raises an alert.
(pause 0.6)
> [close] There are no more quotes in this session. At the six-hour mark, the desk buys twenty shares. The price is still fifty-seven. The value is now six thousand eight hundred and forty.
> [question] Suppose the purchase were to arrive in the same instant as that last quote. Would the desk ever show five thousand seven hundred? We can put both versions of the day in a test.
(pause 0.8)

## timed: Give each tick a time

Seen: the timed test, with successive highlights on the prices, the shares and the expected trace.

> [test] This is the test for the first version. The expression after {eval|ih-val} names the desk and gives it the two input histories. Each entry has a time before its value.
> [first] At one second there are two entries, one on each input. Forty-six is the first price. One hundred is the first holding. The two times put those arrivals in the same engine cycle.
(pause 0.7)
> [shares] The next four prices each have a second of their own. The holding has just one more entry. Twenty-one thousand six hundred seconds is six hours from the start. That is when the new holding arrives.
> [expected] Read the right side in the same way. At three seconds, the desk should say five thousand, quiet. At four seconds it should say five thousand two hundred, quiet. The next two entries are the two alarm lines.
> [only] That list is the whole expected output trace. There is no entry at one or two seconds. There is also no entry between the last quote and the purchase. An extra publication in either gap would change the trace.
> The first two prices still matter. They are part of the average that makes the first line possible. The trace lets us check that those prices reached the desk and that the screen waited for the third.
(pause 0.8)

## clock: Two clocks

Seen: the elapsed schedule on one row. A second row shows the same cycles running one after the other.

> [schedule] Follow the test from left to right. First the engine sets the simulated clock to the first arrival. It runs that cycle, and then advances to the next arrival.
> [jump] After the fifth second, the next thing due here is the purchase. The clock moves straight to its time. The test has no intervening cycles to run in this example.
(pause 0.6)
> [wall] The top row shows the time inside the program. The bottom row shows the order of the work on your machine. It has one dot for each of the six times at which an input arrives.
> [cost] The machine still does the work for each arrival. It can do that work back to back. The hours inside the test pass as soon as that work is done.
> [assertion] When the evaluation is over, the assertion compares what came out with the times and values we wrote down. A line with the right value at the wrong time would fail this assertion.
(pause 0.8)

## together: Move the purchase

Seen: the original assertion gives way to the second one. The purchase moves to five seconds, and the final two output marks become one.

> [move] In the second test, move just the purchase. Put it at five seconds, alongside the price of fifty-seven. The two schedules now describe a different session.
> [combined] At five seconds the value uses fifty-seven and a hundred and twenty shares. The screen says six thousand eight hundred and forty, alarm. There is one line for that instant.
(pause 0.6)
> [compare] From the fifth second on, the first test required two lines at two different times. This test requires one. In both sessions the final value is the same. Checking only the last value would miss the difference.
> [record] Here the histories tell us exactly which case we are testing. We can keep both cases and repeat them whenever the desk changes.
> When you write a case like this, start with the two input times you care about. Then write down the whole output you expect, with the lines at those times. Here the single change to the holding history is enough to separate the cases.
(pause 0.8)

## sources: Run the day

Seen: the shared source functions and the simulated entry point. The elapsed schedule reappears with a visible six-hour mark.

> [source] So far the test has supplied the inputs directly. To run a day as an application, we give the same desk two sources. One supplies the prices. The other supplies the holding.
> [waits] In a source, each yield waits for the duration written beside it, then sends its value. Five waits of one second put the prices at seconds one through five.
> [relative] The holding starts after one second. Its second wait is twenty-one thousand five hundred and ninety-nine seconds. Add those two waits to get the time of the purchase. In the test we wrote that time from the start. Here we wrote the wait from the previous yield.
(pause 0.7)
> [sim] The application ends with {eval|ih-val} day. This selects simulated time for the whole application. The two sources follow the simulated clock, and the desk runs through the session without waiting for the wall clock to reach the close.
(pause 0.8)

## live: Run by the wall clock

Seen: the two entry points side by side. The same graph stays on screen as the live clock advances through the opening seconds.

> [entry] The live entry point calls the same day function with run. The sources and the desk are shared. The choice of clock sits at the entry point.
> [seconds] Now the waits take wall-clock time. In the opening seconds, the five prices arrive one second apart. The first screen publication comes with the third quote. The closing purchase is due six hours from the start.
(pause 0.7)
> [feed] Those live opening prices still come from our scripted source. The clock is live.
> [next] The desk has been one graph in one program. Next, we will split the work across services.
(pause 2.0)
