//==========================================================================================================================================
//                                                         TRAINYARDAPP.JS
//==========================================================================================================================================
// 🧩 Frontier Procedural SolidArc Train & Apocalypse Scatter WebGL Studio.
//    Loads all 7 parametric SolidArc .glb train assets (1,435 mm standard gauge) directly from Content/Geometry/Trains/,
//    supports Functional Consist running (rolling wheelsets, exhaust smoke, volumetric headlights, animated doors & pantograph),
//    Apocalypse Wreck Scattering across City / Desert / Forest environments, Flat-Colour Livery & Rust Weathering overrides,
//    and Solo SolidArc CAD inspection + direct .GLB / .OBJ / .SOLIDARC download.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
    BuildEnvironment,
    AttachBiomeOvergrowth,
    CreateSeededRng,
    LightingPresets,
} from './EnvironmentForge.js';

const RailHeadLift = 0.334;                                                                  // 0.360 m railhead minus 0.026 m flange

const ConsistPresets = {
    freight: {
        title: 'SD70 Heavy Freight (7 Cars)',
        cars: [
            { name: 'DieselFreightLocomotive', len: 22.8, flip: false },
            { name: 'FreightBoxcar50ft', len: 17.8, flip: false },
            { name: 'CoalHopperCar', len: 17.0, flip: false },
            { name: 'IndustrialTankCar', len: 18.1, flip: false },
            { name: 'SteelMillGondola', len: 17.6, flip: false },
            { name: 'HeavyBulkheadFlatcar', len: 19.8, flip: false },
            { name: 'CupolaCaboose', len: 13.0, flip: false },
        ],
    },
    euro: {
        title: 'Vectron Electric Freight (6 Cars)',
        cars: [
            { name: 'EuroElectricFreightLoco', len: 19.8, flip: false },
            { name: 'CoveredGrainHopper', len: 18.4, flip: false },
            { name: 'IntermodalWellCar', len: 18.6, flip: false },
            { name: 'SteelMillGondola', len: 17.6, flip: false },
            { name: 'IndustrialTankCar', len: 18.1, flip: false },
            { name: 'CupolaCaboose', len: 13.0, flip: false },
        ],
    },
    armored: {
        title: 'Armored Cowl Freight (6 Cars)',
        cars: [
            { name: 'ArmoredDieselFreightLoco', len: 22.1, flip: false },
            { name: 'CoalHopperCar', len: 17.0, flip: false },
            { name: 'HeavyBulkheadFlatcar', len: 19.8, flip: false },
            { name: 'FreightBoxcar50ft', len: 17.8, flip: false },
            { name: 'IndustrialTankCar', len: 18.1, flip: false },
            { name: 'CupolaCaboose', len: 13.0, flip: false },
        ],
    },
    bullet: {
        title: 'Express Bullet Metro (3 Cars)',
        cars: [
            { name: 'MetroBulletLeadCar', len: 21.4, flip: false },
            { name: 'CommuterPassengerCoach', len: 21.5, flip: false },
            { name: 'MetroBulletLeadCar', len: 21.4, flip: true },
        ],
    },
    subway: {
        title: 'Chiseled Heavy Subway (3 Cars)',
        cars: [
            { name: 'MetroBrutalistLeadCar', len: 20.8, flip: false },
            { name: 'CommuterPassengerCoach', len: 21.5, flip: false },
            { name: 'MetroBrutalistLeadCar', len: 20.8, flip: true },
        ],
    },
    metro: {
        title: 'Classic Rapid Transit (3 Cars)',
        cars: [
            { name: 'MetroElectricTrain', len: 20.6, flip: false },
            { name: 'CommuterPassengerCoach', len: 21.5, flip: false },
            { name: 'MetroElectricTrain', len: 20.6, flip: true },
        ],
    },
};

const FlatLiveries = [
    { id: 'factory', name: 'Factory Flat', swatch: '#c98824', overrides: null },
    {
        id: 'olive', name: 'Eastern Olive', swatch: '#4a5c3a',
        overrides: {
            RailLocoOchre: 0x4b5c3a, RailLocoCrimson: 0x9b3a24, RailOxideRed: 0x3b4933,
            RailMetroSilver: 0x8b8f84, RailMetroTeal: 0x4f5f3c, RailCoachNavy: 0x354230,
            RailCoachCream: 0xbcb69f, RailContainerOlive: 0x625036, RailGondolaBlue: 0x3e4d3b,
            RailGrainSand: 0x9c987d, RailCabooseRed: 0x693424,
        },
    },
    {
        id: 'cobalt', name: 'Metro Cobalt', swatch: '#29578c',
        overrides: {
            RailLocoOchre: 0x265285, RailLocoCrimson: 0xd99b26, RailOxideRed: 0x385570,
            RailMetroSilver: 0xc5cdd6, RailMetroTeal: 0x2268a8, RailCoachNavy: 0x1d3f6b,
            RailCoachCream: 0xdde1e6, RailContainerOlive: 0x2b506e, RailGondolaBlue: 0x26486e,
            RailGrainSand: 0xbbc4cf, RailCabooseRed: 0x204775,
        },
    },
    {
        id: 'hazard', name: 'Industrial Hazard', swatch: '#d6971c',
        overrides: {
            RailLocoOchre: 0xd6961e, RailLocoCrimson: 0x1f2329, RailOxideRed: 0x40444a,
            RailMetroSilver: 0x494e57, RailMetroTeal: 0xd99b21, RailCoachNavy: 0x2a2e36,
            RailCoachCream: 0xd4a437, RailContainerOlive: 0x854326, RailGondolaBlue: 0x363b42,
            RailGrainSand: 0xc2983a, RailCabooseRed: 0xc27b1d,
        },
    },
    {
        id: 'oxide', name: 'Desert Oxide', swatch: '#8f442c',
        overrides: {
            RailLocoOchre: 0x8f4c32, RailLocoCrimson: 0xc7a372, RailOxideRed: 0x7d3a27,
            RailMetroSilver: 0x9d907e, RailMetroTeal: 0x7d4c32, RailCoachNavy: 0x5c3e30,
            RailCoachCream: 0xc4b196, RailContainerOlive: 0x78563a, RailGondolaBlue: 0x694635,
            RailGrainSand: 0xb89c78, RailCabooseRed: 0x873c26,
        },
    },
    {
        id: 'clay', name: 'CAD Primer Clay', swatch: '#989ca3',
        overrides: {
            RailLocoOchre: 0xa4a7ad, RailLocoCrimson: 0x7e828a, RailOxideRed: 0x9699a0,
            RailMetroSilver: 0xb5b8be, RailMetroTeal: 0x7a7f87, RailCoachNavy: 0x757982,
            RailCoachCream: 0xbec1c7, RailContainerOlive: 0x8e9198, RailTankBlack: 0x62666e,
            RailLocoSlate: 0x585c63, RailHazardYellow: 0xc2c4c9, RailGondolaBlue: 0x868a91,
            RailGrainSand: 0xb4b7bd, RailCabooseRed: 0x8b8f96, RailLumberPine: 0xa8abb0,
        },
    },
];

//------------------------------------------------------------------------------------------------------------------------
//                                                    APP STATE
//------------------------------------------------------------------------------------------------------------------------

const State = {
    mode: 'apocalypse',                                                                      // apocalypse | functional | solo
    biome: 'city',                                                                           // city | desert | forest | studio
    consist: 'freight',                                                                      // freight | evacuation | metro
    soloAsset: 'DieselFreightLocomotive',
    livery: 'factory',
    lighting: 'golden',
    seed: 42,
    chaos: 0.68,
    rust: 0.45,
    overgrowth: 0.65,
    speedKmh: 36,
    doorsOpen: false,
    pantoUp: true,
    lightsMode: 'auto',                                                                      // auto | on | off
    exhaustOn: true,
    wireframe: false,
};

const AssetCache = new Map();                                                                // name -> { scene, animations, meta }
let ManifestParts = [];
let ActiveTrainEntries = [];                                                                 // { root, name, axles, fans, doorsFore, doorsAft, cargoDoor, panto, headCones, exhaustPuffs, ... }

//------------------------------------------------------------------------------------------------------------------------
//                                                THREE.JS SCENE SETUP
//------------------------------------------------------------------------------------------------------------------------

const StageEl = document.getElementById('webgl-stage');
const Renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
Renderer.setSize(StageEl.clientWidth, StageEl.clientHeight);
Renderer.toneMapping = THREE.ACESFilmicToneMapping;
Renderer.toneMappingExposure = 1.08;
Renderer.shadowMap.enabled = true;
Renderer.shadowMap.type = THREE.PCFSoftShadowMap;
StageEl.appendChild(Renderer.domElement);

const Scene = new THREE.Scene();
const Pmrem = new THREE.PMREMGenerator(Renderer);
Scene.environment = Pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
Scene.environmentIntensity = 0.42;

const Camera = new THREE.PerspectiveCamera(44, StageEl.clientWidth / Math.max(StageEl.clientHeight, 1), 0.25, 600);
Camera.position.set(34, 16, 36);

const Controls = new OrbitControls(Camera, Renderer.domElement);
Controls.enableDamping = true;
Controls.dampingFactor = 0.07;
Controls.maxPolarAngle = Math.PI * 0.488;
Controls.minDistance = 4;
Controls.maxDistance = 175;
Controls.target.set(0, 2.4, 0);

const SunLight = new THREE.DirectionalLight(0xffd7a4, 3.1);
SunLight.position.set(58, 38, 42);
SunLight.castShadow = true;
SunLight.shadow.mapSize.set(2048, 2048);
SunLight.shadow.camera.near = 5;
SunLight.shadow.camera.far = 220;
const ShadowSpan = 72;
SunLight.shadow.camera.left = -ShadowSpan;
SunLight.shadow.camera.right = ShadowSpan;
SunLight.shadow.camera.top = ShadowSpan;
SunLight.shadow.camera.bottom = -ShadowSpan;
SunLight.shadow.bias = -0.0005;
Scene.add(SunLight);

const HemiLight = new THREE.HemisphereLight(0xd2e0ea, 0x4c4036, 1.05);
Scene.add(HemiLight);

const EnvContainer = new THREE.Group();
const TrackContainer = new THREE.Group();
const TrainContainer = new THREE.Group();
const FxContainer = new THREE.Group();
Scene.add(EnvContainer, TrackContainer, TrainContainer, FxContainer);

//------------------------------------------------------------------------------------------------------------------------
//                                           LOAD SOLIDARC MANIFEST & ALL 7 GLBS
//------------------------------------------------------------------------------------------------------------------------

async function FetchJsonWithRetry(Url, Attempts = 4) {
    let LastErr = null;
    for (let Try = 1; Try <= Attempts; Try++) {
        try {
            const Res = await fetch(Url, { cache: 'no-store' });
            if (!Res.ok) {
                throw new Error(`HTTP ${Res.status} loading ${Url}`);
            }
            const Text = await Res.text();
            return JSON.parse(Text);
        } catch (Err) {
            LastErr = Err;
            if (Try < Attempts) {
                await new Promise((R) => setTimeout(R, 350 * Try));
            }
        }
    }
    throw LastErr;
}

async function LoadGlbWithRetry(Loader, Url, Attempts = 4) {
    let LastErr = null;
    for (let Try = 1; Try <= Attempts; Try++) {
        try {
            return await Loader.loadAsync(Url);
        } catch (Err) {
            LastErr = Err;
            if (Try < Attempts) {
                await new Promise((R) => setTimeout(R, 350 * Try));
            }
        }
    }
    throw LastErr;
}

async function Boot() {
    const Loader = new GLTFLoader();
    const LoadingText = document.getElementById('loading-text');

    try {
        const Data = await FetchJsonWithRetry('/content/geometry/Trains/TrainKitManifest.json?v=5');
        ManifestParts = Data.Parts || [];

        let Loaded = 0;
        for (const PartMeta of ManifestParts) {
            LoadingText.textContent = `Loading SolidArc GLB (${Loaded + 1}/${ManifestParts.length}): ${PartMeta.Name}…`;
            const Gltf = await LoadGlbWithRetry(Loader, `/content/geometry/Trains/${PartMeta.Name}.glb?v=5`);
            Gltf.scene.traverse((Obj) => {
                if (Obj.isMesh) {
                    Obj.castShadow = true;
                    Obj.receiveShadow = true;
                    if (Obj.material) {
                        Obj.material.userData.origColor = Obj.material.color.clone();
                        Obj.material.userData.origRoughness = Obj.material.roughness;
                        Obj.material.userData.origMetalness = Obj.material.metalness;
                        Obj.material.userData.origEmissive = Obj.material.emissive ? Obj.material.emissive.clone() : new THREE.Color(0);
                    }
                }
            });
            AssetCache.set(PartMeta.Name, { scene: Gltf.scene, animations: Gltf.animations, meta: PartMeta });
            Loaded++;
        }

        BuildDynamicUi();
        ApplyLighting();
        RebuildWorld();
        SetCameraPreset('overview');
        document.getElementById('loading-overlay').classList.add('done');
    } catch (Err) {
        LoadingText.textContent = `Load error: ${Err.message}`;
        console.error(Err);
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                        CLONE, LIVERY & RIG EXTRACTION PER TRAIN
//------------------------------------------------------------------------------------------------------------------------

function CloneSolidArcAsset(Name) {
    const Entry = AssetCache.get(Name);
    if (!Entry) return null;
    const Clone = Entry.scene.clone(true);
    const Materials = [];

    Clone.traverse((Obj) => {
        if (Obj.isMesh && Obj.material) {
            const Orig = Obj.material;
            const Mat = Orig.clone();
            Mat.name = Orig.name;
            Mat.userData = {
                origColor: Orig.userData.origColor.clone(),
                origRoughness: Orig.userData.origRoughness,
                origMetalness: Orig.userData.origMetalness,
                origEmissive: Orig.userData.origEmissive.clone(),
            };
            Obj.material = Mat;
            Obj.castShadow = true;
            Obj.receiveShadow = true;
            Materials.push(Mat);
        }
    });

    // Extract named SolidArc rig nodes for real-time interactive control
    const Rig = {
        axles: [],
        fans: [],
        doorsFore: [],
        doorsAft: [],
        cargoDoor: [],
        panto: [],
        lampMats: [],
        materials: Materials,
    };

    Clone.traverse((Node) => {
        const LinkName = Node.userData?.Link || Node.name || '';
        if (/Axle\d/.test(LinkName)) {
            Rig.axles.push({ node: Node, baseRot: Node.rotation.z });
        } else if (LinkName === 'RadiatorFans') {
            Rig.fans.push(Node);
        } else if (LinkName === 'DoorsFore') {
            Rig.doorsFore.push({ node: Node, restX: Node.position.x });
        } else if (LinkName === 'DoorsAft') {
            Rig.doorsAft.push({ node: Node, restX: Node.position.x });
        } else if (LinkName === 'CargoDoor') {
            Rig.cargoDoor.push({ node: Node, restX: Node.position.x });
        } else if (LinkName === 'Pantograph') {
            Rig.panto.push({ node: Node, restY: Node.position.y });
        }
        if (Node.isMesh && Node.material && (Node.material.name === 'RailHeadlamp' || Node.material.name === 'RailTailRed')) {
            Rig.lampMats.push(Node.material);
        }
    });

    return { root: Clone, rig: Rig, name: Name };
}

function ApplyLiveryAndWeathering() {
    const LiveryObj = FlatLiveries.find((L) => L.id === State.livery) || FlatLiveries[0];
    const RustFactor = State.mode === 'solo' && State.biome === 'studio' ? State.rust * 0.45 : State.rust;
    const RustTint = new THREE.Color(0x6d3c23);
    const DustTint = State.biome === 'desert' ? new THREE.Color(0xba8b5c) : new THREE.Color(0x52574f);

    const LightsActive = State.lightsMode === 'on'
        || (State.lightsMode === 'auto' && (State.mode === 'functional' || LightingPresets[State.lighting].headlightsOn));

    for (const Car of ActiveTrainEntries) {
        for (const Mat of Car.rig.materials) {
            const Base = (LiveryObj.overrides && LiveryObj.overrides[Mat.name] !== undefined)
                ? new THREE.Color(LiveryObj.overrides[Mat.name])
                : Mat.userData.origColor.clone();

            const IsGlass = Mat.name === 'RailCabGlass';
            const IsLamp = Mat.name === 'RailHeadlamp' || Mat.name === 'RailTailRed';
            const IsSteel = Mat.name === 'RailWheelSteel' || Mat.name === 'RailBogieIron' || Mat.name === 'RailRustSteel';

            if (!IsGlass && !IsLamp && RustFactor > 0.005) {
                if (IsSteel) {
                    Base.lerp(RustTint, RustFactor * 0.58);
                    Mat.metalness = Math.max(0.15, Mat.userData.origMetalness * (1 - RustFactor * 0.55));
                } else {
                    // Sun-bleach & rust-dust patina over flat paint
                    Base.lerp(DustTint, RustFactor * 0.34);
                    Base.lerp(RustTint, RustFactor * 0.16);
                    Mat.metalness = Mat.userData.origMetalness * (1 - RustFactor * 0.4);
                }
                Mat.roughness = Math.min(0.96, Mat.userData.origRoughness + RustFactor * 0.28);
            } else {
                Mat.roughness = Mat.userData.origRoughness;
                Mat.metalness = Mat.userData.origMetalness;
            }

            Mat.color.copy(Base);
            Mat.wireframe = State.wireframe;

            if (IsLamp) {
                if (LightsActive) {
                    Mat.emissive.copy(Mat.userData.origEmissive);
                    Mat.emissiveIntensity = 1.65;
                } else {
                    Mat.emissive.setHex(0x000000);
                    Mat.emissiveIntensity = 0.0;
                }
            }
        }

        if (Car.headBeamGroup) {
            Car.headBeamGroup.visible = LightsActive && State.mode !== 'apocalypse';
        }
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           WORLD, TRACK & TRAIN BUILDER
//------------------------------------------------------------------------------------------------------------------------

function ClearGroup(Grp) {
    while (Grp.children.length > 0) {
        Grp.remove(Grp.children[0]);
    }
}

function RebuildWorld() {
    ClearGroup(EnvContainer);
    ClearGroup(TrackContainer);
    ClearGroup(TrainContainer);
    ClearGroup(FxContainer);
    ActiveTrainEntries = [];

    const Rng = CreateSeededRng(State.seed * 9973 + 17);

    // 1. Procedural Biome Environment
    EnvContainer.add(BuildEnvironment(State.biome, State.seed));

    // 2. Modular 12 m Standard-Gauge Trackbed
    const TrackCount = State.mode === 'solo' ? 3 : 19;
    const Half = Math.floor(TrackCount / 2);
    for (let i = -Half; i <= Half; i++) {
        if (State.mode === 'solo' && State.soloAsset === 'StandardGaugeTrack') break;
        const Seg = CloneSolidArcAsset('StandardGaugeTrack');
        if (!Seg) continue;
        Seg.root.position.set(i * 12.0, 0, 0);
        // Subtle buckle/heave in apocalypse derailment mode
        if (State.mode === 'apocalypse' && State.chaos > 0.25 && Math.abs(i) <= 4 && Rng() < State.chaos * 0.45) {
            Seg.root.rotation.y = (Rng() - 0.5) * 0.08 * State.chaos;
            Seg.root.rotation.z = (Rng() - 0.5) * 0.05 * State.chaos;
            Seg.root.position.y = -0.02 * State.chaos;
        }
        TrackContainer.add(Seg.root);
    }

    // 3. Populate Rolling Stock
    if (State.mode === 'solo') {
        const Built = CloneSolidArcAsset(State.soloAsset);
        if (Built) {
            const Holder = new THREE.Group();
            Holder.position.set(0, State.soloAsset === 'StandardGaugeTrack' ? 0 : RailHeadLift, 0);
            Holder.add(Built.root);
            TrainContainer.add(Holder);
            AttachHeadlightBeams(Built, Holder);
            AttachDieselExhaust(Built, Holder);
            ActiveTrainEntries.push({ ...Built, holder: Holder, basePos: Holder.position.clone(), len: 20 });
        }
        UpdateSpecCard(State.soloAsset);
    } else {
        const Preset = ConsistPresets[State.consist] || ConsistPresets.freight;
        const TotalLen = Preset.cars.reduce((Acc, C) => Acc + C.len, 0);
        let CursorX = TotalLen * 0.5 - Preset.cars[0].len * 0.5;

        for (let Idx = 0; Idx < Preset.cars.length; Idx++) {
            const Spec = Preset.cars[Idx];
            const Built = CloneSolidArcAsset(Spec.name);
            if (!Built) continue;

            const Holder = new THREE.Group();
            if (Spec.flip) Built.root.rotation.y = Math.PI;
            Holder.add(Built.root);

            if (State.mode === 'apocalypse') {
                // Realistic physics-plausible jackknifed apocalypse derailment scatter!
                const Chaos = State.chaos;
                const SpreadX = CursorX + (Rng() - 0.5) * 4.5 * Chaos;
                const DerailZ = (Idx === 0 ? 0.65 : 1.0) * (Rng() - 0.5) * 11.0 * Chaos;
                const Yaw = (Rng() - 0.5) * (0.68 * Chaos);

                // Occasional dramatic overturned / tilted car (boxcar or tank car leaning 28–68 deg!)
                const RollRoll = Rng();
                let RollX = (Rng() - 0.5) * 0.14 * Chaos;
                let PitchZ = (Rng() - 0.5) * 0.06 * Chaos;
                let PosY = RailHeadLift * (1.0 - Chaos * 0.45);

                if (Chaos > 0.35 && Idx > 0 && RollRoll < Chaos * 0.52) {
                    const Side = Rng() < 0.5 ? -1 : 1;
                    RollX = Side * (0.48 + Rng() * 0.72) * Chaos;
                    PosY = 0.62 + Math.abs(Math.sin(RollX)) * 0.85;
                } else if (State.biome === 'desert') {
                    PosY = Math.max(0.05, RailHeadLift - 0.24 * State.overgrowth);
                }

                Holder.position.set(SpreadX, PosY, DerailZ);
                Holder.rotation.set(RollX, Yaw, PitchZ);

                // Attach procedural vines, moss, rubble or sand drifts directly onto the wreck!
                AttachBiomeOvergrowth(Holder, Spec.len, State.biome, State.overgrowth, Rng);
            } else {
                // Intact coupled consist seated accurately on standard-gauge rails!
                Holder.position.set(CursorX, RailHeadLift, 0);
            }

            TrainContainer.add(Holder);
            AttachHeadlightBeams(Built, Holder);
            AttachDieselExhaust(Built, Holder);
            ActiveTrainEntries.push({
                ...Built,
                holder: Holder,
                basePos: Holder.position.clone(),
                len: Spec.len,
                flip: Spec.flip,
            });

            if (Idx + 1 < Preset.cars.length) {
                CursorX -= (Spec.len + Preset.cars[Idx + 1].len) * 0.5 + 0.15;
            }
        }
        UpdateSpecCard(Preset.cars[0].name);
    }

    ApplyLiveryAndWeathering();
    UpdateHeaderReadout();
}

const LeadBeamSpecs = {
    DieselFreightLocomotive: { noseX: 10.3, lampY: 2.95 },
    EuroElectricFreightLoco: { noseX: 9.6, lampY: 1.72 },
    ArmoredDieselFreightLoco: { noseX: 10.6, lampY: 2.52 },
    MetroElectricTrain: { noseX: 9.8, lampY: 1.65 },
    MetroBulletLeadCar: { noseX: 10.5, lampY: 1.56 },
    MetroBrutalistLeadCar: { noseX: 10.0, lampY: 1.68 },
};

function AttachHeadlightBeams(Car, Holder) {
    const Spec = LeadBeamSpecs[Car.name];
    if (!Spec) return;
    const BeamGroup = new THREE.Group();
    const ConeGeo = new THREE.ConeGeometry(3.2, 22.0, 18, 1, true);
    ConeGeo.rotateZ(Math.PI / 2);
    const ConeMat = new THREE.MeshBasicMaterial({
        color: 0xffe4a8,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
    });
    const Cone = new THREE.Mesh(ConeGeo, ConeMat);
    Cone.position.set(Spec.noseX + 11.0, Spec.lampY - 0.85, 0);
    BeamGroup.add(Cone);

    const Spot = new THREE.SpotLight(0xffe7b8, 22, 48, 0.42, 0.65, 1.4);
    Spot.position.set(Spec.noseX, Spec.lampY, 0);
    Spot.target.position.set(Spec.noseX + 22, 0.3, 0);
    BeamGroup.add(Spot, Spot.target);

    Car.root.add(BeamGroup);
    Car.headBeamGroup = BeamGroup;
}

function AttachDieselExhaust(Car, Holder) {
    if (Car.name !== 'DieselFreightLocomotive' && Car.name !== 'ArmoredDieselFreightLoco') return;
    const Puffs = [];
    const PuffGeo = new THREE.IcosahedronGeometry(0.36, 0);
    for (let i = 0; i < 14; i++) {
        const Mat = new THREE.MeshStandardMaterial({
            color: 0x45494e,
            roughness: 1.0,
            metalness: 0.0,
            transparent: true,
            opacity: 0.42,
            flatShading: true,
        });
        const Puff = new THREE.Mesh(PuffGeo, Mat);
        Puff.visible = false;
        FxContainer.add(Puff);
        Puffs.push({ mesh: Puff, age: i / 14 });
    }
    Car.exhaustPuffs = Puffs;
}

//------------------------------------------------------------------------------------------------------------------------
//                                           LIGHTING & CAMERA PRESETS
//------------------------------------------------------------------------------------------------------------------------

function ApplyLighting() {
    const Preset = LightingPresets[State.lighting] || LightingPresets.golden;
    const SkyHex = Preset.sky[State.biome] ?? 0x15181e;
    Scene.background = new THREE.Color(SkyHex);
    Scene.fog = new THREE.FogExp2(SkyHex, Preset.fogDensity[State.biome] ?? 0.005);

    SunLight.color.setHex(Preset.sunColor);
    SunLight.intensity = Preset.sunIntensity;
    SunLight.position.set(...Preset.sunPos);
    HemiLight.color.setHex(Preset.hemiSky);
    HemiLight.groundColor.setHex(Preset.hemiGround);
    HemiLight.intensity = Preset.hemiIntensity;

    ApplyLiveryAndWeathering();
}

function SetCameraPreset(Preset) {
    if (Preset === 'overview') {
        if (State.mode === 'solo') {
            Camera.position.set(17, 7.5, 16);
            Controls.target.set(0, 2.2, 0);
        } else {
            Camera.position.set(36, 15, 36);
            Controls.target.set(0, 2.5, 0);
        }
    } else if (Preset === 'hero') {
        const Lead = ActiveTrainEntries[0];
        const X = Lead ? Lead.holder.position.x + 12 : 12;
        const Z = Lead ? Lead.holder.position.z + 9 : 9;
        Camera.position.set(X + 9, 4.4, Z + 5);
        Controls.target.set(X - 4, 2.4, Z - 8);
    } else if (Preset === 'bogie') {
        const Lead = ActiveTrainEntries[0];
        const X = Lead ? Lead.holder.position.x + 6.8 : 6.8;
        const Z = Lead ? Lead.holder.position.z : 0;
        Camera.position.set(X + 2.8, 1.35, Z + 4.8);
        Controls.target.set(X, 0.85, Z);
    } else if (Preset === 'aerial') {
        Camera.position.set(0, 48, 52);
        Controls.target.set(0, 1.0, 0);
    }
    Controls.update();
}

//------------------------------------------------------------------------------------------------------------------------
//                                             UI BINDING & READOUTS
//------------------------------------------------------------------------------------------------------------------------

function UpdateSpecCard(AssetName) {
    const Meta = ManifestParts.find((P) => P.Name === AssetName) || ManifestParts[0];
    if (!Meta) return;
    document.getElementById('spec-title').textContent = Meta.Name;
    document.getElementById('spec-bodies').textContent = Meta.Bodies.toLocaleString();
    document.getElementById('spec-tris').textContent = Meta.Triangles.toLocaleString();
    document.getElementById('spec-len').textContent = `${Meta.ExtentMetres[0].toFixed(2)} m`;
    document.getElementById('dl-glb').href = `/content/geometry/Trains/${Meta.Name}.glb?download=1`;
    document.getElementById('dl-obj').href = `/content/geometry/Trains/${Meta.Name}.obj?download=1`;
    document.getElementById('dl-solidarc').href = `/content/solidarc/Trains/${Meta.Name}.solidarc?download=1`;
}

function UpdateHeaderReadout() {
    const BiomeNames = { city: 'RUINED CITY', desert: 'DESERT BADLANDS', forest: 'OVERGROWN FOREST', studio: 'CAD STUDIO' };
    const ModeNames = { apocalypse: 'APOCALYPSE SCATTER', functional: 'FUNCTIONAL RUNNING', solo: 'SOLO SOLIDARC CAD' };
    document.getElementById('vp-eyebrow').textContent = `${ModeNames[State.mode]} · ${BiomeNames[State.biome]}`;

    if (State.mode === 'solo') {
        const Meta = ManifestParts.find((P) => P.Name === State.soloAsset);
        document.getElementById('vp-headline').textContent = Meta ? Meta.Title : State.soloAsset;
    } else {
        const Preset = ConsistPresets[State.consist];
        const Suffix = State.mode === 'apocalypse' ? `Derailment · Seed #${State.seed}` : `${State.speedKmh} km/h Live Consist`;
        document.getElementById('vp-headline').textContent = `${Preset.title} · ${Suffix}`;
    }

    const TotalTris = ActiveTrainEntries.reduce((Sum, Car) => {
        const Meta = AssetCache.get(Car.name)?.meta;
        return Sum + (Meta ? Meta.Triangles : 0);
    }, 0);
    document.getElementById('vp-stat').textContent = `${ActiveTrainEntries.length} unit(s) · ${(TotalTris / 1000).toFixed(1)}k tris`;
}

function BuildDynamicUi() {
    // Solo CAD Asset List
    const SoloHost = document.getElementById('solo-buttons');
    SoloHost.innerHTML = '';
    for (const Meta of ManifestParts) {
        const Btn = document.createElement('button');
        Btn.className = `list-btn${Meta.Name === State.soloAsset ? ' active' : ''}`;
        Btn.dataset.asset = Meta.Name;
        Btn.innerHTML = `<span>${Meta.Title}</span><small>${Meta.ExtentMetres[0].toFixed(1)}m · ${Meta.Triangles.toLocaleString()} tris · ${Meta.Bodies} bodies</small>`;
        Btn.addEventListener('click', () => {
            State.soloAsset = Meta.Name;
            SoloHost.querySelectorAll('.list-btn').forEach((B) => B.classList.toggle('active', B.dataset.asset === Meta.Name));
            RebuildWorld();
            SetCameraPreset('overview');
        });
        SoloHost.appendChild(Btn);
    }

    // Flat-Colour Livery Swatches
    const LivHost = document.getElementById('livery-buttons');
    LivHost.innerHTML = '';
    for (const Liv of FlatLiveries) {
        const Btn = document.createElement('button');
        Btn.className = `swatch-btn${Liv.id === State.livery ? ' active' : ''}`;
        Btn.dataset.livery = Liv.id;
        Btn.innerHTML = `<span class="swatch-chip" style="background:${Liv.swatch}"></span><span>${Liv.name}</span>`;
        Btn.addEventListener('click', () => {
            State.livery = Liv.id;
            LivHost.querySelectorAll('.swatch-btn').forEach((B) => B.classList.toggle('active', B.dataset.livery === Liv.id));
            ApplyLiveryAndWeathering();
        });
        LivHost.appendChild(Btn);
    }

    // Mode Buttons
    document.querySelectorAll('#mode-buttons .seg-btn').forEach((Btn) => {
        Btn.addEventListener('click', () => {
            State.mode = Btn.dataset.mode;
            document.querySelectorAll('#mode-buttons .seg-btn').forEach((B) => B.classList.toggle('active', B === Btn));
            document.getElementById('consist-section').classList.toggle('hidden', State.mode === 'solo');
            document.getElementById('solo-section').classList.toggle('hidden', State.mode !== 'solo');
            document.getElementById('apocalypse-controls').classList.toggle('hidden', State.mode !== 'apocalypse');
            document.getElementById('speed-row').classList.toggle('hidden', State.mode === 'apocalypse');
            if (State.mode === 'solo' && State.biome !== 'studio') {
                State.biome = 'studio';
                SyncBiomeButtons();
                ApplyLighting();
            }
            RebuildWorld();
            SetCameraPreset('overview');
        });
    });

    // Biome Buttons
    document.querySelectorAll('#biome-buttons .seg-btn').forEach((Btn) => {
        Btn.addEventListener('click', () => {
            State.biome = Btn.dataset.biome;
            SyncBiomeButtons();
            ApplyLighting();
            RebuildWorld();
        });
    });

    // Consist Buttons
    document.querySelectorAll('#consist-buttons .list-btn').forEach((Btn) => {
        Btn.addEventListener('click', () => {
            State.consist = Btn.dataset.consist;
            document.querySelectorAll('#consist-buttons .list-btn').forEach((B) => B.classList.toggle('active', B === Btn));
            RebuildWorld();
        });
    });

    // Lighting Buttons
    document.querySelectorAll('#lighting-buttons .seg-btn').forEach((Btn) => {
        Btn.addEventListener('click', () => {
            State.lighting = Btn.dataset.light;
            document.querySelectorAll('#lighting-buttons .seg-btn').forEach((B) => B.classList.toggle('active', B === Btn));
            ApplyLighting();
        });
    });

    // Re-Roll Scatter Seed
    document.getElementById('btn-reroll').addEventListener('click', () => {
        State.seed = Math.floor(1 + Math.random() * 9999);
        document.getElementById('seed-label').textContent = `SEED #${State.seed}`;
        RebuildWorld();
    });

    // Sliders
    const BindSlider = (Id, ValId, Formatter, OnChange) => {
        const El = document.getElementById(Id);
        El.addEventListener('input', () => {
            const Num = Number(El.value);
            document.getElementById(ValId).textContent = Formatter(Num);
            OnChange(Num);
        });
    };

    BindSlider('rng-chaos', 'val-chaos', (V) => `${V}%`, (V) => { State.chaos = V / 100; RebuildWorld(); });
    BindSlider('rng-rust', 'val-rust', (V) => `${V}%`, (V) => { State.rust = V / 100; ApplyLiveryAndWeathering(); });
    BindSlider('rng-overgrowth', 'val-overgrowth', (V) => `${V}%`, (V) => { State.overgrowth = V / 100; RebuildWorld(); });
    BindSlider('rng-speed', 'val-speed', (V) => `${V} km/h`, (V) => { State.speedKmh = V; UpdateHeaderReadout(); });

    // Functional Toggles
    const BtnDoors = document.getElementById('btn-doors');
    BtnDoors.addEventListener('click', () => {
        State.doorsOpen = !State.doorsOpen;
        BtnDoors.classList.toggle('active', State.doorsOpen);
        BtnDoors.textContent = State.doorsOpen ? 'Doors: Open' : 'Doors: Closed';
    });

    const BtnPanto = document.getElementById('btn-panto');
    BtnPanto.addEventListener('click', () => {
        State.pantoUp = !State.pantoUp;
        BtnPanto.classList.toggle('active', State.pantoUp);
        BtnPanto.textContent = State.pantoUp ? 'Pantograph: Up' : 'Pantograph: Down';
    });

    const BtnLights = document.getElementById('btn-lights');
    BtnLights.addEventListener('click', () => {
        State.lightsMode = State.lightsMode === 'auto' ? 'on' : (State.lightsMode === 'on' ? 'off' : 'auto');
        BtnLights.classList.toggle('active', State.lightsMode !== 'off');
        BtnLights.textContent = `Headlamps: ${State.lightsMode[0].toUpperCase()}${State.lightsMode.slice(1)}`;
        ApplyLiveryAndWeathering();
    });

    const BtnExhaust = document.getElementById('btn-exhaust');
    BtnExhaust.addEventListener('click', () => {
        State.exhaustOn = !State.exhaustOn;
        BtnExhaust.classList.toggle('active', State.exhaustOn);
        BtnExhaust.textContent = State.exhaustOn ? 'Exhaust: Active' : 'Exhaust: Off';
    });

    // Camera & Wireframe Topbar
    document.querySelectorAll('.vp-btn[data-cam]').forEach((Btn) => {
        Btn.addEventListener('click', () => SetCameraPreset(Btn.dataset.cam));
    });

    const BtnWire = document.getElementById('btn-wireframe');
    BtnWire.addEventListener('click', () => {
        State.wireframe = !State.wireframe;
        BtnWire.classList.toggle('active', State.wireframe);
        ApplyLiveryAndWeathering();
    });

    // Initial visibility sync
    document.getElementById('speed-row').classList.toggle('hidden', State.mode === 'apocalypse');
}

function SyncBiomeButtons() {
    document.querySelectorAll('#biome-buttons .seg-btn').forEach((B) => B.classList.toggle('active', B.dataset.biome === State.biome));
}

//------------------------------------------------------------------------------------------------------------------------
//                                               REAL-TIME ANIMATION LOOP
//------------------------------------------------------------------------------------------------------------------------

const Clock = new THREE.Clock();
let TrackTravelOffset = 0;
let DoorLerp = 0;
let PantoLerp = 1;

function Animate() {
    requestAnimationFrame(Animate);
    const Dt = Math.min(Clock.getDelta(), 0.05);

    const IsRolling = (State.mode === 'functional' || State.mode === 'solo') && State.speedKmh > 0.5;
    const SpeedMps = IsRolling ? (State.speedKmh / 3.6) : 0;

    // Smoothly scroll the modular 12 m track segments beneath a running functional consist for infinite travel illusion!
    if (State.mode === 'functional' && SpeedMps > 0.01) {
        TrackTravelOffset = (TrackTravelOffset + SpeedMps * Dt) % 12.0;
        TrackContainer.position.x = -TrackTravelOffset;
    } else {
        TrackContainer.position.x = 0;
    }

    // Smoothly interpolate doors & pantograph targets
    DoorLerp += ((State.doorsOpen ? 1.0 : 0.0) - DoorLerp) * Math.min(1.0, Dt * 4.5);
    PantoLerp += ((State.pantoUp ? 1.0 : 0.0) - PantoLerp) * Math.min(1.0, Dt * 3.8);

    const WorldPos = new THREE.Vector3();

    for (const Car of ActiveTrainEntries) {
        const WheelRadius = (Car.name === 'DieselFreightLocomotive' || Car.name === 'EuroElectricFreightLoco' || Car.name === 'ArmoredDieselFreightLoco') ? 0.533 : 0.45;
        const AngularVel = SpeedMps / WheelRadius;

        if (IsRolling) {
            for (const Ax of Car.rig.axles) {
                Ax.node.rotation.z -= AngularVel * Dt * (Car.flip ? -1 : 1);
            }
            for (const Fan of Car.rig.fans) {
                Fan.rotation.y += Dt * 11.0;
            }
        }

        // Animated Metro Bi-Parting Sliding Doors
        for (const D of Car.rig.doorsFore) {
            D.node.position.x = D.restX + DoorLerp * 0.58;
        }
        for (const D of Car.rig.doorsAft) {
            D.node.position.x = D.restX - DoorLerp * 0.58;
        }
        // Animated 50' Boxcar 12-ft Sliding Plug Cargo Doors
        for (const Cd of Car.rig.cargoDoor) {
            Cd.node.position.x = Cd.restX + DoorLerp * 3.05;
        }
        // Animated Metro Articulated Pantograph
        for (const Pt of Car.rig.panto) {
            Pt.node.position.y = Pt.restY + (PantoLerp - 0.5) * 0.52;
        }

        // Volumetric flat-colour diesel exhaust plumes rising from locomotive exhaust silencer
        if (Car.exhaustPuffs) {
            const Emit = State.exhaustOn && State.mode !== 'apocalypse';
            Car.root.localToWorld(WorldPos.set(0.55, 4.92, 0));
            for (const P of Car.exhaustPuffs) {
                if (!Emit) {
                    P.mesh.visible = false;
                    continue;
                }
                P.mesh.visible = true;
                P.age = (P.age + Dt * (0.48 + SpeedMps * 0.035)) % 1.0;
                const T = P.age;
                P.mesh.position.set(
                    WorldPos.x - T * (2.6 + SpeedMps * 0.55) + Math.sin(T * 7.0) * 0.25,
                    WorldPos.y + T * 4.4,
                    WorldPos.z + Math.cos(T * 5.0) * 0.35 * T,
                );
                const S = 0.65 + T * 2.55;
                P.mesh.scale.setScalar(S);
                P.mesh.rotation.y += Dt * 0.8;
                P.mesh.material.opacity = Math.sin(T * Math.PI) * 0.38;
            }
        }
    }

    Controls.update();
    Renderer.render(Scene, Camera);
}

// Responsive resize observer
new ResizeObserver(() => {
    const W = StageEl.clientWidth;
    const H = Math.max(StageEl.clientHeight, 1);
    Camera.aspect = W / H;
    Camera.updateProjectionMatrix();
    Renderer.setSize(W, H);
}).observe(StageEl);

Boot();
Animate();
