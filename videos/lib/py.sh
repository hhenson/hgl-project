#!/bin/bash
# Python with every package the build uses. Usage: lib/py.sh script.py args...
# torch is held below 2.9: a package under kokoro still uses torch.jit.script.
here=$(cd "$(dirname "$0")/.." && pwd); export UV_CACHE_DIR=${UV_CACHE_DIR:-$here/.cache/uv} HF_HOME=${HF_HOME:-$here/.cache/hf}
exec nice -n 19 uv run --no-project --python 3.12 --index https://download.pytorch.org/whl/cpu \
  --with 'kokoro==0.9.4' --with 'torch<2.9' --with 'piper-tts==1.*' --with pyloudnorm --with imageio-ffmpeg --with pillow \
  --with 'en_core_web_sm@https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl' \
  python -W ignore "$@"
