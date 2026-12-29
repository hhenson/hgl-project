# Notes for episode 6

| Scene | Purpose |
| --- | --- |
| open | Rejoin episode 2 at 57. Use the existing alarm to show a choice made within a value function. |
| gate | Open and close a quote panel with a temporal bool. Hold the upstream price in view when the panel goes blank. |
| route | Give the switch two named cases. Open the share branch to show the node that tracks its high. |
| restart | Follow the tracker through a quiet selector, a repeated selector and a return after the bond branch. Distinguish the panel's held reading from its publications. |
| keep | Move the tracker upstream and replay the same columns. The second assertion gives the tracker a new high while the bond branch is selected. |
| next | Hold the upstream tracker and selected path before the transition to errors. |

The switch examples use the desk's single price wire. The instrument selector
changes the panel's treatment of that price. The high tracker starts at zero
and this replay uses positive prices. An underscore in the drawings marks
a cycle with no publication on that row.

## Sources and questions

- [Compiler 2026.12.18](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/spec) pairs the spec and core revisions. [CTRL-1, CTRL-2, CTRL-3, CTRL-6 and CTRL-13](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/control-flow-and-sources.md) cover the two forms of if, branch lifetime, selector repeats, the missing else, enum cases and the selected output.
- The [release's branches example](https://github.com/hhenson/hgl-compiler/blob/2026.12.18/docs/cheat-sheet/branches.hgl) supplies the gate and enum switch patterns. The project's [desk view](../../docs/explainer/examples/desk.hgl) and [high tracker](../../docs/explainer/examples/one_instrument.hgl) supply the fresh-high pattern. The opening desk and its two tests come from [episode 2](../episode-2/hgl/desk.hgl). Context7 was unavailable in this turn.
- Does the release target match the expected publication trace when the selector repeats and a lower price arrives in the same cycle? Check the third column of both instrument tests and the two changes made without a price tick. Check that a closed quote panel reads as a blank in the drawing.
- The shared drawing library has no helper for the episode 2 desk layout or a conditional frame. Episode 6 draws the layout and frames locally with the shared primitives.

## Operator

From `videos/episode-6/hgl`, with compiler 2026.12.18 and the corresponding
hgraph SDK and dependencies:

```sh
hgl --version
hgl check .
hgl test . --target hgraph
```

Expect the two original desk tests and three new executable tests to pass.
The compiler and executable tests could not be run in this turn.

From `videos/`, refresh the displayed excerpts after any HGL edit. Make the
Kokoro Heart voice, review the pace report and confirm the final duration.
Use seconds from `episode-6/build/timeline.json` in place of `T1,T2`.

```sh
python3 examples/embed.py episode-6
VOICE=heart ./build.sh episode-6 voice
./build.sh episode-6 stills T1,T2
./build.sh episode-6 video
```

Sample the gate closure, selector repeat, return to the share, comparison
and second assertion. Check caption clearance and whether each code excerpt
stays visible long enough. Voice and pictures could not be made in this turn.
Send back compiler diagnostics or the scene and cue of a layout or timing fault.
