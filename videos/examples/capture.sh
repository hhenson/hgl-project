#!/bin/bash
# Checks and runs the programs of episode 2; writes the output as printed to ../episode-2/hgl/.
# HGL: the compiler; HGL_HGRAPH_SDK and HGL_HGRAPH_DEPS: what it builds against. All three from outside.
# TMPDIR and XDG_CACHE_HOME: where the builds go; by default inside this folder.
cd "$(dirname "$0")"; o=$PWD/../episode-2/hgl; mkdir -p "$o"
export TMPDIR=${TMPDIR:-$PWD/../.cache/tmp} XDG_CACHE_HOME=${XDG_CACHE_HOME:-$PWD/../.cache/xdg}; mkdir -p "$TMPDIR" "$XDG_CACHE_HOME"
h() { nice -n 19 memcap 16G timeout 300 "$HGL" "$@"; }
(cd desk && h check -q > "$o/check.txt" 2>&1; h test -q --target hgraph -j 6 > "$o/test.txt" 2>&1; h run -q -j 6 > "$o/run.txt" 2>&1)
(cd desk-live && h check -q > "$o/live-check.txt" 2>&1; h test -q --target hgraph -j 6 > "$o/live-test.txt" 2>&1)
(cd desk-limit && h check -q > "$o/limit-check.txt" 2>&1)
(cd desk-swapped && h check -q > "$o/swapped.txt" 2>&1)
(cd desk-limit && h test -q --target hgraph -j 6 > "$o/limit.txt" 2>&1)
(cd desk && h run -q -j 6 2>&1 | cmp - "$o/run.txt" && echo "second run: the same")
(cd desk-live && h run -q --config length=8s -j 6 > "$o/live.txt" 2>&1)
# only change to the output: the folder in front of a file name goes
sed -i -E "s#/[^ ]*/\./##g" "$o"/*.txt
cp desk/desk.hgl desk/today.hgl "$o/"; cp desk-limit/desk.hgl "$o/limit.hgl"; cp desk-live/today.hgl "$o/live.hgl"
python3 embed.py ../episode-2
