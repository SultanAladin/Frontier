# Edits of an arriving level

`EditStreamCheck.cpp` runs the real renderer with a level of `Projects/AutoSpace`. `RunEditStream.py` builds and starts it.

| Mode | Checks |
| :--- | :--- |
| `edit` | Objects are added and removed while the level streams and after it. No tick exceeds the limit by more than the cluster headers, no object on screen disappears, and the final picture equals a level that was loaded at once: same object, cluster and triangle in every pixel. |
| `refused` | One queue submission after the other is refused during an edit. The final picture is the same. |
| `memory` | One allocation after the other is refused during an edit, then all of them for 40 ticks, then a card with 0.5 MB and 4 MB free. The level stays on screen the whole time, and added objects appear once they fit. |
| `surfel` | Every tick of a level with Surfel GI against its upload limit: the load, an edit, and an edit without memory. No image may be missing. |
| `light` | Every light input is changed on its own and has to be noticed in the same tick. |
| `sky` | A sky change without a raised light generation gives the same images as one with it, tick by tick. |
| `switch` | The longest time the main loop stands still while another level is loaded on a thread and shown. |
| `materials` | Objects and material records enter their tables in the tick in which their geometry arrives, not earlier. |
| `lighting` | The first Surfel GI images of a level, the step when the delayed warmup runs, and readbacks for a live view and for a still. |

A second level can be chosen with `--level`. `--validate` adds the Khronos validation layer and a transfer queue family.
