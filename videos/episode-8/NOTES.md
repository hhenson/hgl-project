# Notes for episode 8

| Scene | Purpose |
| --- | --- |
| open | Put the six-hour purchase beside the fifth-second quote on the original desk. |
| timed | Read timestamped inputs and a timestamped expected output. |
| clock | Show elapsed program time and cycle order. The broken axis marks the gap to the purchase. |
| together | Move the purchase to the last quote and check the resulting single publication. |
| sources | Show relative waits in the sources and the simulated application entry point. |
| live | Show the shared wiring with a live entry point and the opening seconds. |

## Sources and checks pending

The 2026.12.18 spec and core pairing is recorded in [episode 3](../episode-3/NOTES.md).
Context7 and the paired source trees were unavailable in this checkout. The desk and source forms follow the [episode 2 examples](../examples/desk) and the [live variant](../examples/desk-live). Timestamped trace syntax and simulated-clock behavior follow the checked-in [time explainer](../../docs/explainer/index.html#time) and its [silence example](../../docs/explainer/examples/silence.hgl). The drawings use expected traces and elapsed times.

The implementor turn could not run the compiler or make the voice or pictures. Does the released hgraph target replay the purchase at the full six-hour offset, and does the same-time purchase produce precisely one line? Confirm both timed assertions and the application runs. Check line speed, especially the spoken durations, and caption clearance. Send back the first diagnostic or the scene and cue that needs a correction.

The shared drawing library lacks the episode 2 desk graph layout. This episode uses the shared node, edge, screen and code helpers with local desk geometry.

## Operator

With compiler 2026.12.18 and its bundled hgraph SDK and dependencies configured, run from `videos/episode-8/hgl`:

```sh
hgl --version
hgl check .
hgl test . --target hgraph
hgl run -q --application eval_day .
hgl run -q --application run_day --config length=8s .
```

Expect four executable test passes. In simulated time expect four lines at elapsed times 3s, 4s, 5s and 21600s. The bounded live run checks the first three lines on the machine clock. Both modes use the same `session::day`. The live run stops before the closing purchase. Application checks cover the source waits and entry points, while the executable tests drive the desk with the matching timestamped inputs.

From `videos`, refresh embedded HGL after any source changes. Make the Kokoro Heart voice and choose still times from `episode-8/build/timeline.json`.

```sh
python3 examples/embed.py episode-8
VOICE=heart ./build.sh episode-8 voice
./build.sh episode-8 stills "$STILL_TIMES"
./build.sh episode-8 video
```

Set `STILL_TIMES` to comma-separated seconds for the clock jump, the combined purchase and the live opening. Keep generated outputs out of the commit.
