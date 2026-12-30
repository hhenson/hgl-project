# Episode 9: Services

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
One picture stays for the first seven scenes: the screens, what they want, the adaptor, the prices. Code comes from `hgl/`.

## open: Something in between

Seen: three screens on the left, the exchange on the right, nothing between them.

(pause 0.3)
> [screens] Three screens show a price. Two follow Acme. The third follows Bolt.
> [exchange] The prices come from an exchange. [gap] Something has to stand between them. It finds out what the screens want, takes that from the exchange, and gives each screen its own price.
> [title] In {HGL|H G L} that is a service.
(pause 0.9)

## sits: Where the work is done

Seen: the declaration and a screen's call. Then the adaptor appears in the gap, inside the same program.

> [decl] A service has two halves. The first is its declaration. Spot takes a symbol and gives a price. [call] A screen calls it like a function, and that is all a screen knows.
(pause 0.5)
> [adaptor] The second half is the adaptor. This is the code that does the work. The word serves names the services it works for.
(pause 0.5)
> [inside] The adaptor runs in the same program as the screens. There is one of it, however many screens there are. [bind] Bind puts it there. An application binds it once. Here, a test does.
(pause 1.0)

## collect: What the adaptor is given

Seen: each screen's symbol moves into one set. The set goes to the adaptor.

> [ask] Each screen calls spot with its symbol. [set] The engine collects the symbols in one set. Two screens want Acme, and Acme is in the set once.
(pause 0.5)
> [keys] The adaptor reads that set as spot dot keys. It sees what is wanted. It does not see who wants it.
(pause 1.0)

## serve: What the adaptor does

Seen: three prices arrive from the exchange. Two of them go into the table.

> [three] The exchange sends three prices: Acme, Bolt, and Core. [loop] The function quotes goes through the wanted symbols and puts the price of each in a table. [core] No screen asked for Core, so it is left out.
(pause 0.5)
> [assign] The adaptor assigns the table to spot. That is its whole answer.
(pause 1.0)

## back: How a price gets to its screen

Seen: the entries go to the screens. Then the test, one column for each engine cycle.

> [entry] The engine takes each entry to the screens that asked for it. Acme goes to two of them.
> [count] The adaptor counts the set as well, and serves that number as following. Three screens, two symbols.
(pause 0.6)
> [trace] In the test, each column is one engine cycle. [empty] In the first, the screens ask. [first] In the next, the first prices are there. [later] From then on only prices travel. The screens do not ask again.
(pause 1.0)

## join: A second screen joins later

Seen: one screen follows ACME. A second joins in the fourth cycle, first for ACME, then, in the other test, for BOLT.

> [one] One screen follows Acme. In the fourth cycle, a second screen joins.
> [acme] It asks for Acme too. Acme is in the set already, and its price is in the table. [now] The second screen has fifty-two at once, in the same cycle.
(pause 0.7)
> [bolt] Now let it ask for Bolt instead. Bolt is new, so the set changes, and the adaptor makes a new table. [later] Bolt arrives one cycle later.
(pause 0.5)
> [why] Asking takes no time. A new symbol takes a cycle, because the adaptor has to answer it.
(pause 1.0)

## turn: A screen changes its mind

Seen: one screen. Its symbol changes from ACME to BOLT, and the set changes with it.

> [one] A screen that follows Acme turns to Bolt. [bolt] Acme leaves the set, because no other screen wants it, and Bolt comes in.
> [again] The function quotes reads the set, so a new set makes it run, just as a new price does. [cycle] A cycle later, the screen shows Bolt.
(pause 1.0)

## swap: Another adaptor

Seen: the adaptor in the middle is replaced by one with a fixed table. The screen stays as it was.

> [fixed] A different adaptor can serve the same declaration. This one has a fixed table. [bindfixed] The test binds it, and every price is known in advance.
> [same] The screen's code has not changed. It names the service, never the adaptor.
(pause 1.0)

## request: One question, one answer

Seen: two positions travel to the marking desk, each with a key of its own. Two answers come back.

> [question] A subscription goes on until the screen lets go. A request is one question with one answer. What is this position worth?
(pause 0.5)
> [route] It takes the same way in. The engine collects the open questions, and gives each one a key. [requests] The adaptor reads them as valuation dot requests.
> [mark] It maps the function mark over them. Each answer goes back under the key of its question. [answers] A hundred Acme are worth five thousand two hundred. A hundred and twenty Bolt are worth two thousand four hundred.
(pause 0.5)
> [twice] Two screens can share one price. Two questions never share an answer. The same question, asked twice, gets two.
(pause 1.0)

## late: No answer

Seen: the question goes in and nothing comes back. A clock runs from the question to the limit.

> [silent] This adaptor never answers. [limit] The call has a time limit, and the engine measures it from the moment the question was sent.
> [error] When the time is up, the caller gets an error in the place of the value. Its code is request dot timeout.
(pause 1.5)
