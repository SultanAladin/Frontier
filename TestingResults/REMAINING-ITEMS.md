# Remaining items — status after Patch 5

Updated 2026-12-31, branch `arena/3b48aa68-frontier` @ `be7adf2`.
From the 10-item list: **items 2, 4, 5, 6, 7, 11, 12 are done. 5 items remain open (1, 3, 8, 9, 10) — item 8 may be dropped.**

## Open

### 1. AutoSpace level switch off the main thread — code read
Keys 1–8 wait for the GPU queue to go idle, then build the whole lobby on the main thread.
`Projects/AutoSpace/Source/AutoSpaceLaunch.cpp:990–1022` (TrySwitchLobby → WaitQueueIdleSafe → SelectStudioLobby).
**To close:** build the lobby on a loader thread (the editor already does this with `ProjectSceneLoadSequence`) and swap it in when ready.

### 3. Every light change as fast as a flagged one — measured
An unflagged change takes 813 ticks to show 80 %, against 4 ticks when flagged. `SkyRadiance` is in neither the sun nor the light signature.
`Engine/GeometricRaster/SurfelGi/SurfelGiRasterization.cpp` (SunSig ≈1731, LumSig ≈1764; SkyRadiance only reaches the uniforms ≈1364).
**To close:** add the sky to the signature and check that no other light input is missing from it.

### 8. Textures coarse first — code read (may be dropped)
Nothing to stream yet: no texture loading for materials, and no AutoSpace material references a texture (`Projects/AutoSpace/Content/Materials`).
**Your call:** new feature, not a bug — drop it if AutoSpace stays untextured.

### 9. Materials and objects with their geometry — code read
Only geometry and ray data stream in pieces; materials and objects arrive with the whole level.
`Engine/Lifecycle/ProjectSceneLoadSequence.cpp`; stream sections in `VulkanWorldRenderSequence.cpp`.
**To close:** attach material records to the stream section of the object that uses them.

### 10. Usable level no later than a blocking load — simulated by repo test
Streaming is usable later than a blocking load on SATA and NVMe; the loader reads whole files so it cannot read coarse data first.
`Engine/Serialization/Container/LevelReadSequence.cpp`; `GeometryStreamValidation.cpp`.
**To close:** store coarse data separately and read it first.

## Done

- **2.** Failed background load is reported, not repeated (Patch 2; harness PASS).
- **4.** Flicker no worse in the swap test — split 0.607 %, merge 0.509 % (before 20.98 % / 9.22 %); full-engine run: worst change 0.525 % vs 17.121 % baseline; identical runs bit-exact.
- **5.** Surfel GI on the transfer queue (Patch 5) — surfel GI records no self-copies; general uploads use the transfer queue; harness PASS items 5/6/7. Queue-family proof still needs a real GPU.
- **6.** Every upload within the limits (Patch 5) — warm-up no longer lifts the limit; ticks bounded (21.5 MB max during switch, was 133.8 MB); 96 MB section still arrives; live `EditStream` modes all PASS.
- **7.** No failed upload ignored (Patch 3 + Patch 5) — staging fallback + `[[nodiscard]]` `WriteDeviceBuffer` with every caller handling the result; refused submissions/allocations leave the final image 0.000 % wrong (live `EditStream` `refused`/`memory` modes).
- **11.** `HardwareRayTracingEnabled` switches hardware rays off (Patch 2; harness PASS).
- **12.** FrontierFullBuild green on Linux and Windows — runs `52958855514`, `52960873048`, `52971096425`, `53032515668`, `53081233715`, `53084263530` (latest on `be7adf2`, Patch 5).

## Environment-limited (needs your hardware, not code)

- Separate transfer-queue-family proofs (`RunUploadPath` "own queues" / "added queue" rows) — need a real GPU with a second family + Khronos validation layer.
- `RunHeldUpload.py` (Patch 3 harness) — needs the Khronos validation layer (SwiftShader here ships without it).
- Hardware RT, real frame rates, warm-up cost, final image quality on your GTX/RTX card; real HDD/SATA/NVMe disks (tier numbers are simulated).
