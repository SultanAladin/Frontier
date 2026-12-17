//==========================================================================================================================================
//                                                        ENVIRONMENTFORGE.JS
//==========================================================================================================================================
// 🧩 Procedural AAA flat-colour 3D environments for Frontier's SolidArc Train Kit:
//      • city   — Ruined overgrown apocalypse metropolis (brutalist ruins, broken viaduct, rubble, creeping moss)
//      • desert — Scorched derailment badlands (sculpted dunes, stepped mesas, wind-blown sand drifts, scrub)
//      • forest — Overgrown reclaimed woodland line (pine/broadleaf canopy, ferns, moss boulders, fallen logs)
//      • studio — Clean CAD inspection turntable with 1 m / 5 m architectural engineering grid

import * as THREE from 'three';

export function CreateSeededRng(Seed) {
    let State = (Seed >>> 0) || 1;
    return () => {
        State = (State + 0x6D2B79F5) >>> 0;
        let T = Math.imul(State ^ (State >>> 15), 1 | State);
        T = (T + Math.imul(T ^ (T >>> 7), 61 | T)) ^ T;
        return ((T ^ (T >>> 14)) >>> 0) / 4294967296;
    };
}

function FlatMat(Color, Roughness = 0.88, Metalness = 0.04, Extra = {}) {
    return new THREE.MeshStandardMaterial({
        color: Color,
        roughness: Roughness,
        metalness: Metalness,
        flatShading: true,
        ...Extra,
    });
}

//------------------------------------------------------------------------------------------------------------------------
//                                               LIGHTING & ATMOSPHERE PRESETS
//------------------------------------------------------------------------------------------------------------------------

export const LightingPresets = {
    golden: {
        name: 'Golden Apocalypse',
        sky: { city: 0x9aa4a8, desert: 0xd9a874, forest: 0x8ea99a, studio: 0x15181e },
        fogDensity: { city: 0.0052, desert: 0.0058, forest: 0.0068, studio: 0.0022 },
        sunColor: 0xffd7a4,
        sunIntensity: 3.1,
        sunPos: [58, 38, 42],
        hemiSky: 0xd2e0ea,
        hemiGround: 0x4c4036,
        hemiIntensity: 1.05,
        headlightsOn: false,
    },
    overcast: {
        name: 'Overcast Ash',
        sky: { city: 0x767c82, desert: 0x9b8b7a, forest: 0x6a7872, studio: 0x181b22 },
        fogDensity: { city: 0.0074, desert: 0.0062, forest: 0.0085, studio: 0.0024 },
        sunColor: 0xdce4ee,
        sunIntensity: 2.0,
        sunPos: [30, 62, 24],
        hemiSky: 0xbac4ce,
        hemiGround: 0x3b3d3e,
        hemiIntensity: 1.35,
        headlightsOn: false,
    },
    noon: {
        name: 'Harsh Sun',
        sky: { city: 0xb4cadc, desert: 0xe6c89a, forest: 0xa4c8c0, studio: 0x1c2028 },
        fogDensity: { city: 0.0036, desert: 0.0042, forest: 0.0052, studio: 0.0018 },
        sunColor: 0xfff5e0,
        sunIntensity: 3.5,
        sunPos: [26, 78, 34],
        hemiSky: 0xddeeff,
        hemiGround: 0x625444,
        hemiIntensity: 1.15,
        headlightsOn: false,
    },
    dusk: {
        name: 'Twilight Searchlight',
        sky: { city: 0x1d2534, desert: 0x2f2428, forest: 0x162426, studio: 0x0d1016 },
        fogDensity: { city: 0.0078, desert: 0.0066, forest: 0.0086, studio: 0.0026 },
        sunColor: 0xff8d5c,
        sunIntensity: 1.15,
        sunPos: [-65, 16, 48],
        hemiSky: 0x4b6285,
        hemiGround: 0x1c1c20,
        hemiIntensity: 0.72,
        headlightsOn: true,
    },
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    BIOME BUILDERS
//------------------------------------------------------------------------------------------------------------------------

export function BuildEnvironment(Biome, Seed = 42) {
    const Group = new THREE.Group();
    Group.name = `Env_${Biome}`;
    const Rng = CreateSeededRng(Seed * 7919 + Biome.length * 313);

    if (Biome === 'city') {
        BuildApocalypseCity(Group, Rng);
    } else if (Biome === 'desert') {
        BuildApocalypseDesert(Group, Rng);
    } else if (Biome === 'forest') {
        BuildOvergrownForest(Group, Rng);
    } else {
        BuildCadStudio(Group);
    }
    return Group;
}

function BuildCadStudio(Group) {
    const Floor = new THREE.Mesh(
        new THREE.CircleGeometry(140, 64),
        new THREE.MeshStandardMaterial({ color: 0x171a20, roughness: 0.86, metalness: 0.08 }),
    );
    Floor.rotation.x = -Math.PI / 2;
    Floor.receiveShadow = true;
    Group.add(Floor);

    const GridFine = new THREE.GridHelper(160, 160, 0x2e3644, 0x222732);
    GridFine.position.y = 0.006;
    Group.add(GridFine);

    const GridMajor = new THREE.GridHelper(160, 32, 0x4f5c70, 0x333c4c);
    GridMajor.position.y = 0.010;
    Group.add(GridMajor);
}

function BuildApocalypseCity(Group, Rng) {
    const MatAsphalt = FlatMat(0x2c2f33, 0.94, 0.02);
    const MatConcrete = FlatMat(0x6d6e69, 0.92, 0.02);
    const MatConcreteDark = FlatMat(0x4b4d4a, 0.94, 0.02);
    const MatConcreteWarm = FlatMat(0x7c7468, 0.91, 0.02);
    const MatWindowDark = FlatMat(0x161a1e, 0.45, 0.20);
    const MatRust = FlatMat(0x5d3826, 0.84, 0.45);
    const MatMoss = FlatMat(0x3a5430, 0.92, 0.00);
    const MatMossLight = FlatMat(0x4f6d3b, 0.92, 0.00);

    // Expansive cracked city ground & flanking boulevards
    const Ground = new THREE.Mesh(new THREE.PlaneGeometry(340, 340, 24, 24), MatAsphalt);
    Ground.rotation.x = -Math.PI / 2;
    Ground.receiveShadow = true;
    Group.add(Ground);

    // Raised concrete sidewalks along both sides of the rail corridor (Z = ±10..15 m)
    for (const Sign of [-1, 1]) {
        const Curb = new THREE.Mesh(new THREE.BoxGeometry(240, 0.32, 5.2), MatConcrete);
        Curb.position.set(0, 0.16, Sign * 12.6);
        Curb.receiveShadow = true;
        Curb.castShadow = true;
        Group.add(Curb);

        // Broken jersey barriers along railway margin
        for (let Bx = -96; Bx <= 96; Bx += 9.5) {
            if (Rng() < 0.24) continue;
            const Barrier = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 0.56), MatConcreteDark);
            Barrier.position.set(Bx + (Rng() - 0.5) * 2.0, 0.42, Sign * (9.2 + (Rng() - 0.5) * 1.4));
            Barrier.rotation.y = (Rng() - 0.5) * 0.48;
            if (Rng() < 0.18) Barrier.rotation.x = (Rng() - 0.5) * 1.2;
            Barrier.castShadow = true;
            Barrier.receiveShadow = true;
            Group.add(Barrier);
        }
    }

    // Ruined concrete brutalist towers & office blocks lining both sides of the urban rail canyon
    const BuildingMats = [MatConcrete, MatConcreteDark, MatConcreteWarm];
    for (const Sign of [-1, 1]) {
        let CursorX = -112;
        while (CursorX < 112) {
            const Width = 11 + Rng() * 13;
            const Depth = 12 + Rng() * 14;
            const Height = 12 + Rng() * 34;
            const MatBody = BuildingMats[Math.floor(Rng() * BuildingMats.length)];
            const CenterX = CursorX + Width * 0.5;
            const CenterZ = Sign * (19 + Depth * 0.5 + Rng() * 12);

            const Tower = new THREE.Group();
            Tower.position.set(CenterX, 0, CenterZ);

            // Main block
            const Shell = new THREE.Mesh(new THREE.BoxGeometry(Width, Height, Depth), MatBody);
            Shell.position.y = Height * 0.5;
            Shell.castShadow = true;
            Shell.receiveShadow = true;
            Tower.add(Shell);

            // Stepped ruined crown / blown-out corner notch
            const CrownH = 2.4 + Rng() * 5.2;
            const Crown = new THREE.Mesh(new THREE.BoxGeometry(Width * 0.58, CrownH, Depth * 0.62), MatConcreteDark);
            Crown.position.set((Rng() - 0.5) * Width * 0.3, Height + CrownH * 0.5 - 0.2, (Rng() - 0.5) * Depth * 0.25);
            Crown.castShadow = true;
            Tower.add(Crown);

            // Recessed blown-out horizontal window ribbons facing the rail corridor
            const Floors = Math.floor(Height / 3.8);
            const FaceZ = -Sign * (Depth * 0.5 + 0.06);
            for (let F = 1; F < Floors; F++) {
                const Strip = new THREE.Mesh(new THREE.BoxGeometry(Width * 0.84, 1.55, 0.16), MatWindowDark);
                Strip.position.set(0, F * 3.8, FaceZ);
                Tower.add(Strip);
                // Concrete floor ledge
                const Ledge = new THREE.Mesh(new THREE.BoxGeometry(Width * 0.92, 0.36, 0.45), MatConcreteDark);
                Ledge.position.set(0, F * 3.8 - 0.96, FaceZ);
                Tower.add(Ledge);
            }

            // Overgrown roof & base moss patches
            const MossBase = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2 + Rng() * 1.8, 0), Rng() > 0.5 ? MatMoss : MatMossLight);
            MossBase.scale.set(1.6, 0.42, 1.2);
            MossBase.position.set((Rng() - 0.5) * Width * 0.5, 0.35, -Sign * (Depth * 0.5 + 1.1));
            Tower.add(MossBase);

            Group.add(Tower);
            CursorX += Width + 3.5 + Rng() * 6.5;
        }
    }

    // Shattered elevated highway viaduct crossing above the rail corridor at X = -34 m
    const ViaductX = -34;
    for (const Pz of [-13.5, 13.5]) {
        const Pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 10.2, 2.4), MatConcreteDark);
        Pier.position.set(ViaductX, 5.1, Pz);
        Pier.castShadow = true;
        Pier.receiveShadow = true;
        Group.add(Pier);
    }
    // Two broken cantilevered bridge deck halves angled down after collapse
    const DeckL = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.35, 15.0), MatConcrete);
    DeckL.position.set(ViaductX, 10.2, -16.5);
    DeckL.rotation.x = 0.08;
    DeckL.castShadow = true;
    DeckL.receiveShadow = true;
    Group.add(DeckL);

    const DeckR = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.35, 13.8), MatConcrete);
    DeckR.position.set(ViaductX, 9.6, 15.8);
    DeckR.rotation.x = -0.14;
    DeckR.castShadow = true;
    DeckR.receiveShadow = true;
    Group.add(DeckR);

    // Tilted urban streetlamps & overhead catenary masts along track edges
    for (let Mx = -80; Mx <= 80; Mx += 20) {
        const Sign = (Math.abs(Mx) / 20) % 2 === 0 ? 1 : -1;
        const Mast = new THREE.Group();
        Mast.position.set(Mx, 0, Sign * 5.8);
        Mast.rotation.z = (Rng() - 0.5) * 0.24;
        Mast.rotation.x = (Rng() - 0.5) * 0.16;
        const Pole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.16, 7.6, 8), MatRust);
        Pole.position.y = 3.8;
        Pole.castShadow = true;
        Mast.add(Pole);
        const Arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 3.6), MatRust);
        Arm.position.set(0, 7.1, -Sign * 1.7);
        Arm.castShadow = true;
        Mast.add(Arm);
        Group.add(Mast);
    }

    // Scattered urban rubble chunks & encroaching wild moss/shrubs breaking through cracked asphalt
    for (let i = 0; i < 95; i++) {
        const Rx = (Rng() - 0.5) * 170;
        const Rz = (Rng() < 0.5 ? -1 : 1) * (3.6 + Rng() * 14.0);
        if (Rng() < 0.55) {
            const Slab = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + Rng() * 0.95, 0), Rng() > 0.4 ? MatConcrete : MatConcreteDark);
            Slab.scale.set(1.4, 0.45 + Rng() * 0.4, 1.1);
            Slab.position.set(Rx, 0.18, Rz);
            Slab.rotation.set(Rng() * 2, Rng() * 3, Rng() * 2);
            Slab.castShadow = true;
            Slab.receiveShadow = true;
            Group.add(Slab);
        } else {
            const Shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 + Rng() * 1.05, 0), Rng() > 0.45 ? MatMoss : MatMossLight);
            Shrub.scale.set(1.3, 0.58 + Rng() * 0.4, 1.2);
            Shrub.position.set(Rx, 0.28, Rz);
            Shrub.castShadow = true;
            Group.add(Shrub);
        }
    }
}

function BuildApocalypseDesert(Group, Rng) {
    const MatSand = FlatMat(0xc7925c, 0.95, 0.00);
    const MatSandDark = FlatMat(0xa56d42, 0.95, 0.00);
    const MatMesa = FlatMat(0x8c5234, 0.92, 0.00);
    const MatScrub = FlatMat(0x6d6a3d, 0.94, 0.00);
    const MatRust = FlatMat(0x623722, 0.86, 0.40);

    // Sculpted rolling sand dunes with a carved flat railway trough along Z ≈ 0
    const Geo = new THREE.PlaneGeometry(360, 360, 84, 84);
    Geo.rotateX(-Math.PI / 2);
    const Pos = Geo.attributes.position;
    for (let i = 0; i < Pos.count; i++) {
        const X = Pos.getX(i);
        const Z = Pos.getZ(i);
        const CorridorFade = Math.min(1.0, Math.max(0.0, (Math.abs(Z) - 4.2) / 14.0));
        const Dune = (Math.sin(X * 0.042 + Z * 0.025) * 2.4 + Math.cos(Z * 0.055 - X * 0.018) * 1.8 + Math.sin(X * 0.09) * 0.65);
        const Drift = Math.max(0, Math.sin(X * 0.11 + 1.2) * 0.34) * (1.0 - CorridorFade) * 0.55;
        Pos.setY(i, Math.max(-0.08, Dune * CorridorFade * CorridorFade + Drift));
    }
    Geo.computeVertexNormals();
    const Dunes = new THREE.Mesh(Geo, MatSand);
    Dunes.receiveShadow = true;
    Group.add(Dunes);

    // Stepped sandstone badlands mesas & jagged rock buttes on the horizon
    const MesaSpots = [
        [-88, -62, 34, 24, 22], [18, -78, 44, 30, 26], [96, -58, 32, 22, 20],
        [-72, 68, 38, 26, 20], [54, 72, 42, 28, 24], [-128, 12, 36, 28, 28],
    ];
    for (const [Mx, Mz, W, D, H] of MesaSpots) {
        const Mesa = new THREE.Group();
        Mesa.position.set(Mx, 0, Mz);
        const Base = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.42, W * 0.68, H * 0.62, 7), MatMesa);
        Base.position.y = H * 0.31;
        Base.rotation.y = Rng() * Math.PI;
        Base.castShadow = true;
        Base.receiveShadow = true;
        Mesa.add(Base);

        const Cap = new THREE.Mesh(new THREE.CylinderGeometry(W * 0.34, W * 0.42, H * 0.40, 7), MatSandDark);
        Cap.position.y = H * 0.78;
        Cap.rotation.y = Base.rotation.y + 0.3;
        Cap.castShadow = true;
        Mesa.add(Cap);
        Group.add(Mesa);
    }

    // Wind-blown sand mounds, sandstone boulders, rusted telegraph poles & dry desert scrub
    for (let i = 0; i < 80; i++) {
        const Rx = (Rng() - 0.5) * 185;
        const Rz = (Rng() < 0.5 ? -1 : 1) * (4.4 + Rng() * 36.0);
        const Roll = Rng();
        if (Roll < 0.45) {
            const Rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65 + Rng() * 1.9, 0), Rng() > 0.4 ? MatMesa : MatSandDark);
            Rock.scale.set(1.3, 0.55 + Rng() * 0.5, 1.0);
            Rock.position.set(Rx, 0.25, Rz);
            Rock.rotation.set(Rng(), Rng() * 3, Rng());
            Rock.castShadow = true;
            Rock.receiveShadow = true;
            Group.add(Rock);
        } else {
            const Bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 + Rng() * 0.65, 0), MatScrub);
            Bush.scale.set(1.3, 0.62, 1.2);
            Bush.position.set(Rx, 0.24, Rz);
            Bush.castShadow = true;
            Group.add(Bush);
        }
    }

    // Leaning rusted desert railway signal poles
    for (let Px = -72; Px <= 72; Px += 24) {
        const Pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 6.2, 6), MatRust);
        Pole.position.set(Px, 3.0, -5.8);
        Pole.rotation.z = (Rng() - 0.5) * 0.35;
        Pole.castShadow = true;
        Group.add(Pole);
        const Cross = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 1.8), MatRust);
        Cross.position.set(Px, 5.4, -5.8);
        Cross.rotation.z = Pole.rotation.z;
        Group.add(Cross);
    }
}

function BuildOvergrownForest(Group, Rng) {
    const MatGround = FlatMat(0x2f3b26, 0.96, 0.00);
    const MatBark = FlatMat(0x473628, 0.94, 0.00);
    const MatPineA = FlatMat(0x264427, 0.90, 0.00);
    const MatPineB = FlatMat(0x325630, 0.90, 0.00);
    const MatCanopy = FlatMat(0x446635, 0.90, 0.00);
    const MatFern = FlatMat(0x4f7539, 0.92, 0.00);
    const MatRock = FlatMat(0x525750, 0.92, 0.00);

    // Undulating mossy forest valley with sunken railway clearing
    const Geo = new THREE.PlaneGeometry(340, 340, 72, 72);
    Geo.rotateX(-Math.PI / 2);
    const Pos = Geo.attributes.position;
    for (let i = 0; i < Pos.count; i++) {
        const X = Pos.getX(i);
        const Z = Pos.getZ(i);
        const EdgeFade = Math.min(1.0, Math.max(0.0, (Math.abs(Z) - 4.6) / 14.0));
        const Hill = Math.sin(X * 0.035) * 1.9 + Math.cos(Z * 0.048) * 2.2 + Math.sin((X + Z) * 0.07) * 0.85;
        Pos.setY(i, Math.max(-0.04, (Hill + 1.8) * EdgeFade * EdgeFade));
    }
    Geo.computeVertexNormals();
    const Valley = new THREE.Mesh(Geo, MatGround);
    Valley.receiveShadow = true;
    Group.add(Valley);

    // 110 procedural AAA flat-colour pine & broadleaf woodland trees framing the tracks
    for (let i = 0; i < 110; i++) {
        const Tx = (Rng() - 0.5) * 195;
        const Sign = Rng() < 0.5 ? -1 : 1;
        const Tz = Sign * (6.2 + Math.pow(Rng(), 0.72) * 58.0);
        const Scale = 0.85 + Rng() * 1.15;

        const Tree = new THREE.Group();
        Tree.position.set(Tx, 0, Tz);
        Tree.rotation.y = Rng() * Math.PI * 2;
        Tree.rotation.z = (Rng() - 0.5) * 0.08;

        const TrunkH = (3.4 + Rng() * 2.6) * Scale;
        const Trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * Scale, 0.34 * Scale, TrunkH, 7), MatBark);
        Trunk.position.y = TrunkH * 0.5;
        Trunk.castShadow = true;
        Tree.add(Trunk);

        if (Rng() < 0.68) {
            // Layered alpine pine conifer
            const PineMat = Rng() > 0.5 ? MatPineA : MatPineB;
            for (let Tier = 0; Tier < 3; Tier++) {
                const R = (2.6 - Tier * 0.62) * Scale;
                const H = (3.8 - Tier * 0.45) * Scale;
                const Cone = new THREE.Mesh(new THREE.ConeGeometry(R, H, 7), PineMat);
                Cone.position.y = TrunkH * 0.65 + Tier * 2.1 * Scale + H * 0.35;
                Cone.rotation.y = Tier * 0.6;
                Cone.castShadow = true;
                Cone.receiveShadow = true;
                Tree.add(Cone);
            }
        } else {
            // Stylized broadleaf woodland crown
            const Crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6 * Scale, 1), Rng() > 0.35 ? MatCanopy : MatPineB);
            Crown.scale.set(1.15, 0.88, 1.1);
            Crown.position.y = TrunkH + 1.4 * Scale;
            Crown.castShadow = true;
            Crown.receiveShadow = true;
            Tree.add(Crown);
        }
        Group.add(Tree);
    }

    // Dense ferns, moss boulders & fallen logs along the reclaimed railway embankment
    for (let i = 0; i < 120; i++) {
        const Fx = (Rng() - 0.5) * 165;
        const Fz = (Rng() < 0.5 ? -1 : 1) * (2.6 + Rng() * 18.0);
        if (Rng() < 0.68) {
            const Fern = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 + Rng() * 0.95, 0), Rng() > 0.4 ? MatFern : MatPineB);
            Fern.scale.set(1.4, 0.52 + Rng() * 0.35, 1.3);
            Fern.position.set(Fx, 0.24, Fz);
            Fern.castShadow = true;
            Group.add(Fern);
        } else {
            const Boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + Rng() * 1.1, 0), MatRock);
            Boulder.scale.set(1.3, 0.68, 1.1);
            Boulder.position.set(Fx, 0.26, Fz);
            Boulder.rotation.set(Rng() * 2, Rng() * 3, Rng());
            Boulder.castShadow = true;
            Boulder.receiveShadow = true;
            Group.add(Boulder);
        }
    }

    // Fallen mossy timber trunks near embankments
    for (let k = 0; k < 6; k++) {
        const Log = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 6.8 + Rng() * 3.5, 8), MatBark);
        Log.position.set((Rng() - 0.5) * 90, 0.32, (Rng() < 0.5 ? -1 : 1) * (5.2 + Rng() * 4.5));
        Log.rotation.z = Math.PI * 0.5;
        Log.rotation.y = (Rng() - 0.5) * 1.4;
        Log.castShadow = true;
        Group.add(Log);
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                  APOCALYPSE OVERGROWTH, VINES & SAND DRIFTS ON TRAIN HULLS
//------------------------------------------------------------------------------------------------------------------------

export function AttachBiomeOvergrowth(TrainRoot, LengthX, Biome, Density, Rng) {
    if (Density <= 0.02 || Biome === 'studio') return null;
    const Overlay = new THREE.Group();
    Overlay.name = 'BiomeOvergrowth';

    const Count = Math.round(6 + Density * 18);
    if (Biome === 'desert') {
        const MatDrift = FlatMat(0xc99660, 0.96, 0.00);
        for (let i = 0; i < Count; i++) {
            const Drift = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85 + Rng() * 1.25, 1), MatDrift);
            Drift.scale.set(1.8 + Rng() * 1.1, 0.36 + Rng() * 0.32, 1.3 + Rng() * 0.6);
            Drift.position.set((Rng() - 0.5) * LengthX * 0.92, 0.25, (Rng() < 0.5 ? -1 : 1) * (1.25 + Rng() * 0.85));
            Drift.receiveShadow = true;
            Drift.castShadow = true;
            Overlay.add(Drift);
        }
    } else {
        const MatMossA = FlatMat(Biome === 'forest' ? 0x3b632e : 0x425b33, 0.93, 0.00);
        const MatMossB = FlatMat(Biome === 'forest' ? 0x527d3b : 0x556c3d, 0.93, 0.00);
        const MatRubble = FlatMat(0x686964, 0.94, 0.02);

        for (let i = 0; i < Count; i++) {
            const Pick = Rng();
            const Px = (Rng() - 0.5) * LengthX * 0.88;
            if (Pick < 0.45) {
                // Roof & eaves moss carpet / overhanging vine clumps
                const RoofClump = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 + Rng() * 0.68, 0), Rng() > 0.5 ? MatMossA : MatMossB);
                RoofClump.scale.set(1.5, 0.42, 1.1);
                RoofClump.position.set(Px, 3.85 + Rng() * 0.65, (Rng() - 0.5) * 2.1);
                RoofClump.castShadow = true;
                Overlay.add(RoofClump);
            } else if (Pick < 0.80) {
                // Trailing ivy / climbing vine column hanging down the side wall
                const Side = Rng() < 0.5 ? -1 : 1;
                const VineH = 1.4 + Rng() * 2.3;
                const Vine = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 + Rng() * 0.22, 0), MatMossB);
                Vine.scale.set(0.75, VineH * 1.4, 0.42);
                Vine.position.set(Px, 1.6 + Rng() * 1.7, Side * 1.56);
                Vine.castShadow = true;
                Overlay.add(Vine);
            } else if (Biome === 'city') {
                // Urban concrete rubble wedged under bogies
                const Chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48 + Rng() * 0.55, 0), MatRubble);
                Chunk.scale.set(1.3, 0.55, 1.1);
                Chunk.position.set(Px, 0.25, (Rng() < 0.5 ? -1 : 1) * (1.45 + Rng() * 0.7));
                Chunk.rotation.set(Rng(), Rng(), Rng());
                Chunk.castShadow = true;
                Overlay.add(Chunk);
            } else {
                // Forest ferns sprouting around bogie wheels
                const Bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 + Rng() * 0.55, 0), MatMossA);
                Bush.scale.set(1.3, 0.65, 1.2);
                Bush.position.set(Px, 0.35, (Rng() < 0.5 ? -1 : 1) * (1.35 + Rng() * 0.7));
                Bush.castShadow = true;
                Overlay.add(Bush);
            }
        }
    }

    TrainRoot.add(Overlay);
    return Overlay;
}
