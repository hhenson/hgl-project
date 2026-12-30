# Notes for episode 10

| Scene | Purpose |
| --- | --- |
| open | A subscription goes both ways. Without the question it is a feed, and without the answer a publish. |
| feed | Reference data: the instrument list with the lot sizes, and the open accounts. One adaptor serves both. |
| late | A screen that opens later has the whole list in the same cycle. After that only what is new travels. |
| publish | Two traders report a position each, instrument and quantity. The adaptor reads them under a key for each trader. |
| pair | One adaptor reads the publish and serves the totals per instrument as a feed. The test, column by column. |
| four | The four patterns: who speaks first, and who gets an answer. |

## Sources

- The program runs on the [2026.12.18 compiler](https://github.com/hhenson/hgl-compiler/tree/2026.12.18), on the hgraph target. The six tests in `hgl/` pass.
- The rules are SVC-4 (a feed), SVC-9 (what an adaptor reads and assigns) and SVC-52 (the dictionary of a publish) of [Services and adaptors](https://github.com/hhenson/hgl_spec/blob/main/spec/language/services-and-adaptors.md).

The picture is the one of episode 9. The commands are those of its notes.
