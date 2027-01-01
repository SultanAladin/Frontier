# Lobby switch off the main thread

`LobbySwitchCheck.cpp` switches the AutoSpace lobbies as the keys 1 to 8 do. It needs no GPU.

| Check | Rule |
| :--- | :--- |
| Main thread | Starting, asking for and swapping a lobby blocks for less than 5 ms; `SelectStudioLobby` is timed for comparison |
| Active lobby | Keeps its objects and its simulation ticks while the loader thread works |
| Scene | Objects, triangles, clusters, materials, lights, cameras and positions equal the ones of `SelectStudioLobby` |
| Keys in a row | Only the last lobby arrives |
| End | A dropped load, and an exit while a load runs |

`AutoSpaceLaunch.cpp` still waits for the images on the queue in the tick of the swap, as the editor does, because they read the lobby that is released.
The test links the AutoSpace project library: `cmake --build build --target AutoSpaceProject`, then g++ with this file.
