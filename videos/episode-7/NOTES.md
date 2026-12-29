# Notes for episode 7

| Scene | Purpose |
| --- | --- |
| open | Reuse the episode 2 desk at fifty and introduce the incoming price of minus one. |
| refuse | Send the accepted price to the desk and the refusal message to its own reader. The next accepted price uses the existing window. |
| lookup | Use a missing symbol to show the inferred result, then a configured symbol to show the written string type. |
| fail | Show the price expectation ending an uncaptured run. |
| capture | Put the check and the desk inside the frame. Show the error tick, the silent value wire and the end of the instance. |
| fresh | Fill a new window, then compare the two desk traces at fifty-two. |

The holding is fixed at 100 shares for the capture example. The success and error projections are tested in separate evaluations of the same callback with the same input sequence. The display's held line is drawn separately from the trace of new publications. The trace cells illustrate the assertions and are not terminal output.

## Source checks and operator questions

- The [episode 2 desk](../episode-2/hgl/desk.hgl) supplies the desk and its original tests. The [local language explainer](../../docs/explainer/index.html#wrong) and [its HGL example](../../docs/explainer/examples/desk.hgl) show the result projections, the price expectation, capture's value and error outputs, and the loss of state on restart.
- The symbol read follows the [episode 4 shared store example](../episode-4/hgl/remembering.hgl) and the issue's explicit written-type form. Verify both the inferred missing-key result and the written string read with the released compiler.
- The release-paired spec and core sources were unavailable in this checkout. Does the 2026.12.18 hgraph target handle a graph callback inside capture, project the captured error's code, and rebuild the rolling window as the trace requires? The three restart tests are the operator checks for this sequence.
- The shared drawing library has no reusable desk graph for this layout. The scene file lays out the original dependency arrows with the shared nodes and screen. Check the two outgoing capture wires and hold the two traces long enough to compare the column at fifty-two.

## Operator commands

From `videos/episode-7/hgl`, with the released compiler 2026.12.18 and its hgraph SDK and dependencies configured:

```sh
hgl --version
hgl check .
hgl test . --target hgraph
```

Expect nine executable passes across the desk, refusals, and restart modules. Send back the first compiler diagnostic or the first differing trace column, with the test name.

From `videos/`, refresh the embedded program excerpts after any HGL edit. Make the Kokoro Heart voice and review the printed line speeds. Choose still times from the generated timeline around the refusal, the capture failure, and the first new price.

```sh
python3 examples/embed.py episode-7
VOICE=heart ./build.sh episode-7 voice
./build.sh episode-7 stills T1,T2
./build.sh episode-7 video
```

Replace `T1,T2` with the still times in seconds. Send back the scene and cue for any timing or legibility change. The implementor turn could not run the compiler, tests, voice synthesis, or picture rendering.
