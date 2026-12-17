#==========================================================================================================================================
#                                                   IMPORTTRAINSTOBLENDER.PY
#==========================================================================================================================================
# 🧩 Blender 4.x Python helper to import all SolidArc-generated Frontier train .glb assets into a clean collection,
#    align rolling stock onto the 1,435 mm standard-gauge track, and optionally scatter an apocalyptic derailment!
#
#    Run from Blender scripting workspace or CLI:
#      blender --python Automation/StudioKit/ImportTrainsToBlender.py -- --mode consist
#      blender --python Automation/StudioKit/ImportTrainsToBlender.py -- --mode apocalypse --seed 42

import math
import random
import sys
from pathlib import Path

try:
    import bpy
except ImportError:
    print('Run this script inside Blender: blender --python Automation/StudioKit/ImportTrainsToBlender.py')
    raise SystemExit(1)

RepoRoot = Path(__file__).resolve().parents[2]
MeshDir = RepoRoot / 'Content' / 'Geometry' / 'Trains'
RailHeadZ = 0.334                                                                            # 0.360 railhead minus 0.026 flange drop

ConsistSpec = [
    ('DieselFreightLocomotive', 22.8),
    ('EuroElectricFreightLoco', 19.8),
    ('ArmoredDieselFreightLoco', 22.1),
    ('MetroElectricTrain', 20.6),
    ('MetroBulletLeadCar', 21.4),
    ('MetroBrutalistLeadCar', 20.8),
    ('FreightBoxcar50ft', 17.8),
    ('CoalHopperCar', 17.0),
    ('CoveredGrainHopper', 18.4),
    ('IndustrialTankCar', 18.1),
    ('SteelMillGondola', 17.6),
    ('IntermodalWellCar', 18.6),
    ('HeavyBulkheadFlatcar', 19.8),
    ('CommuterPassengerCoach', 21.5),
    ('CupolaCaboose', 13.0),
]


def ParseArgs():
    Args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    Mode = 'consist'
    Seed = 42
    for Idx, Token in enumerate(Args):
        if Token == '--mode' and Idx + 1 < len(Args):
            Mode = Args[Idx + 1]
        elif Token == '--seed' and Idx + 1 < len(Args):
            Seed = int(Args[Idx + 1])
    return Mode, Seed


def ImportGlb(Name, Location=(0.0, 0.0, 0.0), Rotation=(0.0, 0.0, 0.0), Collection=None):
    PathGlb = MeshDir / ('%s.glb' % Name)
    if not PathGlb.exists():
        raise FileNotFoundError('Run `python3 Automation/StudioKit/BuildTrainKit.py` first: missing %s' % PathGlb)
    Before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(PathGlb))
    Added = [Obj for Obj in bpy.data.objects if Obj not in Before]
    Root = bpy.data.objects.new(Name + '_Root', None)
    Root.location = Location
    Root.rotation_euler = Rotation
    TargetCol = Collection or bpy.context.scene.collection
    TargetCol.objects.link(Root)
    for Obj in Added:
        if Obj.parent is None:
            Obj.parent = Root
        for Col in list(Obj.users_collection):
            Col.objects.unlink(Obj)
        TargetCol.objects.link(Obj)
    return Root


def Main():
    Mode, Seed = ParseArgs()
    Rng = random.Random(Seed)

    Collection = bpy.data.collections.new('Frontier_TrainKit_%s' % Mode.title())
    bpy.context.scene.collection.children.link(Collection)

    # Lay 11 modular 12 m track segments (-60 m .. +60 m)
    for SegmentIdx in range(-5, 6):
        ImportGlb('StandardGaugeTrack', Location=(SegmentIdx * 12.0, 0.0, 0.0), Collection=Collection)

    CursorX = 36.0
    for Name, Pitch in ConsistSpec:
        if Mode == 'apocalypse':
            Yaw = math.radians(Rng.uniform(-24.0, 24.0))
            Roll = math.radians(Rng.choice([0.0, Rng.uniform(-18.0, 18.0), Rng.uniform(55.0, 78.0)]))
            OffsetY = Rng.uniform(-4.5, 4.5)
            DropZ = 0.05 if abs(Roll) > 0.5 else RailHeadZ * Rng.uniform(0.65, 1.0)
            ImportGlb(Name, Location=(CursorX, OffsetY, DropZ), Rotation=(Roll, 0.0, Yaw), Collection=Collection)
        else:
            ImportGlb(Name, Location=(CursorX, 0.0, RailHeadZ), Collection=Collection)
        CursorX -= Pitch

    print('Imported Frontier Train Kit (%s, seed=%d) into Blender collection %s' % (Mode, Seed, Collection.name))


if __name__ == '__main__':
    Main()
