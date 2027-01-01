# Remaining items: status after the streaming patch

Base commit `3d002cc`. Measured on SwiftShader, a Vulkan driver on the CPU.

## Finished with this patch

- **Surfel data is split.** A Surfel GI level uploads 7.3 MB in its first tick, 27.1 MB before. No tick exceeds the limit. `EditStream` mode `lighting`.
- **An edit never hides or reloads the level.** Objects keep their place in the level buffers, and a new object without memory waits hidden. `EditStream` modes `memory` and `shortage`.
- **1. AutoSpace level switch off the main thread.** `BackgroundBuildSequence` builds the lobby, `AutoSpaceLaunch.cpp` swaps it in. `LobbySwitch`.
- **3. Every light change as fast as a flagged one.** The sky and the other missing inputs are in the signature. `EditStream` mode `lights`.

## Left

- **8. Textures coarse first.** New feature; nothing streams textures, and no AutoSpace material references one.
- **9. Materials and objects with their geometry.** The loader still hands over the whole scene at once. Needs a loader that publishes finished objects one by one.
- **10. Usable level no later than a blocking load.** Needs a file with the coarse data of each level and a loader that builds a scene from it first.

## Needs your hardware

- A graphics card: frame times, a real transfer queue, hardware ray tracing, real memory pressure.
- MSVC and the complete engine build.
