# Notes for episode 5

| Scene | Purpose |
| --- | --- |
| open | Return to episode 2 at price 50, with 100 shares and an average of 48. |
| quote | Use named fields for the bid and ask. Route the bid into the existing desk. |
| missing | Show a null ask arriving, a cycle without an arrival, and the desk pricing a holding from a bid-only quote. |
| collection | Match quotes and holdings by position in two fixed-size lists. |
| mapping | Show the desk's original dependency graph once per position. Each window belongs to its instrument. |
| check | Follow two histories through warmup and a change to A alone. The B screen row keeps its prior line while its test trace shows silence. |

The example uses the bid to value the holding and makes the ask nullable. A and B are the labels for positions zero and one in the drawings. The screen values are illustrations of the assertions.

## Source checks and open verification

- The compiler tag [2026.12.18 pairs the spec and core](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/spec). [TYPE-7, TYPE-14 and the field wiring examples](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/types-and-values.md) cover struct construction, projection and nullable fields. [The release's quote example](https://github.com/hhenson/hgl-compiler/blob/2026.12.18/docs/releases/2026.12.12/quotes.hgl) shows quote constructors in eval traces.
- [MAP-1, MAP-6 and MAP-7](https://github.com/hhenson/hgl_core/blob/7dbfd453c5185500942cb53f2e25490e47cbd3dc/spec/mapping.md) specify fixed-size positional mapping. [Core's positional example](https://github.com/hhenson/hgl_core/blob/7dbfd453c5185500942cb53f2e25490e47cbd3dc/tests/core_conformance/positional_mapping.hgl) shows two lists of equal fixed size.
- Does the 2026.12.18 hgraph target emit the combination of fixed lists of structural quotes, nullable ask projection and stateful callbacks as written? Check the named executable tests, especially the silent B position on A's fourth tick.
- Check the legibility of the two reduced-size graphs and the time each assertion stays on screen after voice synthesis.
- The shared drawing library lacks a desk graph helper and the syntax colouring and overflow checks provided by episode 2's local code box. Episode 5 draws its own desk graph and sizes excerpts with the shared plain code panel.

## Operator commands

From `videos/episode-5/hgl`, with compiler 2026.12.18 and its hgraph SDK and dependencies configured:

```sh
hgl check .
hgl test . --target hgraph
```

Expect five executable passes: `a_gap_of_four_is_an_alarm`, `the_desk_follows`, `the_ask_is_withdrawn`, `the_desk_can_read_a_bid_only_quote`, and `the_book_keeps_two_price_histories`.

From `videos/`, regenerate the code excerpts after any HGL edits. Make the Kokoro Heart voice, review the printed line speeds and the timeline, then choose cue times from the timeline for stills.

```sh
python3 examples/embed.py episode-5
VOICE=heart ./build.sh episode-5 voice
./build.sh episode-5 stills T1,T2
./build.sh episode-5 video
```

Replace `T1,T2` with seconds to inspect. The compiler, voice and pictures could not be run in the implementor turn. Send back the first compiler diagnostic or the scene and cue that needs a correction.
