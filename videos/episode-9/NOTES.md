# Notes for episode 9

| Scene | Purpose |
| --- | --- |
| open | Reuse the episode 2 desk at 52 and move its price source across a boundary. |
| stream | Wire a subscription into the old price input. Follow the replay through the alert and the change in shares. |
| bind | Show the price table and its owner, two readers of one stream, and the same reader with a fixed adaptor. |
| ask | Send two quantities to the marking desk. Match the replies to the original quantities and show that repeating a quantity gives another reply. |
| timeout | Put a shorter deadline on the call and check the error from a silent adaptor. |
| close | Return to the desk graph with a stream above and a request and reply below. |

The symbol is ACME. The valuation example fixes its price at 52 so the two reply values can be checked by hand. The subscription replays the episode 2 prices. The original desk and its two tests are in `hgl/desk.hgl`, with `worth` exported for the marking adaptor to reuse. All code panels take their excerpts from the embedded copies of the two source files. Drawn values and response cards are illustrations of the assertions.

## Sources and questions

- The [2026.12.18 compiler tag](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/spec) pins spec `ab30b0242caa8d162f4d97362c681b6f644bbf9d` and core `7dbfd453c5185500942cb53f2e25490e47cbd3dc`. Context7 was unavailable.
- Subscription keys and sampling, request and response fields, adaptor assignment and binding follow [SVC-5 through SVC-11 and SVC-37](https://github.com/hhenson/hgl_spec/blob/ab30b0242caa8d162f4d97362c681b6f644bbf9d/spec/language/services-and-adaptors.md). Response delivery and timeout follow [CSVC-7 and CSVC-25 through CSVC-27](https://github.com/hhenson/hgl_core/blob/7dbfd453c5185500942cb53f2e25490e47cbd3dc/spec/services.md).
- The [tagged hgraph fixtures](https://github.com/hhenson/hgl-compiler/tree/2026.12.18/crates/hgl_cli/tests/hgraph/fixtures/services) supply the forms used here. See `demo.service_eval.hgl` for a string subscription, `demo.service_timing.hgl` for an independent table and a timed adaptor source, and `demo.service_replies.hgl` for reply mapping, direct response assertions, repeated requests and a timeout.
- Does the tagged target emit the timed dictionary into the rolling-window desk as written? Check the first subscription tick, the second reader joining on the second price, and the last publication on the shares-only tick.
- Check that the two reply expressions in the direct assertion lower as written with an `f64` outcome. The fixture uses `i64`; the release run needs to confirm the substitution.
- The shared drawing library supplies the graph primitives and screen. It lacks the assembled desk graph and the syntax colouring used in episode 2. This episode keeps the desk geometry local and uses the shared plain code panel.

## Operator

The compiler, tests, voice and pictures could not run in the implementor turn. From `videos/episode-9/hgl`, with compiler 2026.12.18 and the bundled hgraph SDK and dependencies configured, run:

```sh
hgl --version
hgl check .
hgl test . --target hgraph
```

Expect eight executable passes. The original desk accounts for two. The service tests cover the replay into the desk, readers sharing one stream, a fixed table with a missing key, the echoed quantities, two equal requests, and a timeout. Send back the first diagnostic or trace difference.

From `videos/`, refresh code after changing any HGL file, then make the narration and stills.

```sh
python3 examples/embed.py episode-9
VOICE=heart ./build.sh episode-9 voice
./build.sh episode-9 stills T1,T2
./build.sh episode-9 video
```

Pick times from the episode's `build/timeline.json` for `T1,T2`. Sample the split, the shares-only tick, the late reader, the reply trace and the timeout card. Check the pace report, five-to-eight-minute duration, caption clearance and code panel widths before the full render. Send back layout faults by scene and cue. Keep generated files out of the checkout.
