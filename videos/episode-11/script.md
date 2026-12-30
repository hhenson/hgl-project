# Episode 11: The connector

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
The picture goes on from episode 9: screens, adaptor, and now the way out of the program. Code comes from `hgl/`.

## open: The edge of the program

Seen: the program inside its frame, the exchange outside. A gap in the frame, then the connector in it.

(pause 0.3)
> [inside] So far the exchange was a list in a test. [outside] A real one is somewhere else. It knows nothing of engine cycles, and it sends when it likes.
> [gap] There is one place where such an event can come into a program. [channel] It is called a channel.
(pause 1.0)

## out: What the desk sends

Seen: the declaration. The wanted symbols go from the adaptor to the connector, and out.

> [decl] The declaration says what goes out and what comes in. Here the wanted symbols go out, and quotes come in.
(pause 0.4)
> [call] Only an adaptor can call a channel. The market desk calls exchange with the set of symbols its screens want. [send] When a screen asks for Bolt, Bolt goes out in the same cycle.
(pause 1.0)

## in: What comes back

Seen: quotes arrive from outside and wait in the connector. Each cycle takes one.

> [arrive] Quotes come in at any moment. The connector puts them in a queue. [wake] It wakes the engine, and the engine starts a cycle. [take] That cycle takes the first quote and hands it to the adaptor.
(pause 0.4)
> [book] From there on it is the desk we know. The adaptor puts the price in its table, and the screen has it in the same cycle.
(pause 1.0)

## take: When several are waiting

Seen: three quotes in the queue, and the cycles below. The same three quotes, taken in three ways.

> [wait] Suppose three quotes are waiting. The adaptor says how it takes them.
> [each] Written plainly, each cycle takes one. Nothing is lost, and the last price is two cycles late.
> [burst] With burst, one cycle takes them all, as a list. [newest] With conflate, one cycle takes only the newest. The two older prices are never seen.
(pause 0.5)
> [choose] A price on a screen can be conflated. An order must not be.
(pause 1.0)

## link: When the line drops

Seen: the light beside the screen: connected, failed, connecting, connected.

> [status] The channel also has a status, and the adaptor can read it. Here it goes to a light on the desk. [up] Connected. [down] The line drops, and the light says failed. [again] Connecting, [back] and connected.
> [held] In between, the screen keeps its last price. The light says whether to trust it.
(pause 1.0)

## swap: A pretend exchange

Seen: the outside is replaced by an adaptor in the test. The desk's code stays as it was.

> [pretend] In a test, the other side is an adaptor too. It serves the channel, and it plays three recorded quotes. [bind] The test binds it beside the desk.
(pause 0.4)
> [real] A real connection is a native adaptor. Its code is written in {C++|C plus plus}, and its setting says how many quotes may wait. [same] The market desk is the same in both.
(pause 1.5)
