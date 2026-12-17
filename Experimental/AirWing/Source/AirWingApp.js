//==========================================================================================================================================
//                                                          AIRWINGAPP.JS
//==========================================================================================================================================
// Frontier Air Wing — Interactive WebGL / Three.js Showcase for the 7-Aircraft SolidArc Military & WWII Fleet.
// Features real-time animated rear vehicle cargo ramp + upper clamshell door, Inside Cargo Bay FPS sky-drop camera,
// 3 environments (High-Altitude Sky-Drop, Military Airbase Runway, CAD Hangar), flat-colour military liveries,
// and Squadron Escort formation mode.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const AssetVersion = 'v=2';
const Canvas = document.getElementById('Viewport');
const StatusBanner = document.getElementById('StatusBanner');

//-- Resilient Network Helpers -------------------------------------------------------------------------------------------------------------
async function FetchJsonWithRetry(Url, Attempts = 4) {
    let LastErr = null;
    for (let I = 0; I < Attempts; I++) {
        try {
            const Res = await fetch(Url, { cache: 'no-store' });
            if (!Res.ok) throw new Error(`HTTP ${Res.status} for ${Url}`);
            const Text = await Res.text();
            if (Text.trim().startsWith('<')) throw new Error(`Unexpected HTML response for ${Url}`);
            return JSON.parse(Text);
        } catch (Err) {
            LastErr = Err;
            await new Promise((R) => setTimeout(R, 350 * (I + 1)));
        }
    }
    throw LastErr;
}

const Loader = new GLTFLoader();
const GlbCache = new Map();

async function LoadGlbWithRetry(Url, Attempts = 4) {
    if (GlbCache.has(Url)) return GlbCache.get(Url);
    let LastErr = null;
    for (let I = 0; I < Attempts; I++) {
        try {
            const Res = await fetch(Url, { cache: 'no-store' });
            if (!Res.ok) throw new Error(`HTTP ${Res.status} for ${Url}`);
            const Buf = await Res.arrayBuffer();
            const Gltf = await new Promise((Resolve, Reject) => Loader.parse(Buf, '', Resolve, Reject));
            GlbCache.set(Url, Gltf);
            return Gltf;
        } catch (Err) {
            LastErr = Err;
            await new Promise((R) => setTimeout(R, 400 * (I + 1)));
        }
    }
    throw LastErr;
}

//-- Renderer, Scene & Lighting ------------------------------------------------------------------------------------------------------------
const Renderer = new THREE.WebGLRenderer({ canvas: Canvas, antialias: true, powerPreference: 'high-performance' });
Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
Renderer.setSize(window.innerWidth, window.innerHeight);
Renderer.shadowMap.enabled = true;
Renderer.shadowMap.type = THREE.PCFSoftShadowMap;
Renderer.toneMapping = THREE.ACESFilmicToneMapping;
Renderer.toneMappingExposure = 1.12;
Renderer.outputColorSpace = THREE.SRGBColorSpace;

const Scene = new THREE.Scene();
Scene.background = new THREE.Color(0x5b89b8);
Scene.fog = new THREE.FogExp2(0x7ca6cf, 0.0024);

// Procedural AAA HDR Image-Based Lighting (PMREM RoomEnvironment) for crisp metallic aluminium, gold stealth canopy & glass sheen!
const Pmrem = new THREE.PMREMGenerator(Renderer);
const EnvTex = Pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
Scene.environment = EnvTex;
Scene.environmentIntensity = 0.85;

const Camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.15, 1600);
Camera.position.set(-28, 12, 26);

const Controls = new OrbitControls(Camera, Canvas);
Controls.enableDamping = true;
Controls.dampingFactor = 0.065;
Controls.minDistance = 2.0;
Controls.maxDistance = 180;
Controls.target.set(0, 3.6, 0);

// Studio + sunlight rig
const HemiLight = new THREE.HemisphereLight(0xd9ecff, 0x3b4858, 0.95);
Scene.add(HemiLight);

const SunLight = new THREE.DirectionalLight(0xfff4e0, 2.35);
SunLight.position.set(42, 66, 38);
SunLight.castShadow = true;
SunLight.shadow.mapSize.set(2048, 2048);
SunLight.shadow.camera.left = -45;
SunLight.shadow.camera.right = 45;
SunLight.shadow.camera.top = 45;
SunLight.shadow.camera.bottom = -45;
SunLight.shadow.camera.near = 5;
SunLight.shadow.camera.far = 220;
SunLight.shadow.bias = -0.0005;
Scene.add(SunLight);

const RimLight = new THREE.DirectionalLight(0x8ec5ff, 0.75);
RimLight.position.set(-48, 24, -36);
Scene.add(RimLight);

// Dynamic interior cargo bay tactical beacon light (green = DROP / red = STANDBY)
const CargoBayLight = new THREE.PointLight(0x22ff66, 5.5, 18, 1.3);
CargoBayLight.position.set(-2.0, 4.2, 0.0);
CargoBayLight.visible = false;

const CargoLampLight = new THREE.PointLight(0xfff0d4, 3.5, 22, 1.2);
CargoLampLight.position.set(3.5, 4.3, 0.0);
CargoLampLight.visible = false;

//-- Environments: High-Altitude Sky-Drop, Military Airbase Runway, CAD Hangar -------------------------------------------------------------
const EnvGroups = {
    skydrop: new THREE.Group(),
    runway: new THREE.Group(),
    hangar: new THREE.Group(),
};
Object.values(EnvGroups).forEach((G) => Scene.add(G));

// 1. High-Altitude Sky-Drop Environment (scrolling cumulus cloud deck + rushing wind streaks!)
const CloudDeck = [];
const WindStreaks = [];
function BuildSkyDropEnv() {
    const Group = EnvGroups.skydrop;

    // Sky horizon dome
    const DomeGeo = new THREE.SphereGeometry(620, 32, 20);
    const DomeMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
            uTop: { value: new THREE.Color(0x163864) },
            uMid: { value: new THREE.Color(0x5d94c7) },
            uBot: { value: new THREE.Color(0xcde2f3) },
        },
        vertexShader: `
            varying vec3 vPos;
            void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: `
            uniform vec3 uTop, uMid, uBot;
            varying vec3 vPos;
            void main() {
                float h = normalize(vPos).y;
                vec3 col = h >= 0.0 ? mix(uMid, uTop, pow(clamp(h, 0.0, 1.0), 0.65))
                                    : mix(uMid, uBot, clamp(-h * 2.5, 0.0, 1.0));
                gl_FragColor = vec4(col, 1.0);
            }
        `,
    });
    Group.add(new THREE.Mesh(DomeGeo, DomeMat));

    // Distant sunlit ocean/terrain haze sheet far below
    const SeaMat = new THREE.MeshBasicMaterial({ color: 0x6c96bd });
    const Sea = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), SeaMat);
    Sea.rotation.x = -Math.PI / 2;
    Sea.position.y = -110;
    Group.add(Sea);

    // Smooth volumetric sunlit cumulus clouds drifting aft (-X) below the plane
    const CloudMat = new THREE.MeshStandardMaterial({ color: 0xf6f9fd, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.35 });
    const PuffGeo = new THREE.IcosahedronGeometry(1.0, 3);
    for (let I = 0; I < 44; I++) {
        const Cluster = new THREE.Group();
        const Puffs = 3 + (I % 4);
        for (let P = 0; P < Puffs; P++) {
            const Puff = new THREE.Mesh(PuffGeo, CloudMat);
            const R = 6.5 + ((I * 17 + P * 11) % 10);
            Puff.scale.set(R * 1.65, R * 0.62, R * 1.25);
            Puff.position.set((P - 1.5) * 9.5, (P % 2) * 2.4, ((P * 7) % 5 - 2) * 5.0);
            Cluster.add(Puff);
        }
        Cluster.position.set(
            (Math.random() - 0.5) * 520,
            -26 - Math.random() * 58,
            (Math.random() - 0.5) * 380
        );
        Cluster.userData.Speed = 24 + Math.random() * 20;
        Group.add(Cluster);
        CloudDeck.push(Cluster);
    }

    // High-speed slipstream wind streaks rushing aft past the fuselage & open cargo ramp
    const StreakGeo = new THREE.BoxGeometry(4.5, 0.035, 0.035);
    const StreakMat = new THREE.MeshBasicMaterial({ color: 0xe6f4ff, transparent: true, opacity: 0.34 });
    for (let I = 0; I < 48; I++) {
        const Streak = new THREE.Mesh(StreakGeo, StreakMat);
        Streak.position.set(
            (Math.random() - 0.5) * 110,
            -6 + Math.random() * 24,
            (Math.random() - 0.5) * 55
        );
        Streak.userData.Speed = 68 + Math.random() * 35;
        Group.add(Streak);
        WindStreaks.push(Streak);
    }
}

// 2. Military Airbase Runway Environment (aircraft wheels seated cleanly at Y = 0.000!)
function BuildRunwayEnv() {
    const Group = EnvGroups.runway;

    // Vast airbase grass infield
    const Grass = new THREE.Mesh(
        new THREE.PlaneGeometry(900, 900),
        new THREE.MeshStandardMaterial({ color: 0x526348, roughness: 0.95 })
    );
    Grass.rotation.x = -Math.PI / 2;
    Grass.position.y = -0.04;
    Grass.receiveShadow = true;
    Group.add(Grass);

    // Asphalt military runway strip (exact Y = 0.000 surface!)
    const Runway = new THREE.Mesh(
        new THREE.PlaneGeometry(420, 52),
        new THREE.MeshStandardMaterial({ color: 0x353941, roughness: 0.88, metalness: 0.04 })
    );
    Runway.rotation.x = -Math.PI / 2;
    Runway.position.y = 0.0;
    Runway.receiveShadow = true;
    Group.add(Runway);

    // Concrete ramp apron & blast pads
    const Apron = new THREE.Mesh(
        new THREE.PlaneGeometry(92, 68),
        new THREE.MeshStandardMaterial({ color: 0x676b70, roughness: 0.86 })
    );
    Apron.rotation.x = -Math.PI / 2;
    Apron.position.set(0, -0.015, -56);
    Apron.receiveShadow = true;
    Group.add(Apron);

    // Crisp painted white centerline dashes + edge stripes + threshold piano keys
    const PaintWhite = new THREE.MeshBasicMaterial({ color: 0xeff3f7 });
    const PaintYellow = new THREE.MeshBasicMaterial({ color: 0xe6b52c });

    for (let X = -180; X <= 180; X += 18) {
        const Dash = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 0.72), PaintWhite);
        Dash.rotation.x = -Math.PI / 2;
        Dash.position.set(X, 0.012, 0);
        Group.add(Dash);
    }
    for (const Side of [-1, 1]) {
        const Edge = new THREE.Mesh(new THREE.PlaneGeometry(410, 0.55), PaintWhite);
        Edge.rotation.x = -Math.PI / 2;
        Edge.position.set(0, 0.012, Side * 23.8);
        Group.add(Edge);

        // Glowing taxiway/runway edge beacon markers
        const LampMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const PostMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.7 });
        for (let X = -150; X <= 150; X += 30) {
            const Post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.45, 8), PostMat);
            Post.position.set(X, 0.225, Side * 26.8);
            Group.add(Post);
            const Bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), LampMat);
            Bulb.position.set(X, 0.50, Side * 26.8);
            Group.add(Bulb);
        }
    }
    // Yellow ground vehicle staging lane behind rear ramp
    const GuideLine = new THREE.Mesh(new THREE.PlaneGeometry(48, 0.28), PaintYellow);
    GuideLine.rotation.x = -Math.PI / 2;
    GuideLine.position.set(-22, 0.014, 0);
    Group.add(GuideLine);

    // Threshold piano keys
    for (const EndX of [-192, 192]) {
        for (let K = -5; K <= 5; K++) {
            if (K === 0) continue;
            const Key = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.5), PaintWhite);
            Key.rotation.x = -Math.PI / 2;
            Key.position.set(EndX, 0.012, K * 3.8);
            Group.add(Key);
        }
    }
}

// 3. CAD Hangar Studio Environment
function BuildHangarEnv() {
    const Group = EnvGroups.hangar;
    const Floor = new THREE.Mesh(
        new THREE.PlaneGeometry(340, 340),
        new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: 0.82, metalness: 0.10 })
    );
    Floor.rotation.x = -Math.PI / 2;
    Floor.position.y = 0.0;
    Floor.receiveShadow = true;
    Group.add(Floor);

    const Grid = new THREE.GridHelper(160, 80, 0x3b82f6, 0x263449);
    Grid.position.y = 0.012;
    Group.add(Grid);
}

BuildSkyDropEnv();
BuildRunwayEnv();
BuildHangarEnv();

//-- Aircraft Root & Rig Runtime State -----------------------------------------------------------------------------------------------------
const AircraftStage = new THREE.Group();
Scene.add(AircraftStage);
AircraftStage.add(CargoBayLight);
AircraftStage.add(CargoLampLight);

const Liveries = [
    { Name: 'Factory', Color: null, Hex: 'linear-gradient(135deg,#8b95a1,#4b5842)' },
    { Name: 'Air Mobility Grey', Color: 0x7c8691, Hex: '#7c8691' },
    { Name: 'Olive Tactical', Color: 0x4b5842, Hex: '#4b5842' },
    { Name: 'Stealth Charcoal', Color: 0x3e4551, Hex: '#3e4551' },
    { Name: 'Arctic White', Color: 0xdce3ec, Hex: '#dce3ec' },
    { Name: 'Desert Tan', Color: 0xb99d73, Hex: '#b99d73' },
    { Name: 'Red-Tail Silver', Color: 0xc9d1da, Hex: '#c9d1da' },
];

const State = {
    Manifest: null,
    SelectedName: 'TacticalJetTransport',
    ViewMode: 'solo',          // 'solo' | 'squadron'
    EnvMode: 'skydrop',        // 'skydrop' | 'runway' | 'hangar'
    RampMode: 'airdrop',       // 'closed' | 'airdrop' | 'ground' | 'auto' | 'manual'
    RampPercent: 53,           // 0..100 maps to 0°..38°
    CurrentRampDeg: 20,
    TargetRampDeg: 20,
    CurrentDoorDeg: 48,
    TargetDoorDeg: 48,
    JumpGreen: true,
    Rpm: 0.75,
    SpecialRigOpen: false,
    CurrentSpecialDeg: 0,
    Wireframe: false,
    LiveryIdx: 0,
    ActiveRigs: [],            // Array of { Links, MeshMaterials, HullMaterials, Entry }
    CamTargetPos: null,
    CamTargetLook: null,
    CamLerp: 0,
    ActiveCam: 'hero',
};

//-- Rig Inspector & Flat-Colour Livery Skinning -------------------------------------------------------------------------------------------
function ExtractRig(Root, Entry) {
    const Links = new Map();
    const HullMaterials = [];
    const AllMaterials = [];
    const JumpGreenMats = [];
    const JumpRedMats = [];

    Root.traverse((Obj) => {
        if (Obj.userData && Obj.userData.Link) {
            Links.set(Obj.userData.Link, Obj);
        }
        if (Obj.isMesh) {
            Obj.castShadow = true;
            Obj.receiveShadow = true;
            const Mats = Array.isArray(Obj.material) ? Obj.material : [Obj.material];
            Mats.forEach((Mat) => {
                if (!Mat) return;
                // Ensure flat-colour crisp AAA aesthetic without washing out normals
                if (!Mat.userData._Cloned) {
                    const Cloned = Mat.clone();
                    Cloned.userData._Cloned = true;
                    Cloned.userData._OrigColor = Cloned.color ? Cloned.color.clone() : null;
                    Cloned.userData._OrigEmissive = Cloned.emissive ? Cloned.emissive.clone() : null;
                    if ('envMapIntensity' in Cloned) {
                        const Nm = (Cloned.name || '').toLowerCase();
                        Cloned.envMapIntensity = (Nm.includes('glass') || Nm.includes('gold') || Nm.includes('metal')) ? 1.45 : 0.72;
                    }
                    Obj.material = Cloned;
                    Mat = Cloned;
                }
                AllMaterials.push(Mat);
                const N = (Mat.name || '').toLowerCase();
                if (N.includes('miltacticalgrey') || N.includes('milolivedrab') || N.includes('milstealthgrey') ||
                    N.includes('airframe') || N.includes('navy') || N.includes('camo') || N.includes('naturalmetal')) {
                    HullMaterials.push(Mat);
                }
                if (N.includes('miljumpgreen')) JumpGreenMats.push(Mat);
                if (N.includes('miljumpred')) JumpRedMats.push(Mat);
            });
        }
    });
    return { Root, Entry, Links, HullMaterials, AllMaterials, JumpGreenMats, JumpRedMats };
}

function ApplyLiveryAndWireframe() {
    const Liv = Liveries[State.LiveryIdx];
    State.ActiveRigs.forEach((Rig) => {
        Rig.AllMaterials.forEach((M) => { M.wireframe = State.Wireframe; });
        Rig.HullMaterials.forEach((M) => {
            if (!M.color) return;
            if (Liv.Color === null && M.userData._OrigColor) {
                M.color.copy(M.userData._OrigColor);
            } else if (Liv.Color !== null) {
                M.color.setHex(Liv.Color);
            }
        });
    });
}

function UpdateJumpBeaconVisuals() {
    const HasCargo = State.ActiveRigs.some((R) => R.Links.has('CargoRamp'));
    CargoBayLight.visible = HasCargo;
    CargoLampLight.visible = HasCargo;
    CargoBayLight.color.setHex(State.JumpGreen ? 0x22ff66 : 0xff3333);
    CargoBayLight.intensity = State.JumpGreen ? 6.5 : 5.5;

    State.ActiveRigs.forEach((Rig) => {
        Rig.JumpGreenMats.forEach((M) => {
            if (M.emissive) {
                M.emissive.setHex(State.JumpGreen ? 0x22ff66 : 0x051a0a);
                M.emissiveIntensity = State.JumpGreen ? 1.8 : 0.15;
            }
        });
        Rig.JumpRedMats.forEach((M) => {
            if (M.emissive) {
                M.emissive.setHex(!State.JumpGreen ? 0xff3333 : 0x1a0505);
                M.emissiveIntensity = !State.JumpGreen ? 1.8 : 0.15;
            }
        });
    });
}

//-- Environment Switching -----------------------------------------------------------------------------------------------------------------
function SetEnvironment(Mode) {
    State.EnvMode = Mode;
    EnvGroups.skydrop.visible = Mode === 'skydrop';
    EnvGroups.runway.visible = Mode === 'runway';
    EnvGroups.hangar.visible = Mode === 'hangar';

    if (Mode === 'skydrop') {
        Scene.background = new THREE.Color(0x5b89b8);
        Scene.fog = new THREE.FogExp2(0x7ca6cf, 0.0022);
        SunLight.intensity = 2.45;
        HemiLight.intensity = 1.0;
    } else if (Mode === 'runway') {
        Scene.background = new THREE.Color(0x9dc2e6);
        Scene.fog = new THREE.FogExp2(0xadcbe6, 0.0026);
        SunLight.intensity = 2.35;
        HemiLight.intensity = 0.92;
    } else {
        Scene.background = new THREE.Color(0x131a26);
        Scene.fog = new THREE.FogExp2(0x131a26, 0.0042);
        SunLight.intensity = 2.10;
        HemiLight.intensity = 1.05;
    }

    document.querySelectorAll('#EnvBar .CtrlBtn').forEach((B) => {
        B.classList.toggle('Active', B.dataset.env === Mode);
    });
}

//-- Camera Presets (Including TRUE Inside Cargo Bay FPS Camera!) --------------------------------------------------------------------------
function GetActiveBounds() {
    const Entry = State.Manifest.Parts.find((P) => P.Name === State.SelectedName) || State.Manifest.Parts[0];
    const [Len, Span, Height] = Entry.ExtentMetres;
    const Radius = Math.max(Len, Span) * 0.62;
    return { Entry, Len, Span, Height, Radius };
}

function GoToCamera(Preset, Immediate = false) {
    State.ActiveCam = Preset;
    const { Entry, Len, Height, Radius } = GetActiveBounds();
    const CenterY = Height * 0.36;
    let Pos = new THREE.Vector3(-Radius * 1.15, CenterY + Radius * 0.42, Radius * 1.05);
    let Look = new THREE.Vector3(0, CenterY, 0);

    if (State.ViewMode === 'squadron') {
        if (Preset === 'interior') {
            Pos.set(5.4, 3.05, 0.0);
            Look.set(-16.0, 2.15, 0.0);
        } else if (Preset === 'rear') {
            Pos.set(-28.0, 4.4, 4.2);
            Look.set(2.0, 3.1, 0.0);
        } else if (Preset === 'top') {
            Pos.set(-6.0, 68.0, 0.1);
            Look.set(0, 3.0, 0);
        } else {
            Pos.set(-48.0, 18.0, 42.0);
            Look.set(2.0, 4.0, 0.0);
        }
    } else if (Preset === 'interior' && Entry.HasCargoRamp) {
        // TRUE First-Person Camera INSIDE the hollow vehicle cargo bay looking straight out the open rear ramp!!
        const IsJet = Entry.Name === 'TacticalJetTransport';
        Pos.set(IsJet ? 5.8 : 4.6, IsJet ? 3.15 : 2.95, 0.0);
        Look.set(-16.5, IsJet ? 2.15 : 2.00, 0.0);
    } else if (Preset === 'rear') {
        const RearDist = Entry.HasCargoRamp ? Len * 0.66 : Len * 1.15;
        Pos.set(-RearDist, Entry.HasCargoRamp ? 3.9 : Height * 0.85, Entry.HasCargoRamp ? 3.2 : Len * 0.25);
        Look.set(Entry.HasCargoRamp ? 1.5 : 0.0, Entry.HasCargoRamp ? 2.9 : CenterY, 0.0);
    } else if (Preset === 'side') {
        Pos.set(0.0, CenterY + Height * 0.15, Radius * 1.52);
        Look.set(0.0, CenterY, 0.0);
    } else if (Preset === 'top') {
        Pos.set(0.0, Radius * 1.85, 0.1);
        Look.set(0.0, CenterY, 0.0);
    } else if (Preset === 'nose') {
        Pos.set(Radius * 1.12, Math.max(2.2, Height * 0.30), Radius * 0.72);
        Look.set(0.0, CenterY, 0.0);
    } else {
        // Hero 3/4 (shows rear ramp or fighter nose cleanly!)
        if (Entry.HasCargoRamp) {
            Pos.set(-Radius * 1.05, CenterY + Radius * 0.36, Radius * 0.96);
        } else {
            Pos.set(Radius * 0.95, CenterY + Radius * 0.34, Radius * 0.92);
        }
        Look.set(0.0, CenterY, 0.0);
    }

    if (Immediate) {
        Camera.position.copy(Pos);
        Controls.target.copy(Look);
        State.CamTargetPos = null;
        State.CamTargetLook = null;
    } else {
        State.CamTargetPos = Pos;
        State.CamTargetLook = Look;
        State.CamLerp = 1.0;
    }

    document.querySelectorAll('#CameraBar .CamBtn').forEach((B) => {
        B.classList.toggle('Active', B.dataset.cam === Preset);
    });
}

// Cancel smooth camera transition when user grabs OrbitControls manually
Controls.addEventListener('start', () => {
    State.CamTargetPos = null;
    State.CamTargetLook = null;
});

//-- Ramp Mode Logic -----------------------------------------------------------------------------------------------------------------------
function SetRampMode(Mode) {
    State.RampMode = Mode;
    if (Mode === 'closed') {
        State.TargetRampDeg = 0;
        State.TargetDoorDeg = 0;
        State.RampPercent = 0;
        State.JumpGreen = false;
    } else if (Mode === 'airdrop') {
        State.TargetRampDeg = 20;
        State.TargetDoorDeg = 48;
        State.RampPercent = 53;
        State.JumpGreen = true;
    } else if (Mode === 'ground') {
        State.TargetRampDeg = 38;
        State.TargetDoorDeg = 48;
        State.RampPercent = 100;
        State.JumpGreen = true;
        // Automatically switch to Airbase Runway if user clicks Ground Drive-In while mid-air so they see ramp touch tarmac!
        if (State.EnvMode === 'skydrop') SetEnvironment('runway');
    }

    document.getElementById('RampSlider').value = String(State.RampPercent);
    document.getElementById('RampPctLabel').textContent = `${State.RampPercent}%`;
    document.querySelectorAll('#RampModeBar .CtrlBtn').forEach((B) => {
        B.classList.toggle('WarnActive', B.dataset.ramp === Mode);
    });
    SyncBeaconButtons();
    UpdateJumpBeaconVisuals();
}

function SyncBeaconButtons() {
    document.getElementById('BeaconRedBtn').classList.toggle('Active', !State.JumpGreen);
    document.getElementById('BeaconGreenBtn').classList.toggle('Active', State.JumpGreen);
}

//-- Load Selected Aircraft or Sky-Drop Escort Squadron ------------------------------------------------------------------------------------
async function LoadSelection(Name, ViewMode = State.ViewMode) {
    State.SelectedName = Name;
    State.ViewMode = ViewMode;

    StatusBanner.textContent = ViewMode === 'squadron'
        ? 'Assembling Sky-Drop Escort Squadron (4 aircraft)…'
        : `Loading ${Name} SolidArc mesh…`;
    StatusBanner.classList.remove('Hidden');

    // Clear existing aircraft children (keep dynamic bay lights!)
    for (let I = AircraftStage.children.length - 1; I >= 0; I--) {
        const Child = AircraftStage.children[I];
        if (Child !== CargoBayLight && Child !== CargoLampLight) {
            AircraftStage.remove(Child);
        }
    }
    State.ActiveRigs = [];

    try {
        if (ViewMode === 'squadron') {
            const Formation = [
                { Name: 'TacticalJetTransport', Pos: [0, 0, 0] },
                { Name: 'StealthAirSuperiorityJet', Pos: [-10, 4.5, 29] },
                { Name: 'MustangBubbleFighter', Pos: [-8, 3.8, -28] },
                { Name: 'InlineFighter', Pos: [-21, 7.2, -37] },
            ];
            for (const Slot of Formation) {
                const Entry = State.Manifest.Parts.find((P) => P.Name === Slot.Name);
                if (!Entry) continue;
                const Gltf = await LoadGlbWithRetry(`/${Entry.Mesh}?${AssetVersion}`);
                const Instance = Gltf.scene.clone(true);
                Instance.position.set(Slot.Pos[0], Slot.Pos[1], Slot.Pos[2]);
                AircraftStage.add(Instance);
                State.ActiveRigs.push(ExtractRig(Instance, Entry));
            }
            if (State.EnvMode !== 'skydrop') SetEnvironment('skydrop');
        } else {
            const Entry = State.Manifest.Parts.find((P) => P.Name === Name) || State.Manifest.Parts[0];
            const Gltf = await LoadGlbWithRetry(`/${Entry.Mesh}?${AssetVersion}`);
            const Instance = Gltf.scene.clone(true);
            AircraftStage.add(Instance);
            State.ActiveRigs.push(ExtractRig(Instance, Entry));

            // Tighten directional shadow frustum cleanly around the selected aircraft for ultra-crisp self-shadowing!
            const Extent = Math.max(Entry.ExtentMetres[0], Entry.ExtentMetres[1]) * 0.72 + 4.0;
            SunLight.shadow.camera.left = -Extent;
            SunLight.shadow.camera.right = Extent;
            SunLight.shadow.camera.top = Extent;
            SunLight.shadow.camera.bottom = -Extent;
            SunLight.shadow.camera.updateProjectionMatrix();
        }

        UpdateHudForSelection();
        ApplyLiveryAndWireframe();
        UpdateJumpBeaconVisuals();
        GoToCamera(State.ActiveCam === 'interior' && !HasSelectedCargoBay() ? 'hero' : State.ActiveCam);
    } catch (Err) {
        StatusBanner.textContent = `Load error: ${Err.message}`;
        return;
    }

    StatusBanner.classList.add('Hidden');
}

function HasSelectedCargoBay() {
    if (State.ViewMode === 'squadron') return true;
    const Entry = State.Manifest?.Parts.find((P) => P.Name === State.SelectedName);
    return Boolean(Entry && Entry.HasCargoRamp);
}

function UpdateHudForSelection() {
    const Entry = State.Manifest.Parts.find((P) => P.Name === State.SelectedName) || State.Manifest.Parts[0];
    const IsSquadron = State.ViewMode === 'squadron';

    document.getElementById('SpecTitle').textContent = IsSquadron
        ? 'Frontier Tactical Sky-Drop Escort Squadron'
        : Entry.Title;
    document.getElementById('SpecCategory').textContent = IsSquadron ? '4-Aircraft Formation' : Entry.Category;
    document.getElementById('SpecDesc').textContent = IsSquadron
        ? 'C-17 class sky-drop vehicle transport with animated rear drop ramp escorted in high-altitude echelon by Stealth F-22, P-51D Mustang & Spitfire.'
        : Entry.Description;

    const [L, W, H] = Entry.ExtentMetres;
    const BayText = Entry.Name === 'TacticalJetTransport'
        ? '<span>Hollow Vehicle Bay <b>4.4 × 3.7 × 16.8 m</b></span>'
        : Entry.Name === 'TacticalTurbopropAirlifter'
            ? '<span>Hollow Vehicle Bay <b>4.1 × 3.4 × 14.6 m</b></span>'
            : '';

    document.getElementById('SpecMetrics').innerHTML = `
        <span>CAD Bodies <b>${Entry.Bodies}</b></span>
        <span>Triangles <b>${Entry.Triangles.toLocaleString()}</b></span>
        <span>Dimensions <b>${L.toFixed(1)} × ${W.toFixed(1)} × ${H.toFixed(1)} m</b></span>
        <span>Rigged Links <b>${Entry.Links.length}</b></span>
        ${BayText}
    `;

    // Show/highlight Rear Ramp Controls & Inside Cargo Bay button
    const HasBay = HasSelectedCargoBay();
    document.getElementById('RampSection').style.display = HasBay ? 'flex' : 'none';
    const IntBtn = document.querySelector('[data-cam="interior"]');
    if (IntBtn) IntBtn.style.display = HasBay ? 'inline-block' : 'none';

    // Update download links
    document.getElementById('DlGlb').href = '/' + Entry.Mesh;
    document.getElementById('DlObj').href = '/' + Entry.Wavefront;
    document.getElementById('DlSolidArc').href = '/' + Entry.Document;

    // Highlight active aircraft button
    document.querySelectorAll('.AircraftBtn').forEach((B) => {
        B.classList.toggle('Active', B.dataset.name === Entry.Name);
    });
    document.querySelectorAll('#ViewModeBar .CtrlBtn').forEach((B) => {
        B.classList.toggle('Active', B.dataset.view === State.ViewMode);
    });
}

//-- Build Sidebar Buttons & Event Bindings ------------------------------------------------------------------------------------------------
function PopulateUi(Manifest) {
    const ModernList = document.getElementById('ModernList');
    const WwiiList = document.getElementById('WwiiList');
    ModernList.innerHTML = '';
    WwiiList.innerHTML = '';

    const ShortBadges = {
        TacticalJetTransport: 'C-17 · Ramp',
        TacticalTurbopropAirlifter: 'A400M · Ramp',
        StealthAirSuperiorityJet: 'F-22 Stealth',
        MustangBubbleFighter: 'P-51D Red-Tail',
        InlineFighter: 'Spitfire Mk',
        CarrierFighter: 'F4U Fold-Wing',
        TwinBoomFighter: 'P-38 Twin-Boom',
    };

    Manifest.Parts.forEach((Part) => {
        const Btn = document.createElement('button');
        Btn.className = 'CtrlBtn AircraftBtn';
        Btn.dataset.name = Part.Name;
        const Label = Part.Name.replace(/([A-Z])/g, ' $1').trim();
        Btn.innerHTML = `<span>${Label}</span><span class="SubBadge">${ShortBadges[Part.Name] || Part.Category}</span>`;
        Btn.addEventListener('click', () => {
            State.ViewMode = 'solo';
            LoadSelection(Part.Name, 'solo');
        });
        if (Part.Category.startsWith('Modern')) ModernList.appendChild(Btn);
        else WwiiList.appendChild(Btn);
    });

    // Liveries
    const SwatchHost = document.getElementById('LiverySwatches');
    SwatchHost.innerHTML = '';
    Liveries.forEach((Liv, Idx) => {
        const Sw = document.createElement('button');
        Sw.className = 'Swatch' + (Idx === 0 ? ' Active' : '');
        Sw.title = Liv.Name;
        Sw.style.background = Liv.Hex;
        Sw.addEventListener('click', () => {
            State.LiveryIdx = Idx;
            document.getElementById('LiveryLabel').textContent = Liv.Name;
            SwatchHost.querySelectorAll('.Swatch').forEach((S, I) => S.classList.toggle('Active', I === Idx));
            ApplyLiveryAndWireframe();
        });
        SwatchHost.appendChild(Sw);
    });

    // Environment buttons
    document.querySelectorAll('#EnvBar .CtrlBtn').forEach((Btn) => {
        Btn.addEventListener('click', () => SetEnvironment(Btn.dataset.env));
    });

    // Camera buttons
    document.querySelectorAll('#CameraBar .CamBtn').forEach((Btn) => {
        Btn.addEventListener('click', () => GoToCamera(Btn.dataset.cam));
    });

    // Ramp preset buttons
    document.querySelectorAll('#RampModeBar .CtrlBtn').forEach((Btn) => {
        Btn.addEventListener('click', () => SetRampMode(Btn.dataset.ramp));
    });

    // Manual ramp slider (0..100 -> 0°..38° ramp, 0°..48° upper door!)
    const RampSlider = document.getElementById('RampSlider');
    RampSlider.addEventListener('input', () => {
        const Pct = Number(RampSlider.value);
        State.RampMode = 'manual';
        State.RampPercent = Pct;
        State.TargetRampDeg = (Pct / 100) * 38.0;
        State.TargetDoorDeg = Math.min(48.0, (Pct / 53) * 48.0);
        document.getElementById('RampPctLabel').textContent = `${Pct}%`;
        document.querySelectorAll('#RampModeBar .CtrlBtn').forEach((B) => B.classList.remove('WarnActive'));
    });

    // Jump beacons
    document.getElementById('BeaconRedBtn').addEventListener('click', () => {
        State.JumpGreen = false;
        SyncBeaconButtons();
        UpdateJumpBeaconVisuals();
    });
    document.getElementById('BeaconGreenBtn').addEventListener('click', () => {
        State.JumpGreen = true;
        SyncBeaconButtons();
        UpdateJumpBeaconVisuals();
    });

    // View mode (Solo / Squadron)
    document.querySelectorAll('#ViewModeBar .CtrlBtn').forEach((Btn) => {
        Btn.addEventListener('click', () => LoadSelection(State.SelectedName, Btn.dataset.view));
    });

    // RPM Slider
    const RpmSlider = document.getElementById('RpmSlider');
    RpmSlider.addEventListener('input', () => {
        const Pct = Number(RpmSlider.value);
        State.Rpm = Pct / 100;
        document.getElementById('RpmLabel').textContent = `${Pct}%`;
    });

    // Special Rig toggle (F-22 Weapons Bay / F4U Corsair Folding Wings / Cargo Ramp quick flip)
    document.getElementById('SpecialRigBtn').addEventListener('click', (E) => {
        if (HasSelectedCargoBay()) {
            SetRampMode(State.TargetRampDeg > 5 ? 'closed' : 'airdrop');
            return;
        }
        State.SpecialRigOpen = !State.SpecialRigOpen;
        E.currentTarget.classList.toggle('Active', State.SpecialRigOpen);
    });

    // Wireframe toggle
    document.getElementById('WireframeBtn').addEventListener('click', (E) => {
        State.Wireframe = !State.Wireframe;
        E.currentTarget.classList.toggle('Active', State.Wireframe);
        ApplyLiveryAndWireframe();
    });
}

//-- Main Animation Loop -------------------------------------------------------------------------------------------------------------------
const Clock = new THREE.Clock();
let SimTime = 0;

function Animate() {
    requestAnimationFrame(Animate);
    const Dt = Math.min(Clock.getDelta(), 0.05);
    SimTime += Dt;

    // 1. Auto-Cycle Rear Cargo Ramp when enabled
    if (State.RampMode === 'auto') {
        const Phase = 0.5 - 0.5 * Math.cos(SimTime * 0.85);
        State.TargetRampDeg = Phase * 24.0;
        State.TargetDoorDeg = Math.min(48.0, Phase * 60.0);
        const Pct = Math.round((State.TargetRampDeg / 38.0) * 100);
        document.getElementById('RampSlider').value = String(Pct);
        document.getElementById('RampPctLabel').textContent = `${Pct}%`;
    }

    // Smooth hydraulic interpolation for ramp & upper door
    const Smooth = 1.0 - Math.exp(-Dt * 4.2);
    State.CurrentRampDeg += (State.TargetRampDeg - State.CurrentRampDeg) * Smooth;
    State.CurrentDoorDeg += (State.TargetDoorDeg - State.CurrentDoorDeg) * Smooth;

    const TargetSpecial = State.SpecialRigOpen ? 1.0 : 0.0;
    State.CurrentSpecialDeg += (TargetSpecial - State.CurrentSpecialDeg) * Smooth;

    // Readout label
    const Readout = document.getElementById('RampAngleReadout');
    if (Readout) {
        if (State.CurrentRampDeg < 1.5) Readout.textContent = 'CLOSED 0°';
        else if (State.CurrentRampDeg < 28) Readout.textContent = `AIR-DROP ${Math.round(State.CurrentRampDeg)}°`;
        else Readout.textContent = `DRIVE-IN ${Math.round(State.CurrentRampDeg)}°`;
    }

    // 2. Apply real-time SolidArc joint transforms across all loaded aircraft!
    const SpinSpeed = State.Rpm * 28.0;
    const RampRad = THREE.MathUtils.degToRad(State.CurrentRampDeg);
    const DoorRad = THREE.MathUtils.degToRad(State.CurrentDoorDeg);

    State.ActiveRigs.forEach((Rig) => {
        Rig.Links.forEach((Node, LinkName) => {
            if (LinkName === 'CargoRamp') {
                // SolidArc +Y axis -> glTF -Z axis, so +Z rotation lowers the aft ramp cleanly!
                Node.rotation.z = RampRad;
            } else if (LinkName === 'CargoDoorUpper') {
                // Positive glTF +Z rotation swings the upper clamshell door UPWARD into the rear tail cone!
                Node.rotation.z = DoorRad;
            } else if (LinkName.startsWith('Engine') || LinkName.startsWith('Prop')) {
                // Spin 4 turbofans / 4×6-blade turboprops / WWII fighter propellers around longitudinal +X axis!
                Node.rotation.x += Dt * SpinSpeed;
            } else if (LinkName === 'WeaponsBayL') {
                Node.rotation.x = THREE.MathUtils.degToRad(State.CurrentSpecialDeg * 88.0);
            } else if (LinkName === 'WeaponsBayR') {
                Node.rotation.x = THREE.MathUtils.degToRad(-State.CurrentSpecialDeg * 88.0);
            } else if (LinkName === 'Wing.Port' && Rig.Entry.Name === 'CarrierFighter') {
                Node.rotation.x = THREE.MathUtils.degToRad(-State.CurrentSpecialDeg * 105.0);
            } else if (LinkName === 'Wing.Starboard' && Rig.Entry.Name === 'CarrierFighter') {
                Node.rotation.x = THREE.MathUtils.degToRad(State.CurrentSpecialDeg * 105.0);
            } else if (LinkName === 'Tailhook') {
                Node.rotation.z = THREE.MathUtils.degToRad(State.CurrentSpecialDeg * 42.0);
            } else if (LinkName.startsWith('Aileron') || LinkName.startsWith('Elevator') || LinkName === 'Rudder') {
                const Sway = Math.sin(SimTime * 1.4) * 0.08 * State.Rpm;
                if (LinkName === 'Rudder') Node.rotation.y = Sway;
                else Node.rotation.z = Sway;
            }
        });
    });

    // 3. High-altitude Sky-Drop flight motion & scrolling clouds/slipstream
    if (State.EnvMode === 'skydrop') {
        const FloatScale = State.ActiveCam === 'interior' ? 0.12 : 1.0;
        AircraftStage.position.y = Math.sin(SimTime * 0.9) * 0.28 * FloatScale;
        AircraftStage.rotation.x = Math.sin(SimTime * 0.55) * 0.025 * FloatScale;
        AircraftStage.rotation.z = Math.cos(SimTime * 0.72) * 0.012 * FloatScale;

        CloudDeck.forEach((C) => {
            C.position.x -= C.userData.Speed * Dt;
            if (C.position.x < -280) C.position.x = 280;
        });
        WindStreaks.forEach((S) => {
            S.position.x -= S.userData.Speed * Dt;
            if (S.position.x < -60) S.position.x = 60;
        });
    } else {
        // Seated dead-level at Y = 0.000 on runway or hangar floor
        AircraftStage.position.y = 0;
        AircraftStage.rotation.set(0, 0, 0);
    }

    // 4. Smooth Camera Presets
    if (State.CamTargetPos && State.CamTargetLook) {
        const CamAlpha = 1.0 - Math.exp(-Dt * 5.8);
        Camera.position.lerp(State.CamTargetPos, CamAlpha);
        Controls.target.lerp(State.CamTargetLook, CamAlpha);
        if (Camera.position.distanceTo(State.CamTargetPos) < 0.06) {
            State.CamTargetPos = null;
            State.CamTargetLook = null;
        }
    }

    Controls.update();
    Renderer.render(Scene, Camera);
}

window.addEventListener('resize', () => {
    Camera.aspect = window.innerWidth / window.innerHeight;
    Camera.updateProjectionMatrix();
    Renderer.setSize(window.innerWidth, window.innerHeight);
});

//-- Boot ----------------------------------------------------------------------------------------------------------------------------------
async function Boot() {
    try {
        const Manifest = await FetchJsonWithRetry(`/Content/Geometry/Aircraft/AircraftKitManifest.json?${AssetVersion}`);
        State.Manifest = Manifest;
        PopulateUi(Manifest);
        SetEnvironment('skydrop');
        SetRampMode('airdrop');
        await LoadSelection('TacticalJetTransport', 'solo');
        Animate();
    } catch (Err) {
        StatusBanner.textContent = `Boot failed: ${Err.message}`;
    }
}

Boot();
