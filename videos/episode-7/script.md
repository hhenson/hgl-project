# Episode 7: When things go wrong

The scene names and marks follow episode 2. Displayed code comes from `hgl/`.

## open: The price that should never arrive

Seen: the episode 2 desk at price 50. The incoming price changes to minus one while the desk drawing holds its earlier reading.

(pause 0.5)
> [desk] The price is fifty, and all is quiet. [bad] Then the feed sends minus one. It is a number, so it fits on the wire. But this desk only takes prices greater than zero.
(pause 0.8)
(pause 0.7)
> [policy] There are two ways to deal with it. Turn it away before it reaches the desk, or let a part of the program fail. Watch the three prices in the window in each case.
(pause 0.6)
(pause 0.9)

## refuse: A refusal on a wire

Seen: the check, then its two readers. Good prices lead to the old desk, and the refusal has a row of its own.

> [check] Here is the check in front of the desk. Its return type is result. The first type in the brackets is what comes back on success. Here it is a price.
(pause 0.5)
> The second is what comes back on refusal. Here it is an error.
(pause 0.8)
> [ok] With a price of fifty, the return at the bottom wraps fifty in {ok|**okay**}.
(pause 0.5)
> [err] At minus one, the other return wraps an error. Every nonpositive price gets the same code. The message carries the number that came in.
(pause 0.6)
> Both returns fit the same result type. The reader can use the code to group refusals even when the messages contain different prices.
(pause 0.7)
> [split] Each reader takes the side of the result that it handles. One reader takes the okay value and feeds it to the desk. The other takes the error value and reads its message.
(pause 0.6)
> [reject] When the refusal arrives, only the message reader has a tick. The desk gets no new price.
(pause 1.0)
> [next] Now fifty-two arrives. The window holds the last three good prices, so the desk goes on as if nothing had happened.
(pause 0.8)
> [test] In the test, the column of minus one is silent, and the next one speaks.
(pause 0.5)
> The refusal has its own assertion.
(pause 1.0)

## lookup: A read that can fail

Seen: the symbol read without a written type, then the caption with the written type.

> [store] A result also comes back from a read that can fail. The desk keeps the symbol for its captions in global state. It asks for a string under the key symbol.
(pause 0.7)
> [infer] Here the name {outcome|**outcome**} has no written type. It gets the result of the read. We can ask whether it is an error. In this test the store has no symbol, so the answer is true.
(pause 0.8)
> [typed] We write str as the type of symbol. That asks for the plain string from the result, and the caption uses it directly.
(pause 0.6)
> [caption] Here the setup writes {ABC|A B C} under symbol before any prices arrive. Then the test sends fifty and checks the entire caption, including the space between the symbol and the price.
(pause 0.8)
> [choice] The type written after {get|**get**} tells the store what we are looking for. The type written after the name tells {HGL|H G L} that the rest of this block needs the value itself.
(pause 1.0)

## fail: A rule on a call

Seen: the expectation and the test of the uncaptured desk. The trace stops at minus one. Then the same line in a function that returns a result, and a trace that goes on.

> [expect] Now put the price rule inside the desk's price check. This time it uses {expect|**expect**}. The line says a price has to be greater than zero. When the rule holds, the function gives the price back.
(pause 0.6)
> The check sits in front of the window, so no bad price gets in.
(pause 0.7)
> [raise] When minus one arrives, the call raises price not positive. This is a failure of the call. The enclosing run ends here, so the price of fifty-two in the input list never reaches the desk.
(pause 0.9)
> [assert] The test asks for that specific failure. An ordinary equality assertion on the desk's output would only describe a trace. This assertion describes how the run ends.
(pause 0.9)
> [same] Now let the function return a result, and keep the line with {expect|**expect**} as it is. [inside] The error goes into that result, and the program runs on. Fifty-two still arrives.
(pause 0.6)
> [decides] The return type decides. A result carries the error. Any other type has no place for it, so the call fails.
(pause 1.0)

## capture: Where the failure stops

Seen: a frame surrounds the price check and the original desk. Two wires leave it. The price of minus one reaches the frame, the error wire ticks, and the desk inside disappears.

> [frame] Put {capture|**capture**} around the price check and the desk that uses it. Here {price_desk|**price desk**} is the part to run. {given|**Given**} is the price coming in. The screen line comes out on {value|**value**}. A failure comes out on {error|**error**}.
(pause 0.8)
> [warm] Three good prices fill the window, and the desk sends its line.
(pause 0.7)
> [break] At minus one, the same expectation fails. This time the failure stops at the frame. The error wire ticks, and {fault_code|**fault code**} reads the code from it. The value wire is quiet. The screen can still show the line it already received.
(pause 0.9)
> [discard] The part inside the frame ends. Its three prices go with it. The next input starts a clean instance of that part.
(pause 1.0)

## fresh: The next three prices

Seen: the window starts empty and fills again. Then the two desk traces appear together.

> [first] Fifty-two is the first price in the new window. There is one price in it, so there is no desk line yet. [second] Fifty-seven makes two. The desk still has no average to report.
(pause 0.8)
> [third] Fifty-nine makes three, and the desk speaks again.
(pause 0.8)
> [compare] Look at the column for fifty-two in the two traces. With the refusal sent around the desk, it speaks there. With the desk inside {capture|**capture**}, it waits for a new window.
(pause 0.6)
> Where you draw the frame decides which history the failure takes with it. A component that needs a history across this failure would keep that history outside the frame.
(pause 1.0)
> [next] Next, we will give tests a clock of their own.
(pause 2.2)
