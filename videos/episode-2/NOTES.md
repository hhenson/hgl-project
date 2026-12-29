# Notes: episode 2

| Version | File | What |
|---|---|---|
| 1 | rough.mp4, rough.srt | first version, voice Kokoro Heart (its script and pictures: build/script-1.md, build/scenes-1.js) |
| 2 | rough-2.mp4, rough-2.srt | `mean` takes the rolling window and is a node; three value functions |

## Rebuild

    OUT=rough-2 ./build.sh episode-2            voice, pictures, video, captions (run in the folder above)
    HGL=... HGL_HGRAPH_SDK=... HGL_HGRAPH_DEPS=... examples/capture.sh
                                           checks and runs the programs again, and puts code and output into scenes.js

The rest is as in `../episode-1/NOTES.md`.

## Code and output on the screen

Compiler 2026.12.18. The pictures take every program line and every output line from `hgl/`, so nothing is typed twice.

| Shown | Source | How it was checked |
|---|---|---|
| the three `const fn`, `last_three`, `mean`, `average_of_3`, `desk`, both tests | `../examples/desk/desk.hgl`, the whole file but its `module` line | `hgl check`; `hgl test`: 2 passed |
| `application today` | `../examples/desk/today.hgl`, the whole file | `hgl check`; `hgl run`: 4 lines, a second run gives the same |
| shares and price swapped | `../examples/desk-swapped` | `hgl check` refuses it, 2 errors |
| the limit 4.0 | `../examples/desk-limit` | `hgl test`: 2 failed, as shown |
| `run day()` | `../examples/desk-live` | `hgl check`; `hgl test`: 2 passed; `hgl run` with `--config length=8s`; without it the run goes on until it is stopped |

In "A graph inside a box", `last_three` stands above `mean`; in the file it is the other way round.

Changes to the output: the folder in front of `desk.hgl` is removed; of the refused check, the two summary lines
above the errors are left out; long lines are wrapped. The real commands also had `-j 6`. The waits in the terminal
are shortened. The tables and small examples beside the code are drawings; they agree with the tests and with the
table in script.md.

## Spoken forms

`HGL` is written `H G L`, `f64` "F sixty-four", `i64` "I sixty-four", C++ "C plus plus". Kokoro's own sound
spelling was looked at for these (not C++) and for `const`, `eval` (ih-VAL), `when` and `yield`. `fn` is never spoken.

## Differences from episode 1

- The graph has one more box, `screen`; in episode 1 the screen stood outside the graph.
- The screen shows value and alert only, as one text. Several outputs need a struct, which is episode 5.

## What I would improve

- `last_three` and `mean` have a `when` and a window, which are episodes 3 and 4. They get a few sentences here.
- "The first test" has the densest screen: the long failure line.
- The code of `today` is the smallest program text in the video (19 pixels at 720p).
- No sound besides the voice.
