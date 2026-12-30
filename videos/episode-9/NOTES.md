# Notes for episode 9

| Scene | Purpose |
| --- | --- |
| open | Three screens, one exchange, and a gap between them. |
| sits | The two halves of a service: the declaration a screen calls, and the adaptor that does the work, inside the same program. |
| collect | The engine collects the wanted symbols in one set, and the adaptor reads it as `spot.keys`. |
| serve | The adaptor takes the wanted prices from the exchange and assigns a table to `spot`. |
| back | The engine takes each entry to the screens that asked for it. The test, column by column. |
| join | A second screen joins later. A symbol already in the set has its price in the same cycle. A new symbol takes one cycle more. |
| turn | A screen changes its symbol. The set changes, and the new price is there a cycle later. |
| swap | Another adaptor serves the same declaration, and the screen's code stays as it was. |
| request | One question, one answer. Equal questions get an answer each. |
| late | An adaptor that never answers, and the time limit of the call. |

One picture stays for the first seven scenes, with the line of code under it that does what the picture shows.

## Sources

- The program runs on the [2026.12.18 compiler](https://github.com/hhenson/hgl-compiler/tree/2026.12.18), on the hgraph target. All tests in `hgl/` pass, and `join` has one test for each of its two cases.
- The rules are SVC-5 to SVC-11, SVC-23 (when a key reaches the adaptor) and SVC-37 of [Services and adaptors](https://github.com/hhenson/hgl_spec/blob/main/spec/language/services-and-adaptors.md).

## Make it again

From `hgl/`, `hgl test . --target hgraph` runs the program. From `videos/`:

```sh
python3 examples/embed.py episode-9
VOICE=heart ./build.sh episode-9 voice
./build.sh episode-9 stills T1,T2
./build.sh episode-9 video
```

Times for `T1,T2` are in `build/timeline.json` of the episode.
