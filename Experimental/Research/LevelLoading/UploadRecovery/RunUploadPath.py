#!/usr/bin/env python3
"""Checks the shared upload path: image copies, refused memory and submissions, and the upload limit per tick.

Only the upload files and the stream schedule are compiled, not the renderer. Needs a Vulkan driver (a CPU driver is enough), the
Khronos validation layer, and g++ or clang++ with C++20 (CXX selects one). On a device with one queue family, SplitQueueLayer adds a
transfer family below the validation layer, so the ownership transfers are checked there too.
Usage: python3 Experimental/Research/LevelLoading/UploadRecovery/RunUploadPath.py
"""

import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.dont_write_bytecode = True
import RunUploadRecovery as Recovery

Layer = 'VK_LAYER_KHRONOS_validation'
SplitLayer = 'VK_LAYER_FRONTIER_split_queue'
Renderer = 'Engine/GeometricRaster/GlobalIllumination/VulkanWorldRenderSequence.cpp'
SurfelPass = 'Engine/GeometricRaster/SurfelGi/SurfelGiRasterization.cpp'

Modes = [
    ('image', 'An image arrives in the general layout, and the later of two uploads wins'),
    ('large', 'An image larger than a staging block arrives'),
    ('held', 'An image without staging memory is kept, and no reader runs before it'),
    ('refused', 'A refused submission loses no image'),
    ('retired', 'No copy reaches a released buffer or image'),
    ('blocks', 'Discarded copies give their staging memory back'),
    ('ownership', 'A refused main queue half is submitted again without a second copy or an idle queue'),
]

Sources = [
    'Engine/GeometricRaster/VulkanInterchange.cpp',
    'Engine/GeometricRaster/Compute/DeviceUploadSequence.cpp',
    'Engine/Configuration/HostHardwareProfile.cpp',
]

StreamProgram = r'''
#include "Engine/SpatialAcceleration/GeometryStreamSchedule.h"
#include <algorithm>
#include <cstdio>
#include <vector>
using namespace Frontier;
int main()
{
    std::vector<SpatialAcceleration::GeometrySection> Sections {};
    for (uint32_t Object = 0u; Object < 40u; ++Object)
    {
        for (uint32_t Level = 0u; Level < 3u; ++Level)
        {
            Sections.push_back({ Object, Level, 0ull, 0.3 + 1.1 * Level, 0.1 / (1.0 + Level) });
        }
    }
    // One section is far larger than the limit of a tick
    Sections[4].SectionSize = 96.0;
    Configuration::HardwareAdaptiveLimits Limits {};
    Limits.ReadQueueDepth = 1024u;
    SpatialAcceleration::GeometryStreamSchedule Schedule {};
    Schedule.Initialize(Sections, Limits);
    for (const uint32_t Index : Schedule.SelectReads())
    {
        Schedule.NotifyReadFinished(Index);
    }
    double Largest = 0.0;
    bool   Within  = true;
    int    Ticks   = 0;
    for (; Ticks < 2000 && !Schedule.QueryDetailComplete(); ++Ticks)
    {
        const double Limit = Schedule.QueryLevelUsable() ? Limits.UploadLimitPerTick : Limits.LoadingUploadLimitPerTick;
        Schedule.ConfigureUploadLimit(Limit);
        const std::vector<SpatialAcceleration::UploadGrant> Grants = Schedule.SelectUploads();
        double Size = 0.0;
        for (const SpatialAcceleration::UploadGrant& Grant : Grants)
        {
            Size += Grant.GrantSize;
        }
        Within  = Within && Size <= Limit + 1.0e-6;
        Largest = std::max(Largest, Size);
        // Every fifth tick is refused as a whole
        if (Ticks % 5 == 4)
        {
            Schedule.ReturnUploads(Grants);
        }
    }
    std::printf("%d ticks, largest %.2f MB, complete %s\n", Ticks, Largest, Schedule.QueryDetailComplete() ? "yes" : "no");
    return (Within && Schedule.QueryDetailComplete()) ? 0 : 1;
}
'''


def BuildSplitLayer(Work):
    """Returns the environment that adds a transfer family, or None when the layer cannot be built."""
    Source = Recovery.Here / 'SplitQueueLayer'
    Command = [Recovery.Compiler, '-std=c++20', '-O1', '-shared', '-fPIC', str(Source / 'SplitQueueLayer.cpp'), '-o', str(Work / 'libSplitQueueLayer.so')]
    if sys.platform == 'win32' or subprocess.run(Command).returncode != 0:
        return None
    shutil.copy(Source / 'VkLayer_frontier_split_queue.json', Work)
    # The first name is closest to the program, so the validation layer sees both families
    return {'VK_ADD_LAYER_PATH': str(Work), 'VK_INSTANCE_LAYERS': Layer + ':' + SplitLayer}


def CheckSources():
    Text = (Recovery.Root / Renderer).read_text(encoding='utf-8')
    Staging = Recovery.Cut(Recovery.Root, SurfelPass, 'void SurfelGiRasterization::StageCopyToDevice(', 'void SurfelGiRasterization::ClearPersistentSurfelStateIfNeeded(')
    return [
        ('7', 'No result of WriteDeviceBuffer is discarded', '(void)WriteDeviceBuffer(' not in Text),
        ('6', 'The surfel warmup does not lift the upload limit', 'AdvanceGeometryStream(Camera, Scene, CopyToReadbackStaging && Config.CompleteLevelReadback);' in Text),
        ('5', 'Surfel GI records no copies of its own', 'vkCmdCopyBuffer' not in Staging),
    ]


def Main():
    Lines = [('PASS' if Passed else 'FAIL', Item, Text) for Item, Text, Passed in CheckSources()]
    with tempfile.TemporaryDirectory() as Folder:
        Work = Path(Folder)
        Stream = Recovery.BuildCut(Recovery.Root, Work, 'after', 'StreamLimit', StreamProgram)
        Code, Text = Recovery.Execute([Stream])
        print('== upload limit\n' + Text)
        Lines.append(('PASS' if Code == 0 else 'FAIL', '6', 'Every tick stays within the limit, and a 96 MB section still arrives'))
        Packages = [Recovery.FindPackage('volk', Work), Recovery.FindPackage('vulkan-headers', Work)]
        Program = Work / 'UploadPath.exe'
        Recovery.Build([Recovery.Here / 'UploadPathCheck.cpp'] + [Recovery.Root / Name for Name in Sources], Program, [Recovery.Root, Packages[0], Packages[1] / 'include'])
        # The device as it is, the device with an added transfer family, and the main queue alone
        Split = BuildSplitLayer(Work)
        Setups = [('own queues', {'FRONTIER_TRANSFER_QUEUE': '1', 'VK_INSTANCE_LAYERS': Layer}), ('main queue', {'FRONTIER_TRANSFER_QUEUE': '0', 'VK_INSTANCE_LAYERS': Layer})]
        if Split:
            Setups.insert(1, ('added queue', {'FRONTIER_TRANSFER_QUEUE': '1', **Split}))
        for Setup, Environment in Setups:
            for Mode, Title in Modes:
                if Mode == 'ownership' and Setup == 'main queue':
                    continue
                Code, Text = Recovery.Execute([Program, Mode, Recovery.Root], Environment)
                print('== {0}, {1}\n{2}'.format(Title, Setup, Text))
                Verdict = 'PASS'
                if Setup != 'main queue' and 'separate transfer queue: yes' not in Text:
                    Verdict = 'NOT PROVEN'
                elif Code == 2:
                    Verdict = 'NOT RUN'
                elif Code != 0 or 'Validation Error' in Text or 'Validation Warning' in Text:
                    Verdict = 'FAIL'
                Lines.append((Verdict, '5', '{0} ({1})'.format(Title, Setup)))
    print('\nRESULT')
    for Verdict, Item, Text in Lines:
        print('{0:<11} item {1}  {2}'.format(Verdict, Item, Text))
    # NOT PROVEN means that the texels are correct, but this device has no separate transfer queue
    return 0 if all(Line[0] in ('PASS', 'NOT PROVEN') for Line in Lines) else 1


if __name__ == '__main__':
    sys.exit(Main())
