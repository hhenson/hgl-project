# Notes for episode 4

| Scene | What the viewer sees |
|---|---|
| The price we sent | The checked example's gate on the episode 2 price sequence. Fifty is four above the last quote and two above the last input. The dense trace checks the two quiet cycles. |
| Count the arrivals | The count survives silence, advances on a repeated price, and starts fresh in a separate evaluation. |
| Prepare the caption once | Format the fixed holding at node start. Read the saved caption each time a price arrives. The test observes the text and timing. |
| Keep the last twenty | Fill twenty cells and displace the oldest on arrival twenty-one. An oldest-price reader makes the change visible. |
| One label for the run | The wiring sets a symbol. The price and the episode 2 summary each read it. The test checks both labels together once the summary is ready. |
| A desk with more than one instrument | Return to the episode 2 graph before the transition to instruments and collections. |

The original desk and its two tests are in `hgl/desk.hgl`. The five views and their
tests are in `hgl/remembering.hgl`. The original alert uses the three-price average.
The twenty-price window supplies a separate reference price. The shared-symbol
graph joins its two labelled lines with a lifted `const fn`, following the desk's
screen formatter.

## Sources

- Opening gate and baseline desk. [Checked on-move example](../examples/on_move.hgl)
  and [episode 2 notes](../episode-2/NOTES.md).
- State, cache and output lifetime, tick admission and the run's store.
  [TIME-3 through TIME-8 and TIME-12](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/temporal-model.md).
- Window order, fullness and expiry.
  [TYPE-11](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/types-and-values.md).
- Run store examples for `get` and `put`.
  [Core declarations and examples](https://github.com/hhenson/hgl_core/blob/7dbfd453c5185500942cb53f2e25490e47cbd3dc/hgl/core/core.hgl).

The [2026.12.18 compiler tag](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/spec)
selects those spec and core revisions. Context7 was unavailable in this turn.

## Operator pass

Compiler, executable tests, voice and pictures were unavailable in the implementor
turn. From `videos/`, use compiler 2026.12.18 and its bundled hgraph SDK. Check and
test both modules together so the import resolves.

```sh
hgl --version
hgl check episode-4/hgl
hgl test episode-4/hgl --target hgraph
```

Expect seven executable cases to pass. In particular, does hgraph initialize the
formatted caption from the const holding, and does the combined view publish
both labels on the first complete desk cycle? The assertions cover both. The
checkpoint sentence describes TIME-6. Does the operator's target provide
checkpoint restoration? The counter test covers fresh evaluations.

If any HGL source changes, refresh the source excerpts using the same embedder
as episode 2. Then make Kokoro Heart narration and inspect `build/pace.tsv` and
`build/timeline.json`. Confirm the final duration is five to eight minutes and
check the fade after each scene's final sentence. Sample stills at the comparison, the repeated price, the
twentieth and twenty-first arrivals, and the two labels. Check how long the
code highlights stay visible and whether the captions clear the drawings.
Use cue times in seconds from the timeline in place of `T1,T2`.

```sh
python3 examples/embed.py episode-4
./build.sh episode-4 voice
./build.sh episode-4 stills T1,T2
./build.sh episode-4 video
```

The renderer and drawing library already supply the scene, graph, code and desk
primitives used here. Send back any failed case with its diagnostic or any
timing or layout fault with its scene and time.
