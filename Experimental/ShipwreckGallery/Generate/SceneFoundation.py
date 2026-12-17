# ====================================================================================================
#                                                     SCENEFOUNDATION.PY
# ====================================================================================================
# 🧩 Shared scene substrate: flat material archive, polygon-surface construction, and shading helpers.
#
# Every wreck asset in this exhibit is generated from continuous lofts, so no asset relies on an
# imported image, a photograph, or a generated bitmap. Materials carry flat physical constants only
# (base colour, metallic, roughness, IOR) plus a per-vertex weathering field that darkens crevices and
# stains exposed plate; no texture maps are sampled anywhere in the scene.

import math
import numpy as np
import bmesh
import bpy
from mathutils import Vector, Matrix


# ----------------------------------------------------------------------------------------------------
#                                                   NOISE FIELD
# ----------------------------------------------------------------------------------------------------

def HashLattice(IX, IY, IZ, Seed=0):
    """Deterministic integer-lattice hash producing values in [0, 1)."""
    H = (IX.astype(np.int64) * np.int64(374761393)
         + IY.astype(np.int64) * np.int64(668265263)
         + IZ.astype(np.int64) * np.int64(2147483647)
         + np.int64(Seed) * np.int64(144665))
    H = (H ^ (H >> np.int64(13))) * np.int64(1274126177)
    H = H ^ (H >> np.int64(16))
    return (H & np.int64(0xFFFFFF)).astype(np.float64) / float(0xFFFFFF)


def ValueNoise(P, Seed=0):
    """Trilinear value noise over an (N, 3) point array, values in [0, 1)."""
    Floor = np.floor(P)
    Frac  = P - Floor
    Fade  = Frac * Frac * (3.0 - 2.0 * Frac)
    IX = Floor[:, 0].astype(np.int64)
    IY = Floor[:, 1].astype(np.int64)
    IZ = Floor[:, 2].astype(np.int64)

    def Corner(DX, DY, DZ):
        return HashLattice(IX + DX, IY + DY, IZ + DZ, Seed)

    X00 = Corner(0, 0, 0) + (Corner(1, 0, 0) - Corner(0, 0, 0)) * Fade[:, 0]
    X10 = Corner(0, 1, 0) + (Corner(1, 1, 0) - Corner(0, 1, 0)) * Fade[:, 0]
    X01 = Corner(0, 0, 1) + (Corner(1, 0, 1) - Corner(0, 0, 1)) * Fade[:, 0]
    X11 = Corner(0, 1, 1) + (Corner(1, 1, 1) - Corner(0, 1, 1)) * Fade[:, 0]

    Y0 = X00 + (X10 - X00) * Fade[:, 1]
    Y1 = X01 + (X11 - X01) * Fade[:, 1]
    return Y0 + (Y1 - Y0) * Fade[:, 2]


def FractalNoise(P, Octaves=4, Seed=0, Lacunarity=2.03, Gain=0.5):
    """Fractal value-noise field normalised to [0, 1)."""
    Total  = np.zeros(len(P))
    Weight = 1.0
    Normal = 0.0
    Scale  = 1.0
    for Index in range(Octaves):
        Total  += ValueNoise(P * Scale, Seed + Index * 977) * Weight
        Normal += Weight
        Weight *= Gain
        Scale  *= Lacunarity
    return Total / Normal


# ----------------------------------------------------------------------------------------------------
#                                                   FLAT MATERIAL ARCHIVE
# ----------------------------------------------------------------------------------------------------

class FlatMaterialArchive:
    """Flat physical materials: solid constants plus an optional vertex weathering field."""

    def __init__(self):
        self.Cache = {}

    def Retrieve(self, Name, Colour, Metallic=0.0, Roughness=0.6, IOR=1.45, Weathering=0.0):
        Key = (Name, tuple(Colour), Metallic, Roughness, IOR, Weathering)
        if Key in self.Cache:
            return self.Cache[Key]

        Material = bpy.data.materials.new(name=Name)
        Material.use_nodes = True
        NodeTree = Material.node_tree
        BSDF = NodeTree.nodes["Principled BSDF"]
        BSDF.inputs["Base Color"].default_value = (Colour[0], Colour[1], Colour[2], 1.0)
        BSDF.inputs["Metallic"].default_value   = Metallic
        BSDF.inputs["Roughness"].default_value  = Roughness
        BSDF.inputs["IOR"].default_value        = IOR

        # 📝 Weathering multiplies a per-vertex stain field into base colour and roughness so flat
        #    materials still break up over long plate runs without any sampled bitmap.
        if Weathering > 0.0:
            Attribute = NodeTree.nodes.new("ShaderNodeAttribute")
            Attribute.attribute_name = "Weather"
            Attribute.location = (-620, 120)

            MixColour = NodeTree.nodes.new("ShaderNodeMix")
            MixColour.data_type = 'RGBA'
            MixColour.blend_type = 'MULTIPLY'
            MixColour.location = (-380, 200)
            MixColour.inputs["Factor"].default_value = Weathering
            MixColour.inputs[6].default_value = (Colour[0], Colour[1], Colour[2], 1.0)
            NodeTree.links.new(Attribute.outputs["Fac"], MixColour.inputs[7])
            NodeTree.links.new(MixColour.outputs[2], BSDF.inputs["Base Color"])

            MixRough = NodeTree.nodes.new("ShaderNodeMix")
            MixRough.data_type = 'FLOAT'
            MixRough.location = (-380, -60)
            MixRough.inputs["Factor"].default_value = min(1.0, Weathering * 0.8)
            MixRough.inputs[2].default_value = Roughness
            NodeTree.links.new(Attribute.outputs["Fac"], MixRough.inputs[3])
            NodeTree.links.new(MixRough.outputs[0], BSDF.inputs["Roughness"])

        Material.diffuse_color = (Colour[0], Colour[1], Colour[2], 1.0)
        self.Cache[Key] = Material
        return Material


# ----------------------------------------------------------------------------------------------------
#                                                   POLYGON-SURFACE CONSTRUCTION
# ----------------------------------------------------------------------------------------------------

_ActiveCollection = [None]


def SetCollection(Collection):
    _ActiveCollection[0] = Collection


def GetCollection():
    return _ActiveCollection[0] or bpy.context.scene.collection


def LinkToCollection(Object, Collection=None):
    Target = Collection or GetCollection()
    for Existing in Object.users_collection:
        Existing.objects.unlink(Object)
    Target.objects.link(Object)
    return Object


def CreatePolygonSurface(Name, Vertices, Faces, Material=None, Collection=None, SmoothAngle=40.0):
    """Build a polygon complex from raw vertex and face arrays, then smooth by dihedral angle."""
    Vertices = np.asarray(Vertices, dtype=np.float64)
    Mesh = bpy.data.meshes.new(Name)
    Mesh.from_pydata([tuple(V) for V in Vertices], [], [tuple(F) for F in Faces])
    Mesh.validate(verbose=False)
    Mesh.update()

    Object = bpy.data.objects.new(Name, Mesh)
    LinkToCollection(Object, Collection)
    if Material is not None:
        Mesh.materials.append(Material)
    ApplySmoothByAngle(Object, SmoothAngle)
    return Object


def ApplySmoothByAngle(Object, AngleDegrees=40.0):
    bpy.context.view_layer.objects.active = Object
    for Polygon in Object.data.polygons:
        Polygon.use_smooth = True
    try:
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(AngleDegrees))
    except Exception:
        try:
            bpy.ops.object.shade_auto_smooth(angle=math.radians(AngleDegrees))
        except Exception:
            pass


def JoinPolygonSurfaces(Objects, Name):
    """Join a list of polygon surfaces into a single surface without leaving stale copies."""
    Objects = [Item for Item in Objects if Item is not None]
    if not Objects:
        return None
    bpy.ops.object.select_all(action='DESELECT')
    for Item in Objects:
        Item.select_set(True)
    bpy.context.view_layer.objects.active = Objects[0]
    bpy.ops.object.join()
    Result = bpy.context.view_layer.objects.active
    Result.name = Name
    Result.data.name = Name
    return Result


def WriteWeatherField(Object, Base=0.86, Contrast=1.7, Seed=0, Scale=0.7):
    """Author a per-vertex stain field used by flat materials for weathering variation."""
    Mesh = Object.data
    Count = len(Mesh.vertices)
    if Count == 0:
        return
    Coordinates = np.empty(Count * 3)
    Mesh.vertices.foreach_get("co", Coordinates)
    Coordinates = Coordinates.reshape(Count, 3)

    Field = FractalNoise(Coordinates * Scale, Octaves=4, Seed=Seed)
    Field = np.clip((Field - 0.5) * Contrast + 0.5, 0.0, 1.0)
    Value = Base * (0.45 + 0.85 * Field)

    Attribute = Mesh.color_attributes.get("Weather")
    if Attribute is None:
        Attribute = Mesh.color_attributes.new(name="Weather", type='FLOAT_COLOR', domain='POINT')
    Buffer = np.empty(Count * 4)
    Buffer[0::4] = Value
    Buffer[1::4] = Value
    Buffer[2::4] = Value
    Buffer[3::4] = 1.0
    Attribute.data.foreach_set("color", Buffer)


def AddBevel(Object, Width=0.02, Segments=2, Angle=35.0):
    Modifier = Object.modifiers.new("EdgeSoftening", 'BEVEL')
    Modifier.width = Width
    Modifier.segments = Segments
    Modifier.limit_method = 'ANGLE'
    Modifier.angle_limit = math.radians(Angle)
    Modifier.harden_normals = False
    return Modifier


def AddSolidify(Object, Thickness=0.02, Offset=-1.0):
    Modifier = Object.modifiers.new("PlateThickness", 'SOLIDIFY')
    Modifier.thickness = Thickness
    Modifier.offset = Offset
    return Modifier


def AddSubdivision(Object, Levels=1, RenderLevels=None):
    Modifier = Object.modifiers.new("SurfaceRefinement", 'SUBSURF')
    Modifier.levels = Levels
    Modifier.render_levels = RenderLevels if RenderLevels is not None else Levels
    return Modifier


# ----------------------------------------------------------------------------------------------------
#                                                   PRIMITIVE PARTS
# ----------------------------------------------------------------------------------------------------

def TubeGeometry(Points, Radius, Resolution=8, Taper=None, Cap=True, Ellipse=(1.0, 1.0)):
    """Sweep a circular profile along a polyline with parallel-transport frames; returns arrays."""
    Points = np.asarray(Points, dtype=np.float64)
    Count = len(Points)
    if Count < 2:
        return None, None

    Tangents = np.zeros_like(Points)
    Tangents[1:-1] = Points[2:] - Points[:-2]
    Tangents[0]    = Points[1] - Points[0]
    Tangents[-1]   = Points[-1] - Points[-2]
    Norms = np.linalg.norm(Tangents, axis=1, keepdims=True)
    Norms[Norms < 1e-9] = 1.0
    Tangents /= Norms

    Reference = np.array([0.0, 0.0, 1.0])
    if abs(float(np.dot(Tangents[0], Reference))) > 0.94:
        Reference = np.array([1.0, 0.0, 0.0])
    Normal = Reference - Tangents[0] * float(np.dot(Reference, Tangents[0]))
    Normal /= max(1e-9, np.linalg.norm(Normal))

    Rings = []
    for Index in range(Count):
        Tangent = Tangents[Index]
        Normal = Normal - Tangent * float(np.dot(Normal, Tangent))
        Length = np.linalg.norm(Normal)
        if Length < 1e-7:
            Normal = np.array([1.0, 0.0, 0.0]) - Tangent * Tangent[0]
            Length = max(1e-9, np.linalg.norm(Normal))
        Normal /= Length
        Binormal = np.cross(Tangent, Normal)

        LocalRadius = Radius
        if Taper is not None:
            LocalRadius = Radius * Taper(Index / float(Count - 1))

        Angles = np.linspace(0.0, 2.0 * math.pi, Resolution, endpoint=False)
        Rings.append(Points[Index]
                     + np.outer(np.cos(Angles) * LocalRadius * Ellipse[0], Normal)
                     + np.outer(np.sin(Angles) * LocalRadius * Ellipse[1], Binormal))

    Vertices = np.vstack(Rings)
    Faces = []
    for Index in range(Count - 1):
        Base = Index * Resolution
        Next = (Index + 1) * Resolution
        for Segment in range(Resolution):
            Faces.append((Base + Segment, Base + (Segment + 1) % Resolution,
                          Next + (Segment + 1) % Resolution, Next + Segment))
    if Cap:
        Faces.append(tuple(range(Resolution))[::-1])
        Faces.append(tuple(range((Count - 1) * Resolution, Count * Resolution)))
    return Vertices, Faces


def CreateSweptTube(Name, Points, Radius, Material, Collection=None, Resolution=8, Taper=None,
                    Ellipse=(1.0, 1.0)):
    Vertices, Faces = TubeGeometry(Points, Radius, Resolution, Taper, True, Ellipse)
    if Vertices is None:
        return None
    return CreatePolygonSurface(Name, Vertices, Faces, Material, Collection, 50.0)


class PolygonAccumulator:
    """Batch many small parts into one polygon surface: fewer objects, one modifier stack."""

    def __init__(self):
        self.Vertices = []
        self.Faces = []
        self.Count = 0

    def AddTube(self, Points, Radius, Resolution=6, Taper=None, Cap=True, Ellipse=(1.0, 1.0)):
        Vertices, Faces = TubeGeometry(Points, Radius, Resolution, Taper, Cap, Ellipse)
        if Vertices is None:
            return
        self.Vertices.append(Vertices)
        self.Faces.extend([tuple(Index + self.Count for Index in Face) for Face in Faces])
        self.Count += len(Vertices)

    def AddPolygon(self, Vertices, Faces):
        Vertices = np.asarray(Vertices, dtype=np.float64)
        self.Vertices.append(Vertices)
        self.Faces.extend([tuple(Index + self.Count for Index in Face) for Face in Faces])
        self.Count += len(Vertices)

    def AddBox(self, Centre, Size, Rotation=None):
        Size = np.asarray(Size, dtype=np.float64) * 0.5
        Local = np.array([
            [-Size[0], -Size[1], -Size[2]], [ Size[0], -Size[1], -Size[2]],
            [ Size[0],  Size[1], -Size[2]], [-Size[0],  Size[1], -Size[2]],
            [-Size[0], -Size[1],  Size[2]], [ Size[0], -Size[1],  Size[2]],
            [ Size[0],  Size[1],  Size[2]], [-Size[0],  Size[1],  Size[2]],
        ])
        if Rotation is not None:
            Local = Local @ np.asarray(Rotation).T
        Faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
                 (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        self.AddPolygon(Local + np.asarray(Centre, dtype=np.float64), Faces)

    def Emit(self, Name, Material, SmoothAngle=45.0, BevelWidth=0.0):
        if not self.Vertices:
            return None
        Vertices = np.vstack(self.Vertices)
        Object = CreatePolygonSurface(Name, Vertices, self.Faces, Material, None, SmoothAngle)
        if BevelWidth > 0.0:
            AddBevel(Object, BevelWidth, 1, 40.0)
        return Object


def CreateBox(Name, Centre, Size, Material, Collection=None, Rotation=None, BevelWidth=0.0):
    Size = np.asarray(Size, dtype=np.float64) * 0.5
    Local = np.array([
        [-Size[0], -Size[1], -Size[2]],
        [ Size[0], -Size[1], -Size[2]],
        [ Size[0],  Size[1], -Size[2]],
        [-Size[0],  Size[1], -Size[2]],
        [-Size[0], -Size[1],  Size[2]],
        [ Size[0], -Size[1],  Size[2]],
        [ Size[0],  Size[1],  Size[2]],
        [-Size[0],  Size[1],  Size[2]],
    ])
    if Rotation is not None:
        Local = Local @ np.asarray(Rotation).T
    Faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
             (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    Object = CreatePolygonSurface(Name, Local, Faces, Material, Collection, 30.0)
    Object.location = tuple(Centre)
    if BevelWidth > 0.0:
        AddBevel(Object, BevelWidth, 2, 30.0)
    return Object


def CreateLathe(Name, Profile, Material, Collection=None, Segments=32, Centre=(0, 0, 0), TaperZ=1.0):
    """Revolve a (radius, height) profile around the vertical axis."""
    Profile = np.asarray(Profile, dtype=np.float64)
    Angles = np.linspace(0.0, 2.0 * math.pi, Segments, endpoint=False)
    Vertices = []
    for Radius, Height in Profile:
        for Angle in Angles:
            Vertices.append([Centre[0] + Radius * math.cos(Angle) * TaperZ,
                             Centre[1] + Radius * math.sin(Angle),
                             Centre[2] + Height])
    Vertices = np.asarray(Vertices)
    Faces = []
    Rows = len(Profile)
    for Row in range(Rows - 1):
        Base = Row * Segments
        Next = (Row + 1) * Segments
        for Segment in range(Segments):
            Faces.append((Base + Segment, Base + (Segment + 1) % Segments,
                          Next + (Segment + 1) % Segments, Next + Segment))
    Faces.append(tuple(range(Segments))[::-1])
    Faces.append(tuple(range((Rows - 1) * Segments, Rows * Segments)))
    Local = Vertices - np.asarray(Centre, dtype=np.float64)
    Object = CreatePolygonSurface(Name, Local, Faces, Material, Collection, 42.0)
    Object.location = tuple(Centre)
    return Object


def ParentKeepTransform(Objects, Parent):
    """Parent objects to an empty while preserving their current world placement."""
    bpy.context.view_layer.update()
    for Object in Objects:
        if Object is None:
            continue
        World = Object.matrix_world.copy()
        Object.parent = Parent
        Object.matrix_parent_inverse = Parent.matrix_world.inverted()
        Object.matrix_world = World
    return Parent


def TransformMeshObjects(Objects, Transform):
    """Bake a world-space transform into mesh data so no parenting is needed."""
    for Object in Objects:
        if Object is None or Object.type != 'MESH':
            continue
        Object.data.transform(Transform)
        Object.data.update()
    return Objects


def BoundingExtent(Object):
    Coordinates = np.empty(len(Object.data.vertices) * 3)
    Object.data.vertices.foreach_get("co", Coordinates)
    Coordinates = Coordinates.reshape(-1, 3)
    return Coordinates.min(axis=0), Coordinates.max(axis=0), len(Coordinates)


def TriangleCount(Scene=None):
    Scene = Scene or bpy.context.scene
    Total = 0
    for Object in Scene.objects:
        if Object.type != 'MESH':
            continue
        Mesh = Object.data
        Mesh.calc_loop_triangles()
        Total += len(Mesh.loop_triangles) * max(1, len(Object.instance_collection.all_objects) if Object.instance_collection else 1)
    return Total
