#!/usr/bin/env bash
# ====================================================================================================
#                                                     RENDERALL.SH
# ====================================================================================================
# 🧩 Renders every gallery view for both scenes in sequence, appending timings to Results/RenderLog.jsonl.
set -euo pipefail
Here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
"$Here/RunHeadless.sh" "$Here/RenderGallery.py" --scene desert --view all
"$Here/RunHeadless.sh" "$Here/RenderGallery.py" --scene abyss --view all
echo "all gallery views rendered"
