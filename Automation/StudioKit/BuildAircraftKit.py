#==========================================================================================================================================
#                                                       BUILDAIRCRAFTKIT.PY
#==========================================================================================================================================
# 🧩 Author, validate, audit connectivity, and tessellate the Frontier SolidArc Aircraft Fleet (7 AAA flat-colour planes):
#      • Parametric SolidArc documents → Content/SolidArc/Aircraft/*.solidarc
#      • Rigged & animated game meshes → Content/Geometry/Aircraft/*.glb
#      • Blender / DCC meshes          → Content/Geometry/Aircraft/*.obj + *.mtl
#      • Kit manifest                  → Content/Geometry/Aircraft/AircraftKitManifest.json
#
#    python3 Automation/StudioKit/BuildAircraftKit.py [--only Name] [--crease 42]

import argparse
import collections
import json
import sys
import time
from pathlib import Path

ToolRoot = Path(__file__).resolve().parent
RepositoryRoot = ToolRoot.parents[1]
sys.path.insert(0, str(ToolRoot))

import MeshKit                                                                               # noqa: E402
from Materials import StudioFinishes                                                         # noqa: E402
from Parts.Aircraft import BuildCarrierFighter, BuildInlineFighter, BuildTwinBoomFighter     # noqa: E402
from Parts.MilitaryAircraft import MilitaryAircraftBuilders                                  # noqa: E402
from ValidateSolidArc import ValidateDocument                                                # noqa: E402

DocumentRoot = RepositoryRoot / 'Content' / 'SolidArc' / 'Aircraft'
MeshRoot = RepositoryRoot / 'Content' / 'Geometry' / 'Aircraft'
GroundTolerance = 0.0020

AircraftCatalogue = [
    ('Modern Transport', MilitaryAircraftBuilders[0]),                                       # TacticalJetTransport (C-17)
    ('Modern Transport', MilitaryAircraftBuilders[1]),                                       # TacticalTurbopropAirlifter (A400M/C-130J)
    ('Modern Fighter', MilitaryAircraftBuilders[3]),                                         # StealthAirSuperiorityJet (F-22)
    ('WWII Fighter', MilitaryAircraftBuilders[2]),                                           # MustangBubbleFighter (P-51D)
    ('WWII Fighter', BuildInlineFighter),                                                    # InlineFighter (Spitfire)
    ('WWII Fighter', BuildCarrierFighter),                                                   # CarrierFighter (F4U Corsair)
    ('WWII Fighter', BuildTwinBoomFighter),                                                  # TwinBoomFighter (P-38 Lightning)
]


def OpenSolids(Kit):
    Leaks = []
    for Record in Kit.Solids:
        Scratch = MeshKit.Mesh()
        Record.Tessellate(Scratch)
        if not Scratch.Triangles:
            Leaks.append(Record.Caption)
            continue
        Counts = collections.Counter()
        for Triangle in Scratch.Triangles:
            for Edge in ((Triangle[0], Triangle[1]), (Triangle[1], Triangle[2]), (Triangle[2], Triangle[0])):
                Counts[Edge] += 1
        if any(Counts[(B, A)] != Count for (A, B), Count in Counts.items()):
            Leaks.append(Record.Caption)
    return Leaks


def CheckConnectivity(Kit, GapTolerance=0.025):
    """Verify 100% of solid bodies form one physically connected aircraft assembly (zero floating/detached parts)."""
    Boxes = []
    for Record in Kit.Solids:
        Scratch = MeshKit.Mesh()
        Record.Tessellate(Scratch)
        if not Scratch.Positions:
            continue
        Low, High = Scratch.Bounds()
        Boxes.append((Record.Caption, Low, High))
    if len(Boxes) <= 1:
        return []

    def Touching(A, B):
        return (A[1][0] <= B[2][0] + GapTolerance and B[1][0] <= A[2][0] + GapTolerance and
                A[1][1] <= B[2][1] + GapTolerance and B[1][1] <= A[2][1] + GapTolerance and
                A[1][2] <= B[2][2] + GapTolerance and B[1][2] <= A[2][2] + GapTolerance)

    Count = len(Boxes)
    Visited = [False] * Count
    Components = []
    for Start in range(Count):
        if Visited[Start]:
            continue
        Queue = collections.deque([Start])
        Visited[Start] = True
        Comp = []
        while Queue:
            Idx = Queue.popleft()
            Comp.append(Idx)
            for Other in range(Count):
                if not Visited[Other] and Touching(Boxes[Idx], Boxes[Other]):
                    Visited[Other] = True
                    Queue.append(Other)
        Components.append(Comp)

    if len(Components) <= 1:
        return []
    Components.sort(key=len, reverse=True)
    Detached = []
    for Comp in Components[1:]:
        Detached.extend(Boxes[Idx][0] for Idx in Comp)
    return Detached


def FormatBounds(Low, High):
    Size = [(High[Axis] - Low[Axis]) for Axis in range(3)]
    return '%.2f × %.2f × %.2f m' % (Size[0], Size[1], Size[2])


def Main():
    Parser = argparse.ArgumentParser(description='Generate Frontier SolidArc aircraft documents and GLB/OBJ meshes.')
    Parser.add_argument('--only', action='append', default=[], help='Build only named aircraft part(s).')
    Parser.add_argument('--crease', type=float, default=42.0, help='Normal crease angle in degrees.')
    Options = Parser.parse_args()

    DocumentRoot.mkdir(parents=True, exist_ok=True)
    MeshRoot.mkdir(parents=True, exist_ok=True)

    Wanted = set(Options.only)
    Started = time.time()
    Manifest = []
    FaultCount = 0

    print('%-28s %-17s %6s %8s %8s %-24s %s' % ('Aircraft', 'Class', 'Bodies', 'Tris', 'Verts', 'Extent (L×W×H)', 'Status'))
    print('-' * 112)

    for Category, Builder in AircraftCatalogue:
        Kit = Builder()
        if Wanted and Kit.Name not in Wanted:
            continue

        Document = Kit.Author()
        DocumentPath = DocumentRoot / ('%s.solidarc' % Kit.Name)
        Text = Document.Render()
        DocumentPath.write_text(Text, encoding='utf-8')
        Faults, Facts = ValidateDocument(DocumentPath)

        for Issue in Kit.CheckRig():
            Faults.append('rig: %s' % Issue)

        Mesh = Kit.Tessellate()
        Low, High = Mesh.Bounds()

        if abs(Low[2] - Kit.Hover) > GroundTolerance:
            Faults.append('sits %+.1f mm off tarmac (expected 0 mm)' % ((Low[2] - Kit.Hover) * 1000.0))

        Leaks = OpenSolids(Kit)
        if Leaks:
            Faults.append('%d open solid(s): %s' % (len(Leaks), ', '.join(Leaks[:4])))

        Floating = CheckConnectivity(Kit)
        if Floating:
            Faults.append('%d floating/detached solid(s): %s' % (len(Floating), ', '.join(Floating[:6])))

        FaultCount += len(Faults)

        MeshKit.WriteBinaryGltf(
            Mesh, StudioFinishes, MeshRoot / ('%s.glb' % Kit.Name), Kit.Name,
            Options.crease,
            (Kit.Links, Kit.LinkMeshes()) if Kit.Links else None,
            Clips=Kit.Clips if Kit.Clips else None,
        )
        Vertices, Triangles = MeshKit.WriteWavefront(
            Mesh, StudioFinishes, MeshRoot / ('%s.obj' % Kit.Name), MeshRoot / ('%s.mtl' % Kit.Name),
            Kit.Name, Options.crease,
        )

        Verdict = 'OK' if not Faults else '%d FAULT(S)' % len(Faults)
        print('%-28s %-17s %6d %8d %8d %-24s %s' %
              (Kit.Name, Category, Facts.get('Bodies', 0), Triangles, Vertices, FormatBounds(Low, High), Verdict))
        if Kit.Links:
            print('    ⤷ rig: %d links, %d clip(s): %s' %
                  (len(Kit.Links), len(Kit.Clips),
                   ', '.join('%s (%.0fs)' % (M.Name, M.Duration) for M in Kit.Clips)))
        for Fault in Faults:
            print('    ✗ %s' % Fault)

        Manifest.append({
            'Name': Kit.Name,
            'Title': Kit.Title,
            'Category': Category,
            'Description': Kit.Description,
            'Summary': Kit.Summary,
            'Document': str(DocumentPath.relative_to(RepositoryRoot)).replace('\\', '/'),
            'Mesh': 'Content/Geometry/Aircraft/%s.glb' % Kit.Name,
            'Wavefront': 'Content/Geometry/Aircraft/%s.obj' % Kit.Name,
            'Bodies': Facts.get('Bodies', 0),
            'Steps': Facts.get('Steps', 0),
            'Triangles': Triangles,
            'Vertices': Vertices,
            'HasCargoRamp': any(L.Name == 'CargoRamp' for L in Kit.Links),
            'Links': [Entry.Record() for Entry in Kit.Links],
            'Clips': [Motion.Record() for Motion in Kit.Clips],
            'ExtentMetres': [round(High[Axis] - Low[Axis], 3) for Axis in range(3)],
            'Minimum': [round(Low[Axis], 4) for Axis in range(3)],
            'Maximum': [round(High[Axis], 4) for Axis in range(3)],
        })

    print('-' * 112)
    TotalTris = sum(E['Triangles'] for E in Manifest)
    TotalBodies = sum(E['Bodies'] for E in Manifest)
    print('%d aircraft · %d CAD bodies · %d triangles · %.2f s'
          % (len(Manifest), TotalBodies, TotalTris, time.time() - Started))

    ManifestPath = MeshRoot / 'AircraftKitManifest.json'
    ManifestPath.write_text(json.dumps({
        'Kit': 'Frontier Procedural WWII & Modern Military Aircraft Kit',
        'Units': 'metres',
        'UpAxis': 'Z',
        'Generator': 'Automation/StudioKit/BuildAircraftKit.py',
        'Parts': Manifest,
    }, indent=2), encoding='utf-8')
    print('Manifest → %s' % ManifestPath.relative_to(RepositoryRoot))

    if FaultCount:
        print('\n%d fault(s) found — fix before shipping.' % FaultCount)
        return 1
    print('All SolidArc aircraft documents validated; all solids closed; zero floating pieces; wheels seated at Z = 0.000.')
    return 0


if __name__ == '__main__':
    raise SystemExit(Main())
