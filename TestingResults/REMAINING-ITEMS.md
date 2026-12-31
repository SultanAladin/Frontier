# Remaining items — 8 not finished

Status as of 2026-12-31, branch `arena/3b48aa68-frontier` @ `0b392a6`.
From the list of 10: **items 4 and 12 are done. Item 7 is nearly done. Item 8 may not be needed.**

## 1. AutoSpace level switch off the main thread — code read

Keys 1–8 wait for the GPU queue to go idle, then build the whole lobby on the main thread.

`Projects/AutoSpace/Source/AutoSpaceLaunch.cpp:990–1022` (TrySwitchLobby → WaitQueueIdleSafe → SelectStudioLobby)

**To close:** Build the lobby on a loader thread (the editor already does this with `ProjectSceneLoadSequence`) and swap it in when ready.

## 3. Every light change as fast as a flagged one — measured

An unflagged change takes 813 ticks to show 80 %, against 4 ticks when flagged. A sky colour change is one such case: `SkyRadiance` is in neither the sun nor the light signature.

`Engine/GeometricRaster/SurfelGi/SurfelGiRasterization.cpp` (SunSig ≈1731, LumSig ≈1764; SkyRadiance only reaches the uniforms ≈1364)

**To close:** Add the sky to the signature, and check that no other light input is missing from it.

## 5. Surfel GI copies on the transfer queue — code read

Surfel GI records its own copies into the frame command buffer. General uploads already use the transfer queue.

`SurfelGiRasterization.cpp` ≈1097 and ≈1116 (StageCopyToDevice → vkCmdCopyBuffer)

**To close:** Send these copies through `DeviceUploadSequence`.

## 6. Every upload within the limits — code read

While surfel GI waits to warm up, all remaining geometry is copied in one tick (limit set to 1.0e9 MB).

`Engine/GeometricRaster/GlobalIllumination/VulkanWorldRenderSequence.cpp:3421` and `8795–8796`

**To close:** Keep the normal limit and delay the warm-up until the stream has finished.

## 7. No failed upload ignored (a small hole is left) — code read

The staging fallback is applied and passes. A target buffer that fails to allocate is still ignored, and surfel GI drops a copy (log line only) if its overflow buffer fails.

`VulkanWorldRenderSequence.cpp:3000`, `3023`, `7607–7609` ((void)WriteDeviceBuffer); `SurfelGiRasterization.cpp` ≈1106

**To close:** Check those results and keep the object hidden or retry.

## 8. Textures coarse first — code read

There is nothing to stream yet: no texture loading for materials was found, and no AutoSpace material references a texture.

`Projects/AutoSpace/Content/Materials` (0 files mention a texture)

**To close:** Your call. This is a new feature, not a bug. Drop it if AutoSpace stays untextured.

## 9. Materials and objects with their geometry — code read

Only geometry and ray data are streamed in pieces. Materials and objects arrive with the whole level.

`Engine/Lifecycle/ProjectSceneLoadSequence.cpp`; stream sections in `VulkanWorldRenderSequence.cpp`

**To close:** Attach material records to the stream section of the object that uses them.

## 10. Usable level no later than a blocking load — simulated by repo test

Streaming is usable later than a blocking load on SATA and NVMe. The loader reads whole files, so it cannot read coarse data first.

`Engine/Serialization/Container/LevelReadSequence.cpp`; `GeometryStreamValidation.cpp`

**To close:** Store coarse data separately and read it first.

## Done

- **4. Flicker no worse in the swap test** — swap test run on the engine shader code. Split 0.607 %, merge 0.509 %. Before the fix: 20.98 % and 9.22 %. (This machine's full-engine run: worst change 0.525 % vs 17.121 % baseline; identical runs bit-exact.)
- **12. FrontierFullBuild on Linux and Windows** — GitHub Actions run `52958855514` on `7960ac0a`: Linux and Windows both succeeded. Runs `52960873048` (`dfef3b2`, Patch 3) and `52971096425` (`0b392a6`, report) also succeeded on both since.
