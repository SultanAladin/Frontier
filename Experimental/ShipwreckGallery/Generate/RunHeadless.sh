#!/usr/bin/env bash
# ====================================================================================================
#                                                      RUNHEADLESS.SH
# ====================================================================================================
# 🧩 Launches a generator or render job with the headless Blender runtime fully configured.
#
# Three environment facts are established here rather than inside each Python entry point:
#   - OCIO must point at the bpy wheel's own colour-management config, or AgX is unavailable and the
#     renders come back as raw linear data.
#   - The stub display libraries must be on the loader path so the frozen Blender build starts with
#     no X server present.
#   - LD_LIBRARY_PATH must be exported before the interpreter starts.
#
# Usage: Generate/RunHeadless.sh Generate/RenderGallery.py --scene desert --view desert_hero

set -euo pipefail

Root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
Venv="$Root/.venv"
Stubs="$Root/_ClaudeScratch/tmp/fakelibs"

if [ ! -x "$Venv/bin/python" ]; then
    echo "missing runtime: run Generate/PrepareRuntime.sh first" >&2
    exit 2
fi

OcioPath="$(ls "$Venv"/lib/python*/site-packages/bpy/*/datafiles/colormanagement/config.ocio | head -n 1)"
export OCIO="$OcioPath"
export LD_LIBRARY_PATH="$Stubs:${LD_LIBRARY_PATH:-}"

exec "$Venv/bin/python" "$@"
