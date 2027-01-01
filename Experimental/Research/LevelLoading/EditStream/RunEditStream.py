#!/usr/bin/env python3
"""Runs the real renderer on an AutoSpace level: edits while it streams, refused submissions, refused memory, Surfel GI uploads, light changes and level switches.

Needs a configured engine build with compiled shaders (cmake -S . -B build, then build the target FrontierShaders), g++ with C++20,
libzstd and a Vulkan driver. A CPU driver is enough, but Mesa 22.3 crashes; Mesa 25.0 works.
Usage: RunEditStream.py [--build build] [--work <directory>] [--level 1] [--validate] [--only edit|refused|memory|surfel|light|sky|switch|materials|lighting]
FRONTIER_TEST_WIDTH and FRONTIER_TEST_HEIGHT set the image size; 96 and 54 keep the lighting modes short on a CPU driver.
--validate loads the Khronos validation layer and adds a transfer queue family with SplitQueueLayer.
"""

import argparse
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.dont_write_bytecode = True
Here = Path(__file__).resolve().parent
Root = Here.parents[3]
Bench = Here.parent / 'LevelStreamBench'
Split = Here.parent / 'UploadRecovery' / 'SplitQueueLayer'
# Reported for shaders that use a feature this CPU driver does not enable; they have nothing to do with uploads
KnownReports = ('VUID-VkShaderModuleCreateInfo-pCode-01091', 'UNASSIGNED-CoreValidation-Shader-InconsistentSpirv')


def Compile(Work, Build):
    Packages = Root / 'ExternalPackages'
    Folders = [Root, Root / 'Projects/AutoSpace', Build / 'Generated', Packages / 'volk', Packages / 'tinybvh', Packages / 'vulkan-headers/include', Packages / 'tomlpp/include', Packages / 'imgui']
    Options = ['-std=c++20', '-O2', '-mavx2', '-mfma', '-pthread', '-w', '-ffunction-sections', '-fdata-sections', '-DVK_NO_PROTOTYPES', '-DDROPPED_FRAMES', '-DHELD_EDITS',
               '-DFRONTIER_REPO_ROOT_DIR="{0}"'.format(Root)] + ['-I' + str(Folder) for Folder in Folders]
    Launcher = ['ccache'] if subprocess.run(['which', 'ccache'], capture_output=True).returncode == 0 else []
    Sources = [Root / Name for Name in (Bench / 'SourceFiles.txt').read_text().split() if (Root / Name).exists()] + [Here / 'EditStreamCheck.cpp']
    Outputs = [Work / (str(Source.relative_to(Root)).replace('/', '_') + '.o') for Source in Sources]
    with ThreadPoolExecutor(os.cpu_count()) as Threads:
        list(Threads.map(lambda Pair: subprocess.run(Launcher + ['g++'] + Options + ['-c', str(Pair[0]), '-o', str(Pair[1])], check=True), zip(Sources, Outputs)))
    Program = Work / 'EditStreamCheck'
    subprocess.run(['g++'] + [str(Output) for Output in Outputs] + ['-o', str(Program), '-Wl,--gc-sections', '-pthread', '-lzstd', '-ldl'], check=True)
    Slangc = next(Packages.rglob('slangc'))
    subprocess.run([str(Slangc), str(Bench / 'VisibleClusterReadback.slang'), '-target', 'spirv', '-profile', 'spirv_1_3', '-emit-spirv-directly', '-fvk-use-entrypoint-name', '-entry', 'ReadbackEntry',
                    '-stage', 'compute', '-o', str(Work / 'VisibleClusterReadback.comp.spv')], check=True, stderr=subprocess.DEVNULL)
    return Program


def Main():
    Parser = argparse.ArgumentParser()
    Parser.add_argument('--build', default=str(Root / 'build'))
    Parser.add_argument('--work', default='/tmp/EditStream')
    Parser.add_argument('--level', default='1')
    Parser.add_argument('--only', default='')
    Parser.add_argument('--validate', action='store_true')
    Arguments = Parser.parse_args()
    Work, Build = Path(Arguments.work), Path(Arguments.build)
    Work.mkdir(parents=True, exist_ok=True)
    Program = Compile(Work, Build)
    Environment = dict(os.environ)
    if Arguments.validate:
        subprocess.run(['g++', '-std=c++20', '-O1', '-shared', '-fPIC', str(Split / 'SplitQueueLayer.cpp'), '-o', str(Work / 'libSplitQueueLayer.so')], check=True)
        (Work / 'VkLayer_frontier_split_queue.json').write_text((Split / 'VkLayer_frontier_split_queue.json').read_text())
        Environment.update({'VK_ADD_LAYER_PATH': str(Work), 'VK_INSTANCE_LAYERS': 'VK_LAYER_KHRONOS_validation:VK_LAYER_FRONTIER_split_queue', 'FRONTIER_TRANSFER_QUEUE': '1'})
    Failed = False
    for Mode in ('edit', 'refused', 'memory', 'surfel', 'light', 'sky', 'switch', 'materials', 'lighting'):
        if Arguments.only and Arguments.only != Mode:
            continue
        Run = subprocess.run([str(Program), Mode, Arguments.level, str(Build / 'CompiledShaders'), str(Work)], cwd=Work, env=Environment, capture_output=True, text=True, errors='replace')
        (Work / (Mode + '.txt')).write_text(Run.stdout + Run.stderr)
        for Line in Run.stdout.splitlines():
            if re.search(r'  ok$|FAILED|PASSED|^tick|^level: |^largest|^adapter|^not run|^switch|^longest|not in this level$', Line):
                print(Line)
        Reports = {Name for Name in re.findall(r'(VUID-[\w-]+|UNASSIGNED-[\w-]+|SYNC-[\w-]+|\[split queue\][^(]*)', Run.stdout + Run.stderr)} - set(KnownReports)
        for Name in sorted(Reports):
            print('validation: ' + Name)
        print('{0}: {1}\n'.format(Mode, 'passed' if Run.returncode == 0 and not Reports else 'FAILED (exit code {0})'.format(Run.returncode)), flush=True)
        Failed = Failed or Run.returncode != 0 or bool(Reports)
    return 1 if Failed else 0


if __name__ == '__main__':
    sys.exit(Main())
