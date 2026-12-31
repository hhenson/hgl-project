# The HGL videos

Short videos that explain HGL with one small trading desk. [SERIES.md](SERIES.md) has the plan, the tone, the pace and the list of episodes. Read it first. The published episodes are in [one playlist](https://www.youtube.com/playlist?list=PLCOQ1sn-sg4A).

An episode is a folder:

| File | What it holds |
| --- | --- |
| `script.md` | The spoken text, scene by scene, with the marks that the pictures wait for |
| `scenes.js` | The drawings, made with `lib/draw.js` |
| `hgl/` | The programs shown. Each passes `hgl check`, and its tests pass |
| `NOTES.md` | What each scene is for, and what was decided |

`build.sh EPISODE voice` makes the voice and prints the speed of every line. `build.sh EPISODE stills T1,T2` draws single pictures, and `build.sh EPISODE` the whole video. Voices, pictures and videos are not kept here.

Episodes 1 and 2 are the pattern for the next ones: the same colours, the same drawing of a graph, the same desk.
