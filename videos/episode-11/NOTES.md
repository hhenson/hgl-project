# Notes for episode 11

| Scene | Purpose |
| --- | --- |
| open | A list in a test does not show how an outside event enters a program. There is one place for it: the channel. |
| out | The declaration has two sides. Only an adaptor calls it; what the desk wants goes out in the same cycle. |
| in | A quote waits in the connector's queue, wakes the engine and is taken by the next cycle. |
| take | Three quotes that wait, taken in three ways: one a cycle, all at once with `burst`, the newest with `conflate`. A price can be conflated; an order must not be. |
| link | The status of the channel, on a light beside the screen. The screen keeps its last price. |
| swap | In a test an adaptor serves the channel. A real connection is a native adaptor with a limit on what may wait. The desk stays the same. |

## Sources

- The program runs on the [2026.12.18 compiler](https://github.com/hhenson/hgl-compiler/tree/2026.12.18), on the hgraph target. The seven tests in `hgl/` pass.
- The rules are those on channels in [Services and adaptors](https://github.com/hhenson/hgl_spec/blob/main/spec/language/services-and-adaptors.md).

The commands are those of the notes of episode 9.
