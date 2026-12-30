# Notes for episode 14

| Scene | Purpose |
| --- | --- |
| open | The text on one side, the running desk on the other. The compiler lies between them. |
| check | The text is taken apart, each part gets a type, and a mistake is reported at its place. Nothing has been built yet. |
| write | One line of HGL as the C++ node that it becomes, with the mark that leads back to the line. |
| build | The C++ is compiled and joined with the engine. The time of a first run, of a run after a change, and of a run with no change. |
| start | The program puts its graph together once. From then on only ticks move. |
| target | The first half of the road does not depend on the engine. HGraph is the engine today; one in Rust is being built. |
| daily | The three commands, and the arrow in the editor. |

## Sources

- The program, the message, the C++ and the times come from the [2026.12.18 compiler](https://github.com/hhenson/hgl-compiler/tree/2026.12.18), on the hgraph target. The message is that of `hgl check` with `"400"` in place of `qty`, without its first line. The C++ is what `hgl emit` writes for line 3, with the namespaces, the types of the inputs and the attributes left out.
- The times are of one `hgl test` each, with eight jobs: the first with an empty cache, the second after one operator was changed, the third with no change.

The commands are those of the notes of episode 9.
