# Episode 14: From text to a running program

How to read this file: see the top of `../episode-1/script.md`. Tone, level and pace: `../SERIES.md`.
One row of stations stays on the screen: text, check, C++, program. Each scene lights the next one. Code comes from `hgl/`.

## open: Text and a program

Seen: three lines of HGL on the left. The desk's alert running on the right. Between them, a gap with four stations.

(pause 0.3)
> [text] This is text, in a file. [runs] And this is the same desk, running. [between] The compiler is what lies between the two.
(pause 1.0)

## check: Is it right?

Seen: the line, taken apart: a call inside a call. A type appears on each part. Then the quantity in quotes, and the message.

> [parts] First the compiler reads the text and takes it apart. Here is a call, and inside it another call.
> [types] Then it gives every part a type. A price times a quantity is a number, and so is the limit.
(pause 0.5)
> [wrong] Put the quantity in quotes, and the types no longer fit. [message] The message shows the place, what stands there, and what belongs there. [rule] It also names the rule of the language that was broken.
> [nothing] Nothing has been built or run at this point.
(pause 1.0)

## write: One line becomes C++

Seen: the HGL line above, the C++ below. The mark for the line number lights up.

> [target] A checked program is written out again, in {C++|C plus plus}, for the engine that will run it. [line] This is what becomes of price times quantity.
> [node] It is now a small node. The engine calls it when an input ticks. [out] It multiplies, and it sends the result.
(pause 0.4)
> [mark] The mark says that this came from line three of the desk. So an error further down can still point at your line.
(pause 1.0)

## build: Into a program

Seen: the C++ of the desk, the core library and the test, each compiled. They join with the engine into one program. Three bars show the time of a test run.

> [compile] A {C++|C plus plus} compiler turns each file into machine code. [link] Those pieces are joined with the engine, HGraph, and the result is one program.
(pause 0.4)
> [first] The very first run also builds the engine's part. On our machine that took {73 seconds|seventy-three seconds}. [edit] After a change to one line, it was nine. Only what changed is compiled again. [same] With no change at all, half a second.
(pause 1.0)

## start: The program starts

Seen: the finished program. The graph is put together node by node, then the first tick runs through it.

> [wire] When the program starts, it first puts the graph together. Each function call becomes a node or a group of nodes, and the connections are made. [once] This happens once.
> [tick] Then the clock starts, and from there on only ticks move. [calls] Your functions are not called again. Their nodes are.
(pause 1.0)

## target: Another engine

Seen: the row again. After check, the way forks: HGraph in C++, and a second engine in Rust, dashed.

> [fork] The first half of this road knows nothing of the engine. [hgraph] Today the second half leads to HGraph. [rust] A second engine, written in Rust, is being built. [text2] The text of the desk stays the same for both.
(pause 1.0)

## daily: Where you see it

Seen: a terminal with three commands; beside it the editor with the green arrow beside the test.

> [cmd] In daily work this is three commands. [c1] Check stops after the types. [c2] Test goes all the way, and runs your tests. [c3] Run starts an application.
> [editor] In the editor, the arrow beside a test does the same with one click.
(pause 1.5)
