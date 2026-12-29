# Episode 3 — Nodes and when

| Scene | Purpose | What to check in the cut |
| --- | --- | --- |
| Where the work happens | Reopen episode 2's graph and distinguish wiring from node work. | Hold the wiring before opening the window node. |
| Which input wakes the node? | Separate a price tick, a valid holding and the retained holding. | The shares glow on their own tick. The value glows on the last two quotes, including the repeated 57. |
| What has a value? | Separate the header's admission rule from the body guard. | Reveal the screen-only test before its trace. Its last tick is an alert alone. |
| One result in a cycle | Follow the two handlers in order and show which return ends evaluation. | Highlight the second return at 52 and the first at 57. |
| Start and stop | Put the two hooks around trading and show why stop guards the last price. | The second closing view is a session without quotes. It still shows the opening line. |
| The desk through a session | Connect the same desk and show what changes in its trace. | The final share count ticks with silence on the screen. |
| What the node keeps | Leave the viewer with the window for episode 4. | Hold the closing title through the last pause. |

## References

The [2026.12.18 compiler tag](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/spec) pins spec `ab30b0242caa8d162f4d97362c681b6f644bbf9d` and core `7dbfd453c5185500942cb53f2e25490e47cbd3dc`. [FN-2 and FN-3](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/functions-and-phases.md) cover graph and node bodies. [TIME-1 through TIME-5 and TIME-7](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/temporal-model.md) cover the ticks, handler selection, lifecycle and result. [DBG-1 and DBG-3](https://github.com/hhenson/hgl_core/blob/7dbfd453c5185500942cb53f2e25490e47cbd3dc/spec/diagnostics.md) cover diagnostic lines. The lifecycle spelling follows the spec's `charge` example. The empty-session test uses the empty-input pattern in core's `run_lifecycle.hgl`.

## Operator

Use compiler 2026.12.18 and its hgraph SDK and dependencies, as in episode 2. From `videos/episode-3/hgl` run:

    hgl --version
    hgl check .
    hgl test . --target hgraph
    hgl run -q

Expect seven executable tests to pass, including the two carried from episode 2. The integrated test checks the screen trace. In the application run, look for one `desk open` before the screen lines and one `closing price 57.0` after the trading cycles. The five screen lines have the contents of the integrated test. The application replays episode 2's price and holding sources through the updated graph.

From `videos`, refresh the embedded source after any edit to `hgl/`, then make the voice and review the stills before the full render:

    python3 examples/embed.py episode-3
    VOICE=heart ./build.sh episode-3 voice
    ./build.sh episode-3 stills "$STILL_TIMES"
    ./build.sh episode-3 video

Set `STILL_TIMES` to comma-separated seconds from `build/timeline.json` inside the episode folder. Sample the four trace reveals, the alarm return and both closing views. Check the pace report and caption clearance. Keep generated voice, pictures and video out of the checkout.

## Checks pending

The compiler, tests, voice and pictures were not run in this turn. Verify that the released hgraph target emits the lifecycle diagnostic lines in this application and that the empty-session test runs the guarded stop successfully. The lifecycle drawing is a diagram of the hooks. It does not show a captured terminal. The trace drawings come from the expected test columns.

## Shared drawing follow-ups

Extract the desk graph geometry, connections and screen box shared by episodes 2 and 3 into `videos/lib/draw.js`. Move episode 2's syntax-highlighted `codeBox` there as well so later episodes can share it. Episode 3 uses the shared plain `code` helper here.
