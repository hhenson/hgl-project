# HGL video series: plan

**Tone, for every episode.** Say the thing and trust the listener. No line apologises, reassures or announces difficulty: not "it is simpler than it sounds", "you don't need to know about ...", "it is only fair to say", "this takes some getting used to". Introduce an example by stating it ("A trading desk watches a price. Three things depend on it."). State limits and costs as plain facts. The same holds for words on the screen.

**Level, for every episode.** The example is the trading desk, and it stays as small as in episode 1: one price, and a few things that depend on it. A new feature is shown on an example of that size.

**Only the difference, for every episode.** The viewer has seen the desk. From episode 3 on, no episode explains it again: at most one sentence and one picture say where we are, then the new thing starts, within the first fifteen seconds. On the screen the known part of the graph stays grey and small, and only what the episode adds has colour, size and words. In code, show the lines that are new or changed, not the whole program. The end does not list again what the episode has said.

**Say where it runs and how it works.** For each new part show three things: where its code sits, what the engine hands to it, and what comes back in which cycle. Naming a feature and showing its call is not an explanation.

**Names in speech.** The name of a function, a parameter or an output, said in a sentence, gets stress and a little space on both sides: `{get|**get**}`.

**Durations.** Write a time in the unit a person would use: `6h`, not `21600s`. No large count of seconds in code, on the screen or in speech.

**Voice, for every episode.** Kokoro Heart, as in rough-2 of episode 1.

**Pace.** The speaking speed of the first version of episode 1 (about 4.9 syllables a second; the build sets it for any voice), which gives 165 to 180 words a minute with pauses. A longer pause after each new idea and before each scene, a short one between sentences, none inside a phrase. A long sentence becomes two, each with its own breath. No line runs clearly faster than the rest: the build prints the speed of every spoken line, names those more than 8% above the middle one, and slows them. Look at that list before every video; a line that stands out is usually too long, so split it.

**Pronunciation.** `eval` is spoken "ee-val". Write `{eval|ee-val}` in every spoken line; the captions show `eval`. A keyword said on its own, as a name and not as a word of the sentence, is stressed: `{when|*when*}`. Without the stars Kokoro says `when` in about 140 ms, with them in about 225 ms.

Theme that runs through all: a small trading desk that grows. It starts with one price on a screen and ends with a desk that prices options from shares, split over services. Every episode adds one thing to the same program. The finance is only ever a price that changes and the things that depend on it.

1. Programs that react (functional reactive programming). A spreadsheet is the bridge: change a cell and all that depends on it follows. Then: values over time, events as values that change, what goes wrong with callbacks (forgotten update, wrong order, half-updated view), what a graph gives. No HGL yet, or one glimpse at the end.
2. Meet HGL. The same desk as a real program: a graph of functions, ticks, the engine cycle, first run, first test. How HGL answers each promise of episode 1.
3. Nodes and `when`: where the work gets done. The graph only connects; a node does the work. Which input wakes it, `valid`, one result a cycle, start and stop.
4. Remembering: `out`, `state`, `cache`, windows, global state. What each is for and how long it lives: what was sent last (`inject out`), the count so far, a saved calculation, the last twenty prices, a value shared by the whole program. Opens with `out`: send a price only when it has moved enough from the one sent last (example in examples/on_move.hgl, checked).
5. Many of everything: structs, null, collections, `map`. From one instrument to a book.
6. Making choices: `if` and `switch`. A different part of the graph runs when the choice changes; what starts afresh and what is kept. The desk treats a share and a bond differently.
7. When things go wrong: `result` and `capture`. An error as a value that one handles, and a part that fails without taking the desk down.
8. Testing time: `eval`, simulated and live time.
9. Services: the desk is split; `subscribe`, request and reply.
10. The other two service patterns: `feed` and `publish`. A feed has no question: every screen reads what the adaptor assigns. Main example: reference data, such as the instrument list, the accounts available and other items; a screen that opens later has the whole list at once, and from then on only changes travel. Second, short: is the market open? A publish has no answer: each screen sends, and the adaptor sees all of them, each under its own client (what did each trader do?). Closes with the four patterns side by side: who speaks, and who gets an answer. Follows straight on from episode 9 and uses its picture.
11. The connector: `channel`. In episode 9 the exchange was a list in the test. Here a real one takes its place: the one way that an outside event enters a program. Where the connector sits (between the adaptor and the outside), the queue in it, and how the adaptor takes what waits: one a cycle, all together (`burst`), or only the newest (`conflate`). The state of the link. A test puts a pretend exchange on the other side, and the adaptor's code stays the same.
12. Dispatch: choice by the kind of instrument, the next step after `switch`. Waits until the released compiler has it.
13. Mesh: options priced from shares, shared work, circles. Waits for the same reason.
14. From text to a running program: compiler, targets, tools, editor.

Each 5 to 8 minutes. Same colours, same drawing of a graph, same desk throughout.
