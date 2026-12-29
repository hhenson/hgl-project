# Episode 4: Remembering

How to read this file: see the top of [episode 1](../episode-1/script.md).
Tone, level and pace: [series plan](../SERIES.md).

## open: The price we sent

Seen: the desk sends 46, holds it through 48, sends 50, holds it through 52, and sends 57.
The quote is a separate line from the desk summary. A test excerpt follows.

> [desk] A trading desk watches a price. It sends a quote when the price has moved by at least four.
> [first] The first price is forty-six. The desk sends it straight away.
(pause 0.7)
> [small] Then the price is forty-eight. The move is two. The quote on the screen stays at forty-six.
> [enough] At fifty the move is four. The desk sends fifty.
(pause 0.7)
> [compare] Look at what we compared. From forty-eight to fifty is only two. From forty-six, the price we sent, it is four.
> [again] Fifty-two leaves the quote where it is. Fifty-seven moves it again.
(pause 0.8)
> [code] The node asks for its own result with inject out. Out is the value at the end of its output arrow.
> [valid] On a fresh run, that output has no price yet. The validity check lets the first price through.
> [return] A return puts the new price on the arrow. It becomes the price the node will compare with next time.
> [silence] If the body reaches the end without writing, the output keeps its value. No tick goes down that arrow.
(pause 0.7)
> [test] In the test, the top list has all five prices. The lower list has the three quotes. The two underscores check for silence.
> [title] That is the first kind of remembering. The node can read what it put on the screen.

## count: Count the arrivals

Seen: the price now feeds a counter as well. A repeated price advances it. A fresh count starts at one.

> [want] The desk also wants a count of the prices it has received. A price can arrive and leave the quote alone. It still belongs in this count.
> [state] Inside the counter, state declares a whole number called count. A fresh counter starts at zero.
> [tick] Each price tick adds one. The return sends the new total to the screen.
(pause 0.6)
> [idle] Here is a cycle with no price. The counter stays at two.
> [repeat] Then forty-eight arrives again. This is a tick carrying the same number. The count reaches three.
> [fresh] Start a new evaluation. Its first price gives one, because that evaluation has its own counter.
(pause 0.7)
> [history] The stored count belongs to this instance of the node. It carries the answer from one evaluation of the node to the next, across cycles.
> [restore] State is the node's recordable history. If a runtime restores that history from a checkpoint, the initializer leaves the restored count in place.

## saved: Prepare the caption once

Seen: a fixed holding of 100 shares. The caption appears before the first price, then feeds each line.

> [holding] Now take a view of the desk where the holding is fixed at one hundred shares. Each new price gives us a line about that holding.
> [make] The words holding one hundred shares are the same on every line. We can do that piece of formatting once.
> [cache] The cache declaration saves the caption in this node. Its initializer takes the fixed share count and makes the text when the node starts.
(pause 0.6)
> [read] The first price arrives. The node reads the saved text and adds the price at the end.
> [reuse] When forty-eight arrives, the same caption is ready to use. The price is the only new part of the line.
> [restart] Start the node again and it builds the caption again. A cache holds a calculation the node can reconstruct. Here, the fixed holding supplies everything it needs.

## window: Keep the last twenty

Seen: the average-of-three box from the desk opens on a strip of twenty cells. Arrivals fill it, then its first cell changes as the oldest price drops away.

> [three] The desk already had a window of three prices for its average. Now give the price a second window with room for twenty arrivals.
> [slots] Each return from last twenty adds one price to the window. The cells read from oldest to newest. A cycle with no price adds no cell.
> [grow] The first five prices are the same ones we saw at the start. More arrive. The window keeps filling.
(pause 0.7)
> [guard] The box on the right waits for all twenty. All valid is the test for that. The window size in this declaration also sets how many the reader waits for.
> [full] The twentieth arrival fills the strip. The reader takes position zero. That is forty-six, the oldest price still in the window.
> [slide] On arrival twenty-one, seventy-three goes in and forty-six drops out. The strip still holds twenty. Position zero now gives forty-eight.
> [life] A price stays in this window until twenty newer arrivals have pushed it through. They can come close together or far apart. This window counts arrivals.
> [time] A window can also use a duration. In that kind of window, a price can age out while the desk is waiting for another tick.

## shared: One label for the run

Seen: wiring seeds one store entry. Two readers use it to label the price and the original desk summary.

> [name] Put the instrument name on both lines of the desk. The price line and the summary both need the same name.
> [put] Here the graph puts A B C under the key symbol as it is built. The entry is in global state before either reader starts.
> [get] Both readers inject global state and get the text at that key. The price reader uses it beside fifty. The summary reader puts it beside the value and the alert.
(pause 0.7)
> [wake] Follow the arrows into the two boxes. A price or a summary gives its box something to do. Reading the store adds no arrow, so writing the entry does not wake a reader.
> [run] The store lasts for this run. A new run has its own store and this graph puts the name there again.
> [key] A key has one type throughout the program. Symbol holds text. A reader that asks for a number under that key disagrees with the writer about what the entry holds.

## next: A desk with more than one instrument

Seen: the original desk graph and the two labelled lines. Then the next episode title.

> [book] This desk has one name and one price. A book has many instruments. Next we put the details of each instrument together and wire the same work across the book.
(pause 2.2)
