# Notes: episode 1

| Version | File | What |
|---|---|---|
| 1 | rough.mp4, rough.srt | first version, voice Piper Cori (its script and pictures: build/script-1.md, build/scenes-1.js) |
| 2 | rough-2.mp4, rough-2.srt | new tone, last third split into shorter sentences, voice Kokoro Heart |
| 3 | rough-3.mp4, rough-3.srt | last HGL line is `worth` with `shares: i64`, as in episode 2; a plain cut to "values over time" (version 2: build/script-2.md, build/scenes-2.js) |

## Rebuild

From the folder above this one:

    OUT=rough-3 ./build.sh episode-1                voice, pictures, video, captions
    OUT=emma VOICE=emma ./build.sh episode-1     the same in another voice (names: lib/voices.json)
    OUT=rough-3 ./build.sh episode-1 voice          only sound, captions, timing and the list of speeds
    ./build.sh episode-1 stills 10,45.5             single pictures -> episode-1/build/stills
    WIDTH=1920 OUT=full ./build.sh episode-1 video  full size
    ./build.sh compare heart emma george michael alba norman   voices-compare.mp4

It needs uv, node, npm and Chrome; the rest is fetched into this folder. Low priority, at most 6 threads
for the voice and 4 browser pages for the pictures.

- `script.md` is the source: text, pauses, cues. Pictures wait for cues, so a changed sentence moves them.
- `scenes.js` holds the pictures, one function for each scene. `../lib/draw.js` holds the shared pieces.
- `../lib/speak.py` makes voice, captions and timing; `../lib/render.mjs` makes the frames.
- A new episode is a folder with its own `script.md` and `scenes.js`.

## Speed of each line

The voice step writes `build/pace.tsv`: words a minute for each line, and its speed against the middle
line. Speed is counted in syllables, because a line full of numbers has few words. A line more than 8%
above the middle is spoken again, slower. Look at this list before every video.

## Voices in voices-compare.mp4

Same text, same loudness (-16 LUFS), same average speaking speed. "Setting" is how far the voice was
moved from its own speed to reach that; far from 1.00 may sound less natural.

| | Voice | Kind | Starts | Words/min | Setting | Pauses inside sentences: number, middle, longest | Licence | Source |
|---|---|---|---|---|---|---|---|---|
| A | Kokoro Heart (`af_heart`) | American, woman | 0:00 | 183 | 1.08 | 8, 0.20 s, 0.34 s | Apache 2.0 | huggingface.co/hexgrad/Kokoro-82M |
| B | Kokoro Emma (`bf_emma`) | British, woman | 0:51 | 186 | 1.06 | 3, 0.33 s, 0.34 s | Apache 2.0 | same |
| C | Kokoro George (`bm_george`) | British, man | 1:41 | 178 | 1.22 | 10, 0.23 s, 0.33 s | Apache 2.0 | same |
| D | Kokoro Michael (`am_michael`) | American, man | 2:32 | 181 | 1.19 | 8, 0.26 s, 0.35 s | Apache 2.0 | same |
| E | Piper Alba (`en_GB-alba-medium`) | Scottish, woman | 3:24 | 177 | 1.13 | 9, 0.23 s, 0.37 s | CC BY 4.0: a credit in the video description | huggingface.co/rhasspy/piper-voices (model card); datashare.ed.ac.uk/handle/10283/3270 |
| F | Piper Norman (`en_US-norman-medium`) | American, man | 4:16 | 175 | 0.98 | 13, 0.29 s, 0.61 s | public domain | huggingface.co/rhasspy/piper-voices (model card) |

All six licences allow a monetised video. Kokoro's page says that its training data was permissive or free
of copyright, and that it includes synthetic speech from commercial systems. Left out for their licence:
Piper Ryan and HFC Male (not for commercial use), Alan (all rights reserved), Northern English Male
(share-alike).

Heart is used in version 2 because Kokoro's own page grades it A, the best of its voices; the best British
one there, Emma, has B-. This is a choice from published grades and measurements, not from listening.

Font: Noto Sans and Noto Sans Mono (SIL Open Font Licence). No music, no pictures from others. The HGL
line is in `hgl/desk.hgl` and passes `hgl check`. The callback code is made up and says so on the screen.

## What I would improve

- The alert never changes in "values over time"; a price of 57 would show an alarm there.
- With a Piper voice, cues inside a sentence are placed by counting letters and can be a little off.
  Kokoro gives the time of each word, so there they are exact.
- No sound besides the voice. A soft tick when a change enters the graph could help.
