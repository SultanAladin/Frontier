#==========================================================================================================================================
#                                                   IMPORTAIRCRAFTTOBLENDER.PY
#==========================================================================================================================================
# 🧩 One-click Blender 4.x importer for the Frontier 7-Aircraft SolidArc Military & WWII Aviation Fleet:
#      blender --python Automation/StudioKit/ImportAircraftToBlender.py
#    Imports every rigged .glb aircraft (with embedded CargoRamp / CargoDoorUpper / Propeller / Turbofan animations)
#    arranged cleanly in a tarmac flight-line collection, ready for rendering or game export.

import json
import sys
from pathlib import Path

try:
    import bpy                                                                               # type: ignore
except ImportError:
    print('Run this script inside Blender: blender --python Automation/StudioKit/ImportAircraftToBlender.py')
    sys.exit(0)

RepoRoot = Path(__file__).resolve().parents[2]
ManifestPath = RepoRoot / 'Content' / 'Geometry' / 'Aircraft' / 'AircraftKitManifest.json'

if not ManifestPath.exists():
    raise FileNotFoundError('Build the aircraft kit first: python3 Automation/StudioKit/BuildAircraftKit.py')

Manifest = json.loads(ManifestPath.read_text(encoding='utf-8'))

FlightLine = bpy.data.collections.new('Frontier_AirWing_Fleet')
bpy.context.scene.collection.children.link(FlightLine)

CursorY = 0.0
for Index, Entry in enumerate(Manifest['Parts']):
    GlbPath = RepoRoot / Entry['Mesh']
    if not GlbPath.exists():
        continue

    Before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(GlbPath))
    Added = [Obj for Obj in bpy.data.objects if Obj not in Before]

    Sub = bpy.data.collections.new(Entry['Name'])
    FlightLine.children.link(Sub)
    SpanY = Entry['ExtentMetres'][1]
    RowX = 0.0 if Entry['Category'].startswith('Modern') else 44.0
    if Index == 3:
        CursorY = 0.0

    for Obj in Added:
        for Coll in list(Obj.users_collection):
            Coll.objects.unlink(Obj)
        Sub.objects.link(Obj)
        if Obj.parent is None:
            Obj.location.x += RowX
            Obj.location.y += CursorY

    CursorY += max(SpanY * 1.18, 16.0)

print('Imported %d Frontier SolidArc aircraft into collection "Frontier_AirWing_Fleet".' % len(Manifest['Parts']))
