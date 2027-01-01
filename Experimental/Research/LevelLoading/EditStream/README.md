# Edits of an arriving level

`EditStreamCheck.cpp` runs the real renderer with a level of `Projects/AutoSpace`. `RunEditStream.py` builds and starts it.

| Mode | Checks |
| :--- | :--- |
| `edit` | Objects are added and removed while the level streams and after it. No tick exceeds the limit, no object on screen disappears, and the final picture equals a level that was loaded at once: same object, cluster and triangle in every pixel. |
| `refused` | One queue submission after the other is refused during an edit. The final picture is the same. |
| `memory` | One allocation after the other is refused during an edit, then all of them for four ticks. The level stays on screen. |
| `shortage` | Edits of a finished level for 40 ticks without any allocation, with 20 and 30 MB free, and with free memory. No image loses an object that the edit keeps. |
| `picture` | The same edit with Surfel GI, saved as images. |
| `inputs` | Changes sixteen light inputs one by one; the next tick has to notice each. |
| `lights` | Ticks until a changed sky, sun or area light shows 80 % of its effect. |
| `lighting` | The first Surfel GI images of a level, the step when the delayed warmup runs, and readbacks for a live view and for a still. |

A second level can be chosen with `--level`. `--validate` adds the Khronos validation layer and a transfer queue family.
