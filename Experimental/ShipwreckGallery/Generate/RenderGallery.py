# ====================================================================================================
#                                                     RENDERGALLERY.PY
# ====================================================================================================
# 🧩 Camera set and render runner for the shipwreck exhibit: builds a scene, fits the requested view,
#    renders one still, and records the timing in the results log.
#
# Views are authored in metres against the assembled scene, so a view can be re-rendered at any
# resolution or sample count without touching the geometry code.

import argparse
import json
import math
import os
import sys
import time

# 📝 Cycles renders headlessly without an X server. The loader is told to resolve X/GL symbols lazily
#    so the frozen Blender build starts in a container that ships no display libraries.
try:
    sys.setdlopenflags(os.RTLD_LAZY | os.RTLD_GLOBAL)
except AttributeError:
    pass

import numpy as np
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import SceneLighting as SL

HERE = os.path.dirname(os.path.abspath(__file__))
IMAGES = os.path.abspath(os.path.join(HERE, "..", "Images"))
RESULTS = os.path.abspath(os.path.join(HERE, "..", "Results"))


# ----------------------------------------------------------------------------------------------------
#                                                   VIEW DEFINITIONS
# ----------------------------------------------------------------------------------------------------

DESERT_VIEWS = {
    "desert_hero": {
        "location": (41.0, -38.0, 13.5),
        "target": (0.0, -5.0, 2.0),
        "lens": 55.0,
        "fstop": 9.0,
        "samples": 128,
        "width": 1600,
        "height": 900,
        "exposure": -0.40,
    },
    "desert_breach": {
        "location": (17.5, -25.0, 7.0),
        "target": (1.5, -7.0, 3.0),
        "lens": 40.0,
        "fstop": 8.0,
        "samples": 96,
        "width": 1440,
        "height": 810,
        "exposure": -0.38,
    },
    "desert_coaster": {
        "location": (-40.0, -6.0, 12.0),
        "target": (-24.0, 32.0, 3.0),
        "lens": 45.0,
        "fstop": 9.0,
        "samples": 96,
        "width": 1440,
        "height": 810,
        "exposure": -0.34,
    },
    "desert_wide": {
        "location": (18.0, -33.0, 5.2),
        "target": (6.0, -4.0, 3.0),
        "lens": 24.0,
        "fstop": 8.0,
        "samples": 96,
        "width": 1600,
        "height": 700,
        "exposure": -0.42,
    },
}

ABYSS_VIEWS = {
    "abyss_hero": {
        "location": (40.0, -32.0, -3.4),
        "target": (0.0, -6.0, -7.2),
        "lens": 24.0,
        "fstop": 5.6,
        "samples": 96,
        "width": 1600,
        "height": 900,
        "exposure": 0.85,
    },
    "abyss_propeller": {
        "location": (14.0, 28.0, -12.6),
        "target": (-1.0, 12.0, -11.0),
        "lens": 40.0,
        "fstop": 8.0,
        "samples": 96,
        "width": 1440,
        "height": 810,
        "exposure": 0.95,
    },
    "abyss_wide": {
        "location": (26.0, -34.0, -12.6),
        "target": (-8.0, -2.0, -8.0),
        "lens": 22.0,
        "fstop": 8.0,
        "samples": 96,
        "width": 1600,
        "height": 700,
        "exposure": 0.80,
    },
}


# ----------------------------------------------------------------------------------------------------
#                                                   RUNNER
# ----------------------------------------------------------------------------------------------------

def BuildScene(SceneName):
    if SceneName == "desert":
        import SceneDesert as Module
        return Module.BuildDesertScene()
    if SceneName == "abyss":
        import SceneAbyss as Module
        return Module.BuildAbyssScene()
    raise SystemExit("unknown scene: %s" % SceneName)


def RenderView(SceneName, ViewName, Views, Overrides=None, Prebuilt=None):
    Started = time.time()
    if Prebuilt is None:
        BuildScene(SceneName)
    View = dict(Views[ViewName])
    if Overrides:
        View.update(Overrides)

    Set = SL.GetCollection if False else None
    Camera = SL.CreateCamera("GalleryCamera", View["location"], View["target"],
                             Lens=View.get("lens", 45.0), FStop=View.get("fstop", 8.0))
    SL.ConfigureRender(Samples=View.get("samples", 96), Width=View.get("width", 1280),
                       Height=View.get("height", 720), Denoise=True, MaxBounces=5,
                       Exposure=View.get("exposure", 0.0))

    Output = os.path.join(IMAGES, ViewName + ".png")
    os.makedirs(IMAGES, exist_ok=True)
    SL.RenderTo(Output)
    Duration = time.time() - Started
    Report = {
        "view": ViewName,
        "scene": SceneName,
        "output": Output,
        "seconds": round(Duration, 1),
        "samples": View.get("samples"),
        "resolution": [View.get("width"), View.get("height")],
        "camera": {"location": list(View["location"]), "lens": View.get("lens"),
                   "fstop": View.get("fstop")},
    }
    os.makedirs(RESULTS, exist_ok=True)
    with open(os.path.join(RESULTS, "RenderLog.jsonl"), "a") as Handle:
        Handle.write(json.dumps(Report) + "\n")
    print("RENDERED %s in %.1f s" % (ViewName, Duration))
    return Report


def Main():
    Parser = argparse.ArgumentParser()
    Parser.add_argument("--scene", required=True, choices=["desert", "abyss"])
    Parser.add_argument("--view", default=None)
    Parser.add_argument("--samples", type=int, default=None)
    Parser.add_argument("--width", type=int, default=None)
    Parser.add_argument("--height", type=int, default=None)
    Parser.add_argument("--lens", type=float, default=None)
    Arguments = Parser.parse_args()

    Views = DESERT_VIEWS if Arguments.scene == "desert" else ABYSS_VIEWS
    if Arguments.view == "all" or Arguments.view is None:
        for ViewName in Views:
            RenderView(Arguments.scene, ViewName, Views)
        return
    if Arguments.view not in Views:
        raise SystemExit("unknown view: %s" % Arguments.view)
    Overrides = {}
    for Key in ("samples", "width", "height", "lens"):
        Value = getattr(Arguments, Key)
        if Value is not None:
            Overrides[Key] = Value
    RenderView(Arguments.scene, Arguments.view, Views, Overrides)


if __name__ == "__main__":
    Main()
