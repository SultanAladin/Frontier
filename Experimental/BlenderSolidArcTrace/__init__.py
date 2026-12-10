"""SolidArc trace capture extension for Blender 5.3 and newer."""

bl_info = {
    "name": "SolidArc Blender Trace",
    "author": "SolidArc",
    "version": (0, 1, 2),
    "blender": (5, 3, 0),
    "location": "3D View > Sidebar > SolidArc",
    "description": "Capture evaluated modeling changes and sidecar snapshots for SolidArc.",
    "category": "Import-Export",
}

from .runtime import register, unregister

__all__ = ("register", "unregister")
