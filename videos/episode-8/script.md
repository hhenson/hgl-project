# Episode 8: Testing time

Read the scene and cue marks as in [episode 1](../episode-1/script.md). Code comes from `hgl/`. Times in the diagrams are elapsed from the start.

## open: A day at the desk

Seen: the episode 2 graph, then the desk at the fifth second and again six hours from the start.

> [desk] Five quotes come in during the first five seconds of the day. [fifth] The last one raises the alert.
(pause 0.6)
> [close] Six hours in, the desk buys twenty shares, and the value changes.
> [question] A test has to say when each of these happens, and nobody wants to wait six hours for it.
(pause 0.8)

## timed: Give each tick a time

Seen: the timed test, with successive highlights on the prices, the shares and the expected trace.

> [test] This is the test for the first version. The expression after {eval|ee-val} names the desk and gives it the two input histories. Each entry has a time before its value.
> [first] At one second there are two entries, one on each input. Forty-six is the first price. One hundred is the first holding. The two times put those arrivals in the same engine cycle.
(pause 0.7)
> [shares] The next four prices each have a second of their own. The holding has just one more entry. Twenty-one thousand six hundred seconds is six hours from the start. That is when the new holding arrives.
> [expected] The right side reads the same way: a time, then the line that the desk has to send at that time.
> [only] That list is the whole expected output trace. There is no entry at one or two seconds. There is also no entry between the last quote and the purchase. An extra publication in either gap would change the trace.
(pause 0.8)

## clock: Two clocks

Seen: the elapsed schedule on one row. A second row shows the same cycles running one after the other.

> [schedule] Follow the test from left to right. First the engine sets the simulated clock to the first arrival. It runs that cycle, and then advances to the next arrival.
> [jump] After the fifth second, the next thing due here is the purchase. The clock moves straight to its time. The test has no intervening cycles to run in this example.
(pause 0.6)
> [wall] The top row shows the time inside the program. The bottom row shows the order of the work on your machine. It has one dot for each of the six times at which an input arrives.
> [cost] The machine still does the work for each arrival. It can do that work back to back. The hours inside the test pass as soon as that work is done.
> [assertion] The assertion checks times as well as values. The right line at the wrong time fails.
(pause 0.8)

## together: Move the purchase

Seen: the original assertion gives way to the second one. The purchase moves to five seconds, and the final two output marks become one.

> [move] In the second test, move just the purchase. Put it at five seconds, alongside the price of fifty-seven. The two schedules now describe a different session.
> [combined] At five seconds the value uses fifty-seven and a hundred and twenty shares. The screen says six thousand eight hundred and forty, alarm. There is one line for that instant.
(pause 0.6)
> [compare] The first test required two lines, and this one requires one. The last value is the same in both, so a check of the last value alone would miss the difference.
(pause 0.8)

## sources: Run the day

Seen: the shared source functions and the simulated entry point. The elapsed schedule reappears with a visible six-hour mark.

> [source] To run the day as an application, the same desk gets two sources, one for the prices and one for the holding.
> [waits] In a source, each yield waits for the duration written beside it, then sends its value. Five waits of one second put the prices at seconds one through five.
> [relative] The holding starts after one second. Its second wait is twenty-one thousand five hundred and ninety-nine seconds. Add those two waits to get the time of the purchase. In the test we wrote that time from the start. Here we wrote the wait from the previous yield.
(pause 0.7)
> [sim] The application ends with {eval|ee-val} day. This selects simulated time for the whole application. The two sources follow the simulated clock, and the desk runs through the session without waiting for the wall clock to reach the close.
(pause 0.8)

## live: Run by the wall clock

Seen: the two entry points side by side. The same graph stays on screen as the live clock advances through the opening seconds.

> [entry] The live entry point calls the same day function with run. The sources and the desk are shared. The choice of clock sits at the entry point.
> [seconds] Now the waits take wall-clock time. In the opening seconds, the five prices arrive one second apart. The first screen publication comes with the third quote. The closing purchase is due six hours from the start.
(pause 0.7)
> [feed] Those live opening prices still come from our scripted source. The clock is live.
> [next] The desk has been one graph in one program. Next, we will split the work across services.
(pause 2.0)
