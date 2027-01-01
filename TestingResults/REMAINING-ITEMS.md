# Remaining items — status after Patch 6

Base: branch `arena/3b48aa68-frontier` @ `d495ec1`.
From the 10-item list: **items 1, 2, 3, 4, 5, 6, 7, 9, 11, 12 are done. Open: 8 (optional) and 10.**
Numbers and limits of the tests: `patch6-results.txt`.

## Open

### 8. Textures coarse first — optional, not started
New feature, not a bug: there is no texture loading for materials, and no AutoSpace material references a texture (`Projects/AutoSpace/Content/Materials`).

### 10. Usable level no later than a blocking load — not started
On SATA and NVMe a streamed level is still usable later than a blocking load, because the loader reads whole files.
`Engine/Serialization/Container/LevelReadSequence.cpp`; `GeometryStreamValidation.cpp`.
**To close:** a coarse file per level that is read first, a loader that hands over the coarse level before the full one, and a renderer that keeps each coarse object until its full version has arrived.

## Done

- **Surfel GI first tick** (Patch 6) — the surfel field is copied in parts within the upload limit of the tick, cell headers last; `SurfelUploadLimitPerTick` comes from the detected link. An edit keeps the earlier light until the new field is complete.
- **Edits without memory** (Patch 6) — kept objects never move inside the level buffers, so most edits allocate nothing. Without memory only the added objects wait; the level is neither hidden nor loaded again.
- **1.** AutoSpace keys 1–8 build the lobby on a thread (`BackgroundBuildSequence`) and swap it in; no wait for the GPU queue (Patch 6).
- **3.** Every input the surfel light reads is part of its signature: sky, sky fill, GI settings, all packed material fields, IES contents, rig groups, emitter extents (Patch 6).
- **9.** Objects enter the instance table, and material records the material table, with the first geometry section that needs them (Patch 6). The loader still hands over the level as one bundle, and the small Surfel GI material table is copied in one piece.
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
