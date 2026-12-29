# Episode 5: Many of everything

The scene names and marks follow episode 2. Displayed code comes from `hgl/desk.hgl`.

## open: One price

Seen: the episode 2 graph, then its screen at price 50.

(pause 0.3)
> [desk] A trading desk watches a price. It holds a hundred shares. The price tells the desk what the shares are worth.
(pause 0.4)
> The desk also keeps an average of the last three prices. It raises an alert when the price is more than three above that average.
(pause 0.8)
> [screen] Here is the desk from episode two. The price is fifty. The holding is worth five thousand, and the alert is quiet.
(pause 0.7)
> [more] Today the desk gets two new things to keep together. First it gets two sides of a quote. Then it gets two instruments to watch.
(pause 0.4)
> The price calculation will run for each instrument.
(pause 1.0)

## quote: Two sides of a quote

Seen: the struct and a quote with a numbered bid and ask. Then the adapter draws the bid into the original desk.

> [sides] A quote has a bid and an ask. The bid is the price someone offers to pay. The ask is the price someone offers to sell at.
(pause 0.4)
> Here they are fifty and fifty-one.
(pause 0.8)
> [fields] A struct gives the two fields names and types. We call this struct Quote. The bid is a number with a decimal point. The ask has a question mark, which we come to next.
(pause 0.8)
> [names] When we make a quote, we write the field names next to their values.
(pause 0.4)
> [field] To read the bid, look at the second line of the function. Write the name of the quote, a dot, and the name of the field.
(pause 0.8)
> [bid] This desk uses the bid as its price. A small function takes a quote and the number of shares.
(pause 0.4)
> It passes the bid and the shares into the desk we already have.
(pause 0.8)
> [same] Follow the arrow from the quote into the price input of the graph. A quote can tell us about both sides of the market.
(pause 0.4)
> For the value and the alert, the desk has chosen one side to watch.
(pause 1.0)

## missing: The ask is withdrawn

Seen: the ask becomes null, then the ask test and the bid-only desk test.

> [withdraw] The seller withdraws the ask. The bid is still fifty. The new quote carries null in the ask field.
(pause 0.4)
> The desk can still read fifty out of the bid.
(pause 0.7)
> [nullable] Look at the question mark after the type. It says what can go in this field. An ask can be a number or null.
(pause 0.4)
> Here null means that the quote has no ask.
(pause 0.8)
> [trace] This test asks whether the quote has an ask. In the first column there is an ask, so the answer is true.
(pause 0.4)
> [withdrawn] In the second column a quote arrives with a null ask. The answer is false.
(pause 0.7)
> [gap] In the third column the underscore marks a cycle with no new quote. The output has an underscore too.
(pause 0.4)
> [returns] In the fourth column the two-sided quote arrives again, and the answer is true.
(pause 0.8)
> [still] Now give the desk three bids. They are forty-six, forty-eight, and fifty. The last quote has no ask. That third bid completes the average.
(pause 0.4)
> The desk says five thousand, quiet.
(pause 1.0)

## collection: Two positions

Seen: the book signature and two aligned input lanes. Each lane has a quote and a holding.

> [book] The desk now watches two instruments. Call them A and B. A goes in the first position of the book. B goes in the second.
(pause 0.7)
> [lists] The book takes two collections. One is a list of quotes. The other is a list of holdings.
(pause 0.4)
> The two in each type gives the size of the list.
(pause 0.7)
> [pair] The quote for A comes first in one list. The holding for A comes first in the other. The desk holds a hundred shares of A. It holds ten shares of B.
(pause 0.4)
> The order of the two lists is how we match each quote to its holding.
(pause 0.8)
> [rows] Look at what comes back from the book. The return type is also a list of size two. This time the entries are text.
(pause 0.4)
> Each entry can go straight into one row of the screen.
(pause 1.0)

## mapping: One desk per position

Seen: the map call, then the episode 2 graph in each lane, fed by the quote's bid and its matching holding.

> [map] Read the body of book. Map takes the one-instrument function first. After it come the two lists that supply its arguments.
(pause 0.8)
> [first] For the first position, map wires one call with the first quote and the first holding. Inside that call is the single-instrument graph we have been using.
(pause 0.8)
> [second] For the second position, map wires another call. This one reads the second quote and the second holding. Each call has a window of its own.
(pause 0.4)
> As bids arrive, each average uses the bids from its own instrument.
(pause 0.8)
> [result] Follow the arrows out of the two calls. Each produces one line for the screen. Map puts those lines in the corresponding positions of the result list.
(pause 1.0)

## check: Two price histories

Seen: the input bids and output rows from the book test, with the last cycle highlighted. Then the row functions, quote definitions and two assertions.

> [warm] In the book test, each instrument starts with three quotes. A has bids of forty-six, forty-eight, and fifty. B has eighty, eighty-two, and eighty-four.
(pause 0.8)
> [third] Read the third column. A's hundred shares are worth five thousand. B's ten shares are worth eight hundred and forty.
(pause 0.4)
> Each bid is two above its own average, so both lines say quiet.
(pause 0.8)
> [new] In the fourth column only A gets a new quote. Its bid is fifty-seven. Its window now holds forty-eight, fifty, and fifty-seven.
(pause 0.4)
> The bid is more than three above their average. A's line says five thousand seven hundred, alarm.
(pause 0.8)
> [quiet] B receives no quote in that column. The test for the second row expects an underscore there. On the desk drawing we leave B's last line visible.
(pause 0.9)
> [asserts] First row puts A and B into a list, calls the book, and reads position zero. Second row reads position one. The names on the left of the input traces say which instrument gets each quote.
(pause 0.4)
> The four entries for A and the four entries for B are the four cycles, in order.
(pause 0.4)
> In the first two columns, each desk is still filling its window. The expected lines start in the third column.
(pause 0.4)
> The first trace checks A's alarm. The second checks that B sent nothing.
(pause 0.9)
