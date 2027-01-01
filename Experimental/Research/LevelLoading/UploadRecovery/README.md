# Upload recovery and the shared upload path

Checks for `DeviceUploadSequence` and for the level stream that uses it.

| Script | Checks |
| :--- | :--- |
| `RunUploadRecovery.py` | Refused submissions, the separate transfer queue, refused stream sections |
| `RunHeldUpload.py` | Buffer copies that find no staging memory |
| `RunUploadPath.py` | Image copies, the upload limit per tick, and source rules for items 5, 6 and 7 |

## Items 7, 6 and 5

Base commit: `3232f607fc821cd3321a3d3dbf48a775cd9b1672`. It already contains `held-uploads.diff` as commit `dfef3b2`.

- **Item 7**: a level whose buffers cannot be allocated or written stays hidden. `RefuseLevelGeometry` drops its signatures, so the next synchronization allocates and copies it again.
- **Item 6**: the surfel warmup waits until the stream has ended. The renderer asks for further ticks until then, so a still camera cannot stop it.
- **Item 5**: Surfel GI sends its buffer and image copies through `DeviceUploadSequence`. Without a separate transfer family the same code records them on the main queue.

## Corrections after the first real build

The patch was written without a compiler or a driver. Building and running it showed these faults, which are fixed:

- **Staging blocks were lost.** `DiscardBufferCopies` and `DiscardImageCopies` left a block marked as used when no copy was left in it. After a few discards every upload stayed on the host.
- **An oversized block was kept for ever** when it was one of the first two.
- **A refused main queue half copied everything twice** and waited for the transfer queue to go idle. Now only that half is submitted again, and later copies wait for it.
- **Retired buffers could be released too early.** The pre-submit uploads take the next timeline value, so "current value plus one" did not cover the command buffer being recorded. Retired memory now takes its value once that command buffer has been submitted. This holds for the renderer and for Surfel GI.
- **A held-back image lost its instance table and ray table.** Both were marked as copied although their commands never ran, and the picture stayed wrong.
- **The surfel warmup drained the queue in every tick of the stream** to copy the ray table; it now does so only in the tick that warms up.

## Related bugs, fixed

- Adding or removing an object places the level anew. Objects in VRAM move on the device, and only missing bytes come from the host, within the limit per tick. The same holds for a finished level. See `../EditStream`.
- A readback finishes the level only for a still. The cockpit camera feed and the editor viewport without a shared image set `CompleteLevelReadback` to false.
- `UploadToDeviceBuffer` is `[[nodiscard]]`, and all callers handle the result.
- Both phases of the cluster raster pass use the same subpass dependencies, as their shared pipeline requires.

## Verified

- Linux: GCC 12, the whole engine. Windows: the changed renderer, surfel, upload and encoder files compile with MinGW-w64 GCC 12. MSVC was not available.
- Ownership transfers: on a CPU driver with a transfer family added by `SplitQueueLayer`, which reports every release without its acquire. Leaving out the acquire on purpose is reported.
- Callers of `SurfelGiRasterization`: only `VulkanWorldRenderSequence` in the whole repository.

## Not verified

- A graphics card with a real copy engine, and frame times on one.
- MSVC.
