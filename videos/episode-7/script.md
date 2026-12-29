# Episode 7: When things go wrong

The scene names and marks follow episode 2. Displayed code comes from `hgl/`.

## open: The price that should never arrive

Seen: the episode 2 desk at price 50. The incoming price changes to minus one while the desk drawing holds its earlier reading.

(pause 0.5)
> [desk] The desk holds a hundred shares. The latest price is fifty, so the holding is worth five thousand. The screen says quiet.
(pause 0.8)
> [bad] Then the feed sends minus one. That is a number, and it fits on the price wire. But this desk only takes prices greater than zero.
(pause 0.7)
> [policy] There are two ways to turn a bad quote away. We can look at the quote before it reaches the desk and send a refusal.
(pause 0.6)
> Or we can give a part of the program a rule that must hold when it runs. Watch what happens to the desk's three-price history in each case.
(pause 0.9)

## refuse: A refusal on a wire

Seen: the check, then its two readers. Good prices lead to the old desk, and the refusal has a row of its own.

> [check] Here is the check in front of the desk. Its return type is result. The first type in the brackets is what comes back on success. Here it is a price.
(pause 0.5)
> The second is what comes back on refusal. Here it is an error.
(pause 0.8)
> [ok] With a price of fifty, the return at the bottom wraps fifty in okay.
(pause 0.5)
> [err] At minus one, the other return wraps an error. Every nonpositive price gets the same code. The message carries the number that came in.
(pause 0.6)
> Both returns fit the same result type. The reader can use the code to group refusals even when the messages contain different prices.
(pause 0.7)
> [split] Each reader takes the side of the result that it handles. One reader takes the okay value and feeds it to the desk. The other takes the error value and reads its message.
(pause 0.6)
> [reject] When the refusal arrives, only the message reader has a tick. The desk gets no new price.
(pause 1.0)
> [next] Now fifty-two arrives. The last three prices the desk has accepted are forty-eight, fifty, and fifty-two. Its average is fifty. The holding is worth fifty-two hundred and the alert stays quiet.
(pause 0.8)
> [test] This is the desk's expected trace. In the column for minus one, the desk line is silent. In the next column it already has enough history to speak.
(pause 0.5)
> The message has its own assertion, so a silent desk and a reported refusal are both checked.
(pause 1.0)

## lookup: A read that can fail

Seen: the symbol read without a written type, then the caption with the written type.

> [store] A result also comes back from a read that can fail. The desk keeps the symbol for its captions in global state. It asks for a string under the key symbol.
(pause 0.7)
> [infer] Here the name outcome has no written type. It gets the result of the read. We can ask whether it is an error. In this test the store has no symbol, so the answer is true.
(pause 0.8)
> [typed] We write str as the type of symbol. That asks for the plain string from the result, and the caption uses it directly.
(pause 0.6)
> [caption] Here the setup writes {ABC|A B C} under symbol before any prices arrive. Then the test sends fifty and checks the entire caption, including the space between the symbol and the price.
(pause 0.8)
> [choice] The type written after get tells the store what we are looking for. The type written after the name tells {HGL|H G L} that the rest of this block needs the value itself.
(pause 1.0)

## fail: A rule on a call

Seen: the expectation and the test of the uncaptured desk. The trace stops at minus one.

> [expect] Now put the price rule inside the desk's price check. This time it uses expect. The line says a price has to be greater than zero. When the rule holds, the function gives the price back.
(pause 0.6)
> Follow the argument to the desk. The price check sits on the way in, before any price reaches the window or the holding calculation.
(pause 0.7)
> [raise] When minus one arrives, the call raises price not positive. This is a failure of the call. The enclosing run ends here, so the price of fifty-two in the input list never reaches the desk.
(pause 0.9)
> [assert] The test asks for that specific failure. An ordinary equality assertion on the desk's output would only describe a trace. This assertion describes how the run ends.
(pause 1.0)

## capture: Where the failure stops

Seen: a frame surrounds the price check and the original desk. Two wires leave it. The price of minus one reaches the frame, the error wire ticks, and the desk inside disappears.

> [frame] Put capture around the price check and the desk that uses it. Here price desk names the part to run. Given is the price coming in. The screen line comes out on value. A failure comes out on error.
(pause 0.8)
> [warm] Start with forty-six, forty-eight, and fifty. The desk fills its three slots and sends the line at fifty. The screen draws what it received.
(pause 0.7)
> [break] At minus one, the same expectation fails. This time the failure stops at the frame. The error wire ticks, and fault code reads the code from it. The value wire is quiet. The screen can still show the line it already received.
(pause 0.9)
> [discard] The part inside the frame ends. Its three prices go with it. The next input starts a clean instance of that part.
(pause 1.0)

## fresh: The next three prices

Seen: the window starts empty and fills again. Then the two desk traces appear together.

> [first] Fifty-two is the first price in the new window. There is one price in it, so there is no desk line yet. [second] Fifty-seven makes two. The desk still has no average to report.
(pause 0.8)
> [third] Fifty-nine makes three. The new average is fifty-six. The gap is exactly three and the rule calls for more than three, so the alert is quiet. The holding is worth fifty-nine hundred.
(pause 0.8)
> [compare] Look at the column for fifty-two in the two traces. With the refusal sent around the desk, it speaks there. With the desk inside capture, it waits for a new window.
(pause 0.6)
> Where you draw the frame decides which history the failure takes with it. A component that needs a history across this failure would keep that history outside the frame.
(pause 1.0)
> [next] Next, we will give tests a clock of their own.
(pause 2.2)
