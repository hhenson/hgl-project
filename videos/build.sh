#!/bin/bash
# build.sh EPISODE_DIR [voice | stills T1,T2 | video | all]     default: all
# build.sh compare VOICE...                                     voices-compare.mp4
# Settings: VOICE (a name from lib/voices.json), OUT (name of the mp4 and srt), WIDTH, FPS, WORKERS, SCENES (compare only)
set -euo pipefail
cd "$(dirname "$0")"
export UV_CACHE_DIR=$PWD/.cache/uv TMPDIR=$PWD/.cache/tmp HF_HOME=$PWD/.cache/hf HF_HUB_DISABLE_TELEMETRY=1 npm_config_cache=$PWD/.cache/npm PUPPETEER_SKIP_DOWNLOAD=1
mkdir -p "$TMPDIR" voices; low="nice -n 19 timeout"; py="lib/py.sh"
[ -d node_modules/puppeteer-core ] || $low 300 npm install --no-audit --no-fund --ignore-scripts
ff() { $py -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())'; }
picture() { # DIR FFMPEG OUTPUT
  $low 3000 node lib/render.mjs "$1" video "$2" "${WIDTH:-1280}" "${FPS:-30}" "${WORKERS:-4}"
  $low 300 "$2" -y -v error -i "$1/build/picture.mp4" -i "$1/build/narration.wav" -map 0:v -map 1:a -c:v copy -ar 48000 -c:a aac -b:a 160k -map_metadata -1 -movflags +faststart "$3"
  ls -l "$3"; }
if [ "$1" = compare ]; then
  shift; d=voices-compare; mkdir -p $d/build
  for v in "$@"; do timeout 900 $py lib/speak.py episode-1 "$v" --scenes "${SCENES:-desk,forgotten}" --out $d/build/$v > $d/build/$v.log 2>&1 || { tail $d/build/$v.log; exit 1; }; done
  f=$(ff); $py lib/compare.py $d "$f" "$@"; picture $d "$f" voices-compare.mp4; exit
fi
ep=${1%/}; step=${2:-all}; out=${OUT:-rough}; mkdir -p "$ep/build"
if [ $step = voice ] || [ $step = all ]; then timeout 1500 $py lib/speak.py "$ep" "${VOICE:-heart}" --out "$ep/build" --srt "$ep/$out.srt"; fi
if [ $step = stills ]; then $low 300 node lib/render.mjs "$ep" stills "$3"; fi
if [ $step = video ] || [ $step = all ]; then picture "$ep" "$(ff)" "$ep/$out.mp4"; fi
