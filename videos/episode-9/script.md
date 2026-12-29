# Episode 9: Services

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
Code excerpts come from `hgl/`. The response cards illustrate the test expectations.

## open: Split the desk

Seen: the familiar graph at 52. The price source moves left of a dividing line.

(pause 0.3)
> [desk] The trading desk holds a hundred shares. The price is fifty-two. On the screen, the holding is worth five thousand two hundred, and the alert is quiet.
(pause 0.5)
> [split] Put the price source on one side of the desk. On the other side sit the screen and the people who use the price. The screen still needs each new price. A colleague also wants to ask what a proposed holding is worth.
(pause 0.6)
> [title] Those are two different conversations. One continues as prices arrive. The other begins with a question and ends with an answer. In {HGL|H G L}, the service declaration gives each conversation its shape.
(pause 1.1)

## stream: Follow a price

Seen: the subscription declaration and the desk's call. The same graph follows the replay up to 57.

> [decl] The first declaration says subscribe. We call the service spot. The input is the symbol and the output is the price. The symbol here is Acme, the one share we watch.
(pause 0.6)
> [wire] The desk calls spot with the symbol, and wires the result into its price input. All the connections downstream of that input are the ones we already had. The holding still has its own input.
(pause 0.6)
> [fifty] The replay starts with forty-six, forty-eight, and fifty. At fifty the desk has enough history to show its first line. The hundred shares are worth five thousand.
(pause 0.6)
> [fiftytwo] The next price is fifty-two. It arrives through the same call. The holding is now worth five thousand two hundred.
(pause 0.6)
> [alarm] Then fifty-seven arrives, and the alert lights up. One call supplied the whole sequence. Each price after the first reached a desk that was already following this symbol.

(pause 0.6)
> [holding] A purchase can still change the number of shares. [purchase] In the test the holding goes from a hundred to a hundred and twenty after the last price. The screen then shows six thousand eight hundred and forty. It uses the price of fifty-seven that the subscription already supplied.
(pause 1.1)

## bind: Choose what serves the stream

Seen: the replay adaptor and the test binding. A second reader follows the same symbol. Then the fixed adaptor takes the replay's place.

> [replay] Here is the side that supplies those prices. It is an adaptor. The serves line names the interface it provides. This adaptor reads the replay and assigns a table to spot. Acme is the key in that table. Each replayed price updates its entry.
(pause 0.6)
> [bind] The test binds replay. That is where we choose the supplier. In an application the choice goes in a bind there. The desk's call has the same shape in either place.
(pause 0.6)
> [pair] Now a second reader joins. It asks for Acme too. In a test with two readers, the second one joins after forty-six has passed. Each cycle puts both prices on one line. From the moment both are following Acme, both see [shared48] forty-eight, then [shared50] fifty, [shared52] fifty-two, and [shared57] fifty-seven. Equal keys on this instance share the stream.
> [keys] The key names the instrument at the boundary. A lookup for a symbol with no entry has no price to give. The declaration says what kind of value will arrive, and the table says which symbols have values.
(pause 0.6)
> [fixed] Another test binds fixed. This adaptor has a single entry with the price fifty-two. Look at the reader in the two tests. Both call watched with Acme. The reader reads where the binding leads, and the adaptor supplies a table without referring to that reader.
(pause 1.1)

## ask: Ask for a valuation

Seen: the request declaration. The marking adaptor receives the quantities. Two reply cards arrive at the caller.

> [request] Now the colleague wants a valuation for a quantity. For this example, the marking desk uses the price of fifty-two throughout. The quantity is the input to a new declaration. This one says request.
(pause 0.6)
> [send] Send a hundred shares, then a hundred and twenty. Each tick of the quantity sends a request. Both questions can be on their way before either answer gets back.
(pause 0.6)
> [serve] The adaptor reads the requests and maps the same calculation over them. For each quantity, it multiplies by fifty-two and wraps the value in ok. Each request has a key of its own, and the reply goes back under that key.
(pause 0.6)
> [reply] At the caller, the response brings two fields together. One is the quantity that went out. The other is the outcome that came back. Here the first card pairs a hundred shares with five thousand two hundred. The next pairs a hundred and twenty with six thousand two hundred and forty.
> [trace] A request takes one cycle to reach the desk and one to come back, so the first two columns of the reply trace are empty. A question has been sent in each of those columns. The next two contain the responses. Reading the request field on the first response gives a hundred even though the input has already moved on to a hundred and twenty.
(pause 0.6)
> [equal] In another test, both quantities are a hundred, and a small function turns each reply into text. The two answers are equal, and each has its own place in the trace. A repeated quantity can be a new question.
(pause 1.1)

## timeout: When the answer is due

Seen: the short call and its test. The binding to the silent adaptor is highlighted, then a response card shows the timeout code.

> [short] A request declaration sets a default time to wait. The call can give a different one. This test uses three microseconds, so we can see the wait in a row of test columns.
(pause 0.6)
> [silent] The test binds a silent adaptor. It receives the request and supplies no reply. The time limit is measured from the moment the caller sent the quantity.
(pause 0.6)
> [error] The run supplies the timeout outcome. The reader uses the same outcome field that held the value in the successful case. This time it finds an error, and returns the error's code. The assertion checks for that code.
(pause 1.1)

## close: Two conversations

Seen: the stream leading into the original desk graph. Below it, one quantity and one reply move in opposite directions.

> [stream] On the left, the price supplier can keep sending prices while the desk follows Acme. The screen, average, and alert still belong to the desk.
(pause 0.5)
> [answer] Below, a quantity travels to the marking desk and a single outcome comes back for that quantity. The binding is where each conversation meets the code that serves it.
(pause 1.5)
