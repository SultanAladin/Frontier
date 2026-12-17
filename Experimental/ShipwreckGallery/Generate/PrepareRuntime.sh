#!/usr/bin/env bash
# ====================================================================================================
#                                                      PREPARERUNTIME.SH
# ====================================================================================================
# 🧩 Builds the headless Blender runtime used by every generator in this exhibit.
#
# The sandbox has no display libraries and ships no Blender. This script installs the official bpy
# wheel into an ignored local virtual environment, then synthesises empty display libraries so the
# frozen Blender build can start without an X server. Cycles renders on the CPU; no GPU is required.

set -euo pipefail

Root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
Venv="$Root/.venv"
Stubs="$Root/_ClaudeScratch/tmp/fakelibs"

echo "[1/4] virtual environment: $Venv"
if [ ! -x "$Venv/bin/python" ]; then
    python3 -m venv "$Venv"
fi

echo "[2/4] bpy wheel (Blender 5.0 API) and numpy"
"$Venv/bin/pip" install --quiet --upgrade pip
"$Venv/bin/pip" install --quiet bpy numpy

echo "[3/4] display-library stubs: $Stubs"
mkdir -p "$Stubs"
StubNames="libXrender.so.1 libXi.so.6 libXxf86vm.so.1 libXfixes.so.3 libSM.so.6 libICE.so.6
libGL.so.1 libEGL.so.1 libXrandr.so.2 libXinerama.so.1 libXcursor.so.1 libXcomposite.so.1
libXdamage.so.1 libxkbcommon.so.0 libwayland-client.so.0 libwayland-cursor.so.0 libwayland-egl.so.1"
for Stub in $StubNames; do
    if [ ! -f "$Stubs/$Stub" ]; then
        printf 'int fake_stub = 1;\n' > "$Stubs/stub.c"
        cc -shared -fPIC -Wl,-soname,"$Stub" -o "$Stubs/$Stub" "$Stubs/stub.c"
    fi
done

echo "[4/4] colour-management configuration"
OcioPath="$(ls "$Venv"/lib/python*/site-packages/bpy/*/datafiles/colormanagement/config.ocio | head -n 1)"
echo "      OCIO=${OcioPath#$Root/}"
echo "ready"
