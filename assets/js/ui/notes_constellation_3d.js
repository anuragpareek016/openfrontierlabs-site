/* ==========================================================================
   OPENFRONTIER LABS — FIELD NOTES 3D SEMANTIC VECTOR SPACE CONSTELLATION
   Interactive Three.js WebGL semantic embedding constellation mounted in
   #notes .ofl-notes-art-pane (replaces static journal plate when WebGL is
   available, with full dual-theme Light & Dark mode palette adaptation).
   ========================================================================== */
(function initNotesConstellation3D() {
    'use strict';

    function canUseWebGL() {
        try {
            var c = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
        } catch (e) {
            return false;
        }
    }

    function isLightMode() {
        return document.body && document.body.classList.contains('light-mode');
    }

    function createSeededRandom(seed) {
        var s = seed >>> 0;
        return function rand() {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function gaussianRand(rand) {
        var u = 0;
        var v = 0;
        while (u === 0) u = rand();
        while (v === 0) v = rand();
        return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function makeGlowTexture(isLight, innerHex, midHex, outerRgba) {
        var size = 256;
        var canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext('2d');
        var half = size / 2;
        var grad = ctx.createRadialGradient(half, half, 0, half, half, half);

        if (isLight) {
            grad.addColorStop(0.0, innerHex);
            grad.addColorStop(0.18, midHex);
            grad.addColorStop(0.45, outerRgba);
            grad.addColorStop(1.0, 'rgba(247, 244, 236, 0)');
        } else {
            grad.addColorStop(0.0, innerHex);
            grad.addColorStop(0.16, midHex);
            grad.addColorStop(0.42, outerRgba);
            grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        }

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        var tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    function buildConstellation(pane) {
        if (!pane || pane.dataset.oflNotes3dMounted === '1') return;
        if (typeof window.THREE === 'undefined' || !canUseWebGL()) return;

        var THREE = window.THREE;
        var rand = createSeededRandom(20260719);

        var stage = document.createElement('div');
        stage.className = 'ofl-notes-3d-stage';
        stage.setAttribute('role', 'img');
        stage.setAttribute('aria-label', 'Interactive 3D semantic vector space constellation. Drag to orbit or click to pulse query beams.');
        pane.appendChild(stage);
        pane.classList.add('ofl-notes-3d-active');
        pane.dataset.oflNotes3dMounted = '1';

        var renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance'
            });
        } catch (err) {
            pane.classList.remove('ofl-notes-3d-active');
            stage.remove();
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.className = 'ofl-notes-3d-canvas';
        stage.appendChild(renderer.domElement);

        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
        camera.position.set(0, 1.35, 11.4);
        camera.lookAt(0, -0.05, 0);

        // Master root group for smooth orbit + hover parallax
        var root = new THREE.Group();
        root.position.set(0, -0.04, 0);
        scene.add(root);

        // =====================================================================
        // 1. 3D COORDINATE APPARATUS (Tilted Polar Disc + Vertical Meridian Rings)
        // =====================================================================
        var gridGroup = new THREE.Group();
        root.add(gridGroup);

        var gridMaterials = {
            primary: new THREE.LineBasicMaterial({ color: 0xded4be, transparent: true, opacity: 0.24 }),
            secondary: new THREE.LineBasicMaterial({ color: 0xd6cab2, transparent: true, opacity: 0.14 }),
            faint: new THREE.LineBasicMaterial({ color: 0xcabca2, transparent: true, opacity: 0.085 }),
            meridian: new THREE.LineBasicMaterial({ color: 0xe2d8c4, transparent: true, opacity: 0.18 }),
            accent: new THREE.LineBasicMaterial({ color: 0xd9966b, transparent: true, opacity: 0.22 })
        };

        function addCircleLoop(parent, radius, segments, mat, rotX, rotY, rotZ) {
            var pts = [];
            for (var i = 0; i <= segments; i++) {
                var a = (i / segments) * Math.PI * 2;
                pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
            }
            var geo = new THREE.BufferGeometry().setFromPoints(pts);
            var line = new THREE.Line(geo, mat);
            if (rotX) line.rotation.x = rotX;
            if (rotY) line.rotation.y = rotY;
            if (rotZ) line.rotation.z = rotZ;
            parent.add(line);
            return line;
        }

        // Tilted equatorial polar coordinate disc (wide perspective disc)
        var polarDisc = new THREE.Group();
        polarDisc.rotation.x = 0.16; // wide perspective disc matching reference silhouette
        polarDisc.rotation.z = -0.03;
        gridGroup.add(polarDisc);

        var ringRadii = [0.95, 1.55, 2.15, 2.78, 3.45, 4.10];
        ringRadii.forEach(function (r, idx) {
            var mat = idx === 5 || idx === 3 ? gridMaterials.primary : (idx === 4 || idx === 1 ? gridMaterials.secondary : gridMaterials.faint);
            addCircleLoop(polarDisc, r, 128, mat, 0, 0, 0);
        });

        // Subtle double-hairline outer rim
        addCircleLoop(polarDisc, 4.22, 128, gridMaterials.faint, 0, 0, 0);

        // 24 radial azimuth spokes across the polar disc
        var spokePositions = [];
        for (var s = 0; s < 24; s++) {
            var ang = (s / 24) * Math.PI * 2;
            var rInner = (s % 2 === 0) ? 0.55 : 1.55;
            var rOuter = (s % 6 === 0) ? 4.36 : 4.10;
            spokePositions.push(
                Math.cos(ang) * rInner, 0, Math.sin(ang) * rInner,
                Math.cos(ang) * rOuter, 0, Math.sin(ang) * rOuter
            );
        }
        var spokeGeo = new THREE.BufferGeometry();
        spokeGeo.setAttribute('position', new THREE.Float32BufferAttribute(spokePositions, 3));
        polarDisc.add(new THREE.LineSegments(spokeGeo, gridMaterials.faint));

        // 96 precision degree tick marks around the outer polar ring + middle ring
        var tickPositions = [];
        for (var t = 0; t < 96; t++) {
            var ta = (t / 96) * Math.PI * 2;
            var isMajor = (t % 8 === 0);
            var isMid = (t % 4 === 0);
            var tIn = isMajor ? 3.86 : (isMid ? 3.96 : 4.02);
            var tOut = 4.10;
            tickPositions.push(
                Math.cos(ta) * tIn, 0, Math.sin(ta) * tIn,
                Math.cos(ta) * tOut, 0, Math.sin(ta) * tOut
            );
            if (t % 2 === 0) {
                var mIn = (t % 8 === 0) ? 2.66 : 2.72;
                tickPositions.push(
                    Math.cos(ta) * mIn, 0, Math.sin(ta) * mIn,
                    Math.cos(ta) * 2.78, 0, Math.sin(ta) * 2.78
                );
            }
        }
        var tickGeo = new THREE.BufferGeometry();
        tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
        polarDisc.add(new THREE.LineSegments(tickGeo, gridMaterials.secondary));

        // Vertical & Oblique Meridian Coordinate Rings (3D Celestial Sphere)
        var meridianGroup = new THREE.Group();
        gridGroup.add(meridianGroup);

        // Front-facing vertical meridian double ring
        addCircleLoop(meridianGroup, 2.78, 128, gridMaterials.meridian, Math.PI / 2, 0, 0);
        addCircleLoop(meridianGroup, 2.54, 128, gridMaterials.faint, Math.PI / 2, 0, 0);
        // Secondary meridian ring rotated ~62 deg around Y for full 3D sphere depth
        addCircleLoop(meridianGroup, 2.78, 128, gridMaterials.secondary, Math.PI / 2, 1.08, 0);
        // Subtle oblique ecliptic ring
        addCircleLoop(meridianGroup, 2.62, 128, gridMaterials.faint, Math.PI / 2 - 0.48, -0.52, 0.25);

        // Fine degree ticks on the primary vertical meridian ring
        var mTickPos = [];
        for (var mt = 0; mt < 72; mt++) {
            var ma = (mt / 72) * Math.PI * 2;
            var rM0 = (mt % 6 === 0) ? 2.62 : 2.70;
            var rM1 = 2.78;
            mTickPos.push(
                Math.cos(ma) * rM0, Math.sin(ma) * rM0, 0,
                Math.cos(ma) * rM1, Math.sin(ma) * rM1, 0
            );
        }
        var mTickGeo = new THREE.BufferGeometry();
        mTickGeo.setAttribute('position', new THREE.Float32BufferAttribute(mTickPos, 3));
        meridianGroup.add(new THREE.LineSegments(mTickGeo, gridMaterials.secondary));

        // Delicate orthogonal crosshair axes extending gently past the rings
        var axisPos = [
            -4.45, 0, 0, 4.45, 0, 0,
            0, -3.35, 0, 0, 3.35, 0,
            0, 0, -4.2, 0, 0, 4.2
        ];
        var axisGeo = new THREE.BufferGeometry();
        axisGeo.setAttribute('position', new THREE.Float32BufferAttribute(axisPos, 3));
        gridGroup.add(new THREE.LineSegments(axisGeo, gridMaterials.faint));

        // =====================================================================
        // 2. SEMANTIC CLUSTER DEFINITIONS (1:1 Silhouette Match to Reference PNG)
        // =====================================================================
        // kind: 'gold' | 'coral' | 'mixed'
        // beam: 'mint' (primary semantic match, 3 filaments) | 'gold' | 'coral'
        var CLUSTERS = [
            // 0: Upper-Left Hero Gold Nebula (Mint multi-strand beam)
            { pos: [-2.18, 1.48, 0.42], radius: 0.62, count: 250, kind: 'gold', beam: 'mint', noteIdx: 0 },
            // 1: Upper-Right Hero Gold Nebula (Mint multi-strand beam)
            { pos: [2.25, 1.02, -0.22], radius: 0.58, count: 230, kind: 'gold', beam: 'mint', noteIdx: 1 },
            // 2: Lower-Right Hero Gold Nebula (Mint multi-strand beam)
            { pos: [1.96, -1.16, 0.58], radius: 0.56, count: 225, kind: 'gold', beam: 'mint', noteIdx: 2 },
            // 3: Lower-Left Bright Gold Nebula (Gold + Coral beam)
            { pos: [-2.05, -1.42, 0.48], radius: 0.50, count: 185, kind: 'gold', beam: 'gold', noteIdx: 0 },
            // 4: Top-Center-Right Gold Nebula (Warm Gold beam)
            { pos: [0.84, 2.26, -0.34], radius: 0.46, count: 155, kind: 'gold', beam: 'gold', noteIdx: 1 },
            // 5: Bottom-Center Gold Cluster (Warm Gold beam)
            { pos: [0.58, -1.52, 0.86], radius: 0.42, count: 145, kind: 'gold', beam: 'gold', noteIdx: 2 },
            // 6: Mid-Left Gold-Warm Cluster
            { pos: [-2.18, -0.34, -0.52], radius: 0.42, count: 135, kind: 'gold', beam: 'gold', noteIdx: 0 },
            // 7: Mid-Right Terracotta-Coral Nebula
            { pos: [2.28, -0.42, -0.58], radius: 0.42, count: 140, kind: 'coral', beam: 'coral', noteIdx: 1 },
            // 8: Lower-Left-Inner Terracotta-Coral Cluster
            { pos: [-1.42, -0.92, 0.72], radius: 0.34, count: 110, kind: 'coral', beam: 'coral', noteIdx: 2 },
            // 9: Bottom-Deep Terracotta-Coral Cluster
            { pos: [1.08, -2.35, 0.16], radius: 0.40, count: 130, kind: 'coral', beam: 'coral', noteIdx: 2 },
            // 10: Upper-Center-Left Soft Coral Satellite
            { pos: [-0.52, 1.06, -0.78], radius: 0.36, count: 105, kind: 'coral', beam: 'coral', noteIdx: 0 },
            // 11: Inner-Left-Front Satellite Cluster
            { pos: [-0.88, 0.14, 0.92], radius: 0.28, count: 80, kind: 'mixed', beam: 'gold', noteIdx: 0 },
            // 12: Inner-Bottom-Left Gold Satellite
            { pos: [-0.34, -0.62, 1.02], radius: 0.28, count: 85, kind: 'gold', beam: 'gold', noteIdx: 1 },
            // 13: Upper-Right-Mid Small Satellite
            { pos: [0.88, 0.98, 0.62], radius: 0.26, count: 75, kind: 'gold', beam: 'gold', noteIdx: 1 }
        ];

        // =====================================================================
        // 3. GLOWING SEMANTIC SIMILARITY BEAMS (Mint Multi-Strand + Gold + Coral)
        // =====================================================================
        var beamGroup = new THREE.Group();
        root.add(beamGroup);

        var beamEntries = [];

        var BEAM_PALETTE = {
            dark: {
                mintCore: 0xd4ffea,
                mintStrand: 0x8ef2c4,
                mintGlow: 0x6de3ae,
                goldCore: 0xfff0c4,
                goldStrand: 0xf0be68,
                coralCore: 0xffc8b0,
                coralStrand: 0xee7e58
            },
            light: {
                mintCore: 0x0c6e47,
                mintStrand: 0x188f60,
                mintGlow: 0x1a9464,
                goldCore: 0xa65e0d,
                goldStrand: 0xc47b20,
                coralCore: 0xb53c1a,
                coralStrand: 0xd15630
            }
        };

        var originVec = new THREE.Vector3(0, 0, 0);
        var upRef = new THREE.Vector3(0, 1, 0);
        var mintGlowMeshes = [];

        CLUSTERS.forEach(function (cl, cIdx) {
            var target = new THREE.Vector3(cl.pos[0], cl.pos[1], cl.pos[2]);
            var dist = target.length();
            var dir = target.clone().normalize();
            var side = new THREE.Vector3().crossVectors(dir, upRef);
            if (side.lengthSq() < 0.001) side.set(1, 0, 0);
            side.normalize();
            var perp = new THREE.Vector3().crossVectors(dir, side).normalize();

            // Optical glow ribbon along the 3 primary mint semantic similarity beams
            if (cl.beam === 'mint') {
                var tubeGeo = new THREE.CylinderGeometry(0.024, 0.009, dist, 8, 1, true);
                var tubeMat = new THREE.MeshBasicMaterial({
                    color: 0x6de3ae,
                    transparent: true,
                    opacity: 0.26,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    side: THREE.DoubleSide
                });
                var tube = new THREE.Mesh(tubeGeo, tubeMat);
                tube.position.copy(target).multiplyScalar(0.5);
                tube.quaternion.setFromUnitVectors(upRef, dir);
                beamGroup.add(tube);
                mintGlowMeshes.push({ mesh: tube, mat: tubeMat });
            }

            var strandCount = cl.beam === 'mint' ? 5 : 2;
            for (var st = 0; st < strandCount; st++) {
                var isCore = (st === 0);
                var spread = isCore ? 0 : (cl.beam === 'mint' ? 0.068 : 0.034);
                var ang = (st / Math.max(1, strandCount - 1)) * Math.PI * 2;
                var endOffset = side.clone().multiplyScalar(Math.cos(ang) * spread * 1.9)
                    .add(perp.clone().multiplyScalar(Math.sin(ang) * spread * 1.9));
                var midOffset = side.clone().multiplyScalar(Math.cos(ang) * spread * 0.85)
                    .add(perp.clone().multiplyScalar(Math.sin(ang) * spread * 0.85));

                var p0 = originVec.clone();
                var pMid = target.clone().multiplyScalar(0.52).add(midOffset);
                var p1 = target.clone().add(endOffset);

                var curve = new THREE.QuadraticBezierCurve3(p0, pMid, p1);
                var pts = curve.getPoints(24);
                var geo = new THREE.BufferGeometry().setFromPoints(pts);

                var baseOpacity = cl.beam === 'mint'
                    ? (isCore ? 0.95 : 0.56)
                    : (isCore ? 0.62 : 0.28);

                var mat = new THREE.LineBasicMaterial({
                    color: 0xffffff,
                    transparent: true,
                    opacity: baseOpacity,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                });

                var line = new THREE.Line(geo, mat);
                beamGroup.add(line);
                beamEntries.push({
                    line: line,
                    mat: mat,
                    kind: cl.beam,
                    isCore: isCore,
                    baseOpacity: baseOpacity,
                    noteIdx: cl.noteIdx,
                    clusterIdx: cIdx,
                    curve: curve
                });
            }
        });

        // Subtle secondary inter-cluster semantic bridges (very faint web edges)
        var bridgePairs = [[0, 6], [0, 4], [1, 4], [1, 7], [2, 7], [2, 5], [3, 6], [3, 8], [5, 9], [4, 13]];
        var bridgePos = [];
        bridgePairs.forEach(function (pair) {
            var a = CLUSTERS[pair[0]].pos;
            var b = CLUSTERS[pair[1]].pos;
            bridgePos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
        });
        var bridgeGeo = new THREE.BufferGeometry();
        bridgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(bridgePos, 3));
        var bridgeMat = new THREE.LineBasicMaterial({
            color: 0xe6c896,
            transparent: true,
            opacity: 0.10,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        beamGroup.add(new THREE.LineSegments(bridgeGeo, bridgeMat));

        // =====================================================================
        // 4. DENSE 3D SPARKLING VECTOR PARTICLE CLOUDS (Custom Dual-Theme Shader)
        // =====================================================================
        var totalParticles = 280; // ambient field particles
        CLUSTERS.forEach(function (cl) { totalParticles += cl.count; });

        var positions = new Float32Array(totalParticles * 3);
        var colorsDark = new Float32Array(totalParticles * 3);
        var colorsLight = new Float32Array(totalParticles * 3);
        var sizes = new Float32Array(totalParticles);
        var phases = new Float32Array(totalParticles);
        var clusterIds = new Float32Array(totalParticles);

        var darkHotGold = new THREE.Color(0xfff8dc);
        var darkMidGold = new THREE.Color(0xf6c96f);
        var darkDeepGold = new THREE.Color(0xd9923b);
        var darkHotCoral = new THREE.Color(0xffe0cc);
        var darkMidCoral = new THREE.Color(0xf5845c);
        var darkDeepCoral = new THREE.Color(0xd65b36);
        var darkMintSpark = new THREE.Color(0xa6f7d2);

        var lightHotGold = new THREE.Color(0x9e5608);
        var lightMidGold = new THREE.Color(0xc77a14);
        var lightDeepGold = new THREE.Color(0x6e4214);
        var lightHotCoral = new THREE.Color(0xb83816);
        var lightMidCoral = new THREE.Color(0xd4552c);
        var lightDeepCoral = new THREE.Color(0x872912);
        var lightMintSpark = new THREE.Color(0x168559);

        var tmpColD = new THREE.Color();
        var tmpColL = new THREE.Color();

        var pIdx = 0;

        CLUSTERS.forEach(function (cl, cIdx) {
            var cx = cl.pos[0];
            var cy = cl.pos[1];
            var cz = cl.pos[2];

            for (var i = 0; i < cl.count; i++) {
                // Gaussian starburst density: dense hot core + feathered outer halo
                var isCoreStar = i < cl.count * 0.42;
                var spread = isCoreStar ? cl.radius * 0.34 : cl.radius * 0.88;
                var gx = gaussianRand(rand) * spread;
                var gy = gaussianRand(rand) * spread;
                var gz = gaussianRand(rand) * spread;

                var dist = Math.sqrt(gx * gx + gy * gy + gz * gz);
                var normDist = Math.min(1.0, dist / (cl.radius * 1.35));

                positions[pIdx * 3] = cx + gx;
                positions[pIdx * 3 + 1] = cy + gy;
                positions[pIdx * 3 + 2] = cz + gz;

                var useCoral = (cl.kind === 'coral') || (cl.kind === 'mixed' && rand() < 0.45) || (cl.kind === 'gold' && rand() < 0.10);
                var useMintTip = (cl.beam === 'mint' && normDist < 0.45 && rand() < 0.14);

                if (useMintTip) {
                    tmpColD.copy(darkMintSpark);
                    tmpColL.copy(lightMintSpark);
                } else if (useCoral) {
                    if (normDist < 0.28) {
                        tmpColD.copy(darkHotCoral).lerp(darkMidCoral, normDist * 2.4);
                        tmpColL.copy(lightHotCoral).lerp(lightMidCoral, normDist * 2.0);
                    } else {
                        tmpColD.copy(darkMidCoral).lerp(darkDeepCoral, (normDist - 0.28) * 1.2);
                        tmpColL.copy(lightMidCoral).lerp(lightDeepCoral, (normDist - 0.28) * 1.1);
                    }
                } else {
                    if (normDist < 0.30) {
                        tmpColD.copy(darkHotGold).lerp(darkMidGold, normDist * 2.4);
                        tmpColL.copy(lightHotGold).lerp(lightMidGold, normDist * 2.2);
                    } else {
                        tmpColD.copy(darkMidGold).lerp(darkDeepGold, (normDist - 0.30) * 1.2);
                        tmpColL.copy(lightMidGold).lerp(lightDeepGold, (normDist - 0.30) * 1.1);
                    }
                }

                colorsDark[pIdx * 3] = tmpColD.r;
                colorsDark[pIdx * 3 + 1] = tmpColD.g;
                colorsDark[pIdx * 3 + 2] = tmpColD.b;

                colorsLight[pIdx * 3] = tmpColL.r;
                colorsLight[pIdx * 3 + 1] = tmpColL.g;
                colorsLight[pIdx * 3 + 2] = tmpColL.b;

                // Varied optical bokeh sizes: occasional bright star + lots of fine stardust
                var sparkleRoll = rand();
                var baseSize = isCoreStar
                    ? (sparkleRoll > 0.86 ? 0.30 + rand() * 0.22 : 0.12 + rand() * 0.14)
                    : (sparkleRoll > 0.92 ? 0.22 + rand() * 0.16 : 0.06 + rand() * 0.11);

                sizes[pIdx] = baseSize;
                phases[pIdx] = rand() * Math.PI * 2;
                clusterIds[pIdx] = cIdx;
                pIdx++;
            }
        });

        // Ambient floating vector stardust across the 3D coordinate sphere
        for (var a = 0; a < 280; a++) {
            var u = rand();
            var v = rand();
            var theta = u * 2.0 * Math.PI;
            var phi = Math.acos(2.0 * v - 1.0);
            var rad = 1.0 + Math.pow(rand(), 0.65) * 3.25;

            positions[pIdx * 3] = rad * Math.sin(phi) * Math.cos(theta);
            positions[pIdx * 3 + 1] = rad * Math.cos(phi) * 0.78;
            positions[pIdx * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);

            var ambientCoral = rand() < 0.28;
            tmpColD.copy(ambientCoral ? darkMidCoral : darkMidGold);
            tmpColL.copy(ambientCoral ? lightMidCoral : lightMidGold);

            colorsDark[pIdx * 3] = tmpColD.r;
            colorsDark[pIdx * 3 + 1] = tmpColD.g;
            colorsDark[pIdx * 3 + 2] = tmpColD.b;

            colorsLight[pIdx * 3] = tmpColL.r;
            colorsLight[pIdx * 3 + 1] = tmpColL.g;
            colorsLight[pIdx * 3 + 2] = tmpColL.b;

            sizes[pIdx] = 0.055 + rand() * 0.105;
            phases[pIdx] = rand() * Math.PI * 2;
            clusterIds[pIdx] = -1.0;
            pIdx++;
        }

        var pointsGeo = new THREE.BufferGeometry();
        pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        pointsGeo.setAttribute('aColorDark', new THREE.BufferAttribute(colorsDark, 3));
        pointsGeo.setAttribute('aColorLight', new THREE.BufferAttribute(colorsLight, 3));
        pointsGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
        pointsGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
        pointsGeo.setAttribute('aCluster', new THREE.BufferAttribute(clusterIds, 1));

        var starUniforms = {
            uTime: { value: 0 },
            uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
            uLightMode: { value: isLightMode() ? 1.0 : 0.0 },
            uPulse: { value: 0.0 },
            uHighlightNote: { value: -1.0 }
        };

        var starMat = new THREE.ShaderMaterial({
            uniforms: starUniforms,
            transparent: true,
            depthWrite: false,
            blending: isLightMode() ? THREE.NormalBlending : THREE.AdditiveBlending,
            vertexShader: [
                'attribute vec3 aColorDark;',
                'attribute vec3 aColorLight;',
                'attribute float aSize;',
                'attribute float aPhase;',
                'attribute float aCluster;',
                'uniform float uTime;',
                'uniform float uPixelRatio;',
                'uniform float uLightMode;',
                'uniform float uPulse;',
                'varying vec3 vColor;',
                'varying float vTwinkle;',
                'varying float vLightMode;',
                'void main() {',
                '    vLightMode = uLightMode;',
                '    vColor = mix(aColorDark, aColorLight, uLightMode);',
                '    float twinkle = 0.78 + 0.22 * sin(uTime * 1.9 + aPhase);',
                '    float distFromOrigin = length(position);',
                '    float wave = uPulse > 0.01 ? exp(-pow((distFromOrigin - (1.0 - uPulse) * 4.5) * 1.8, 2.0)) * uPulse : 0.0;',
                '    vTwinkle = twinkle + wave * 0.55;',
                '    vec3 pos = position;',
                '    pos.y += sin(uTime * 0.65 + aPhase) * 0.018;',
                '    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);',
                '    float sizeScale = mix(1.0, 0.88, uLightMode);',
                '    gl_PointSize = clamp(aSize * sizeScale * (1.0 + wave * 0.45) * uPixelRatio * (330.0 / -mvPosition.z), 1.6, 46.0);',
                '    gl_Position = projectionMatrix * mvPosition;',
                '}'
            ].join('\n'),
            fragmentShader: [
                'varying vec3 vColor;',
                'varying float vTwinkle;',
                'varying float vLightMode;',
                'void main() {',
                '    vec2 uv = gl_PointCoord - vec2(0.5);',
                '    float d = length(uv);',
                '    if (d > 0.5) discard;',
                '    // Dark mode: hot luminous star core + soft optical bloom halo',
                '    float darkCore = exp(-d * d * 24.0);',
                '    float darkHalo = exp(-d * d * 6.5) * 0.52;',
                '    float darkAlpha = clamp((darkCore + darkHalo) * vTwinkle, 0.0, 1.0);',
                '    vec3 darkCol = mix(vColor, vec3(1.0, 0.99, 0.94), darkCore * 0.68);',
                '    // Light mode: crisp jewel-toned celestial ink dot with soft warm feather',
                '    float lightCore = smoothstep(0.36, 0.08, d);',
                '    float lightRim = exp(-d * d * 9.0) * 0.36;',
                '    float lightAlpha = clamp((lightCore * 0.92 + lightRim) * min(vTwinkle, 1.15), 0.0, 0.95);',
                '    vec3 lightCol = mix(vColor, vColor * 0.72, lightCore * 0.35);',
                '    vec3 finalCol = mix(darkCol, lightCol, vLightMode);',
                '    float finalAlpha = mix(darkAlpha, lightAlpha, vLightMode);',
                '    gl_FragColor = vec4(finalCol, finalAlpha);',
                '}'
            ].join('\n')
        });

        var starField = new THREE.Points(pointsGeo, starMat);
        root.add(starField);

        // =====================================================================
        // 5. SOFT NEBULA BLOOM SPRITES AT MAJOR CLUSTERS + RADIANT CENTRAL CORE
        // =====================================================================
        var texCoreDark = makeGlowTexture(false, 'rgba(255,254,244,1)', 'rgba(255,232,168,0.85)', 'rgba(240,175,88,0.28)');
        var texCoreLight = makeGlowTexture(true, 'rgba(255,250,238,1)', 'rgba(217,119,87,0.78)', 'rgba(196,122,28,0.22)');

        var texGoldDark = makeGlowTexture(false, 'rgba(255,244,205,0.68)', 'rgba(244,198,106,0.34)', 'rgba(217,140,56,0.08)');
        var texGoldLight = makeGlowTexture(true, 'rgba(214,136,28,0.26)', 'rgba(198,118,22,0.12)', 'rgba(186,112,24,0.02)');

        var texCoralDark = makeGlowTexture(false, 'rgba(255,208,184,0.62)', 'rgba(232,118,80,0.30)', 'rgba(198,74,46,0.07)');
        var texCoralLight = makeGlowTexture(true, 'rgba(208,82,42,0.24)', 'rgba(194,72,36,0.11)', 'rgba(182,66,32,0.02)');

        var nebulaSprites = [];
        CLUSTERS.forEach(function (cl, idx) {
            if (idx > 9) return;
            var isCoral = cl.kind === 'coral';
            var mat = new THREE.SpriteMaterial({
                map: isCoral ? texCoralDark : texGoldDark,
                transparent: true,
                opacity: idx < 3 ? 0.82 : 0.62,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            var spr = new THREE.Sprite(mat);
            spr.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
            var s = cl.radius * 2.45;
            spr.scale.set(s, s, 1);
            root.add(spr);
            nebulaSprites.push({ sprite: spr, mat: mat, isCoral: isCoral, baseScale: s, isHero: idx < 3 });
        });

        // Central Radiant Query Origin Orb at (0,0,0)
        var coreHaloMat = new THREE.SpriteMaterial({
            map: texCoreDark,
            transparent: true,
            opacity: 1.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        var coreHalo = new THREE.Sprite(coreHaloMat);
        coreHalo.scale.set(1.95, 1.95, 1);
        root.add(coreHalo);

        var coreInnerMat = new THREE.SpriteMaterial({
            map: texCoreDark,
            transparent: true,
            opacity: 1.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        var coreInner = new THREE.Sprite(coreInnerMat);
        coreInner.scale.set(0.76, 0.76, 1);
        root.add(coreInner);

        // Crisp physical micro-orb at exact center (gives Light Mode a jewel focal anchor)
        var coreSphereMat = new THREE.MeshBasicMaterial({ color: 0xfffef6 });
        var coreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.115, 24, 24), coreSphereMat);
        root.add(coreSphere);

        // =====================================================================
        // 6. TRAVELING SEMANTIC QUERY PACKETS ALONG PRIMARY BEAMS
        // =====================================================================
        var packets = [];
        var packetGeo = new THREE.SphereGeometry(0.036, 10, 10);
        beamEntries.forEach(function (be) {
            if (!be.isCore) return;
            var mat = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            var mesh = new THREE.Mesh(packetGeo, mat);
            root.add(mesh);
            packets.push({
                mesh: mesh,
                mat: mat,
                curve: be.curve,
                kind: be.kind,
                offset: rand(),
                speed: be.kind === 'mint' ? (0.28 + rand() * 0.14) : (0.18 + rand() * 0.12)
            });
        });

        // =====================================================================
        // 7. DUAL-THEME SYNCHRONIZATION (Dark Obsidian <-> Light Alabaster Paper)
        // =====================================================================
        function syncThemePalette() {
            var light = isLightMode();
            var blend = light ? THREE.NormalBlending : THREE.AdditiveBlending;

            // Coordinate apparatus ink
            if (light) {
                gridMaterials.primary.color.setHex(0x3a342b);
                gridMaterials.primary.opacity = 0.42;
                gridMaterials.secondary.color.setHex(0x4f473c);
                gridMaterials.secondary.opacity = 0.28;
                gridMaterials.faint.color.setHex(0x5e5548);
                gridMaterials.faint.opacity = 0.17;
                gridMaterials.meridian.color.setHex(0x3a342b);
                gridMaterials.meridian.opacity = 0.34;
                gridMaterials.accent.color.setHex(0xb84a27);
                gridMaterials.accent.opacity = 0.36;
            } else {
                gridMaterials.primary.color.setHex(0xe5dbc6);
                gridMaterials.primary.opacity = 0.25;
                gridMaterials.secondary.color.setHex(0xd8ccb4);
                gridMaterials.secondary.opacity = 0.15;
                gridMaterials.faint.color.setHex(0xc8baa0);
                gridMaterials.faint.opacity = 0.088;
                gridMaterials.meridian.color.setHex(0xe5dbc6);
                gridMaterials.meridian.opacity = 0.19;
                gridMaterials.accent.color.setHex(0xd9966b);
                gridMaterials.accent.opacity = 0.22;
            }

            // Beams
            var bp = light ? BEAM_PALETTE.light : BEAM_PALETTE.dark;
            beamEntries.forEach(function (be) {
                var hex = be.kind === 'mint'
                    ? (be.isCore ? bp.mintCore : bp.mintStrand)
                    : (be.kind === 'coral'
                        ? (be.isCore ? bp.coralCore : bp.coralStrand)
                        : (be.isCore ? bp.goldCore : bp.goldStrand));
                be.mat.color.setHex(hex);
                be.mat.blending = blend;
                be.mat.opacity = light ? Math.min(0.86, be.baseOpacity * 0.92) : be.baseOpacity;
                be.mat.needsUpdate = true;
            });

            mintGlowMeshes.forEach(function (mg) {
                mg.mat.color.setHex(bp.mintGlow);
                mg.mat.blending = blend;
                mg.mat.opacity = light ? 0.16 : 0.28;
                mg.mat.needsUpdate = true;
            });

            bridgeMat.color.setHex(light ? 0x6b5d4c : 0xe6c896);
            bridgeMat.opacity = light ? 0.14 : 0.095;
            bridgeMat.blending = blend;
            bridgeMat.needsUpdate = true;

            // Particle shader
            starUniforms.uLightMode.value = light ? 1.0 : 0.0;
            starMat.blending = blend;
            starMat.needsUpdate = true;

            // Nebula cluster halos
            nebulaSprites.forEach(function (ns) {
                ns.mat.map = light
                    ? (ns.isCoral ? texCoralLight : texGoldLight)
                    : (ns.isCoral ? texCoralDark : texGoldDark);
                ns.mat.blending = blend;
                ns.mat.opacity = light ? (ns.isHero ? 0.90 : 0.72) : (ns.isHero ? 0.82 : 0.62);
                ns.mat.needsUpdate = true;
            });

            // Central Query Orb
            coreHaloMat.map = light ? texCoreLight : texCoreDark;
            coreHaloMat.blending = blend;
            coreHaloMat.opacity = light ? 0.88 : 1.0;
            coreHaloMat.needsUpdate = true;

            coreInnerMat.map = light ? texCoreLight : texCoreDark;
            coreInnerMat.blending = blend;
            coreInnerMat.opacity = light ? 0.95 : 1.0;
            coreInnerMat.needsUpdate = true;

            coreSphereMat.color.setHex(light ? 0xc85428 : 0xfffef6);

            // Traveling packets
            packets.forEach(function (pk) {
                var pHex = pk.kind === 'mint' ? bp.mintCore : (pk.kind === 'coral' ? bp.coralCore : bp.goldCore);
                pk.mat.color.setHex(pHex);
                pk.mat.blending = blend;
                pk.mat.opacity = light ? 0.88 : 0.92;
                pk.mat.needsUpdate = true;
            });
        }

        syncThemePalette();

        var themeObserver = new MutationObserver(syncThemePalette);
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        // =====================================================================
        // 8. INTERACTIVITY (Drag Orbit, Pointer Parallax, Click Pulse, Note Hover)
        // =====================================================================
        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var isDragging = false;
        var pointerDownX = 0;
        var pointerDownY = 0;
        var pointerMoved = false;

        var userYaw = 0;
        var userPitch = 0;
        var targetYaw = 0;
        var targetPitch = 0;
        var hoverX = 0;
        var hoverY = 0;
        var pulseStrength = 0;
        var activeNoteIdx = -1;

        function triggerPulse() {
            pulseStrength = 1.0;
        }

        stage.addEventListener('pointerdown', function (e) {
            isDragging = true;
            pointerMoved = false;
            pointerDownX = e.clientX;
            pointerDownY = e.clientY;
            stage.classList.add('is-dragging');
            if (stage.setPointerCapture) {
                try { stage.setPointerCapture(e.pointerId); } catch (err) {}
            }
        });

        stage.addEventListener('pointermove', function (e) {
            var rect = stage.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            }
            if (!isDragging) return;
            var dx = e.clientX - pointerDownX;
            var dy = e.clientY - pointerDownY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) pointerMoved = true;
            targetYaw += dx * 0.0085;
            targetPitch = Math.max(-0.55, Math.min(0.55, targetPitch + dy * 0.0065));
            pointerDownX = e.clientX;
            pointerDownY = e.clientY;
        });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            stage.classList.remove('is-dragging');
            if (!pointerMoved) {
                triggerPulse();
            }
        }

        stage.addEventListener('pointerup', endDrag);
        stage.addEventListener('pointercancel', endDrag);
        stage.addEventListener('pointerleave', function () {
            hoverX = 0;
            hoverY = 0;
            if (isDragging) {
                isDragging = false;
                stage.classList.remove('is-dragging');
            }
        });

        // Subtle Field Note row hover link: gently pulse & angle toward that note's semantic cluster
        var notesSection = document.getElementById('notes');
        if (notesSection) {
            var noteRows = notesSection.querySelectorAll('.ofl-note-row');
            noteRows.forEach(function (row, idx) {
                row.addEventListener('mouseenter', function () {
                    activeNoteIdx = idx;
                    pulseStrength = Math.max(pulseStrength, 0.65);
                });
                row.addEventListener('mouseleave', function () {
                    if (activeNoteIdx === idx) activeNoteIdx = -1;
                });
            });
        }

        // =====================================================================
        // 9. RESPONSIVE SIZING & VISIBILITY-GATED ANIMATION LOOP
        // =====================================================================
        function resize() {
            var w = stage.clientWidth || 780;
            var h = stage.clientHeight || 600;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            // Keep full original large scale (z=11.4) on desktop; only pull back if narrow mobile canvas requires it
            var tanHalfV = Math.tan((camera.fov * Math.PI / 180) / 2);
            var tanHalfH = tanHalfV * camera.aspect;
            var zForH = 4.58 / tanHalfH;
            camera.position.z = Math.max(11.4, zForH);
            camera.updateProjectionMatrix();
            starUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
        }

        resize();
        window.addEventListener('resize', resize);

        var isVisible = true;
        var isTabActive = !document.hidden;
        var rafId = 0;
        var clock = new THREE.Clock();
        var elapsed = 0;

        function syncLoop() {
            if (isVisible && isTabActive) {
                if (!rafId) {
                    clock.getDelta();
                    rafId = requestAnimationFrame(animate);
                }
            } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        }

        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    isVisible = entry.isIntersecting;
                    syncLoop();
                });
            }, { rootMargin: '120px 0px' });
            io.observe(stage);
        }

        document.addEventListener('visibilitychange', function () {
            isTabActive = !document.hidden;
            syncLoop();
        });

        function animate() {
            if (!isVisible || !isTabActive) {
                rafId = 0;
                return;
            }
            rafId = requestAnimationFrame(animate);

            var dt = Math.min(clock.getDelta(), 0.05);
            if (!reducedMotion) {
                elapsed += dt;
            }

            // Decay click/hover pulse wave
            if (pulseStrength > 0.002) {
                pulseStrength = Math.max(0, pulseStrength - dt * 0.85);
            } else {
                pulseStrength = 0;
            }

            starUniforms.uTime.value = elapsed;
            starUniforms.uPulse.value = pulseStrength;

            // Smooth slow orbital drift + interactive drag & hover parallax
            var autoYaw = reducedMotion ? 0 : Math.sin(elapsed * 0.22) * 0.22 + elapsed * 0.055;
            var autoPitch = reducedMotion ? 0 : Math.sin(elapsed * 0.31) * 0.045;
            var noteYawBias = activeNoteIdx === 0 ? 0.16 : (activeNoteIdx === 1 ? -0.16 : (activeNoteIdx === 2 ? -0.06 : 0));

            userYaw += (targetYaw - userYaw) * 0.09;
            userPitch += (targetPitch - userPitch) * 0.09;

            root.rotation.y = autoYaw + userYaw + hoverX * 0.12 + noteYawBias;
            root.rotation.x = 0.08 + autoPitch + userPitch + hoverY * 0.09;

            // Gentle counter-drift on the polar disc ticks for living astronomical precision
            if (!reducedMotion) {
                polarDisc.rotation.y = elapsed * 0.032;
            }

            // Breathing central query core
            var corePulse = 1.0 + Math.sin(elapsed * 2.4) * 0.065 + pulseStrength * 0.32;
            coreHalo.scale.set(1.95 * corePulse, 1.95 * corePulse, 1);
            coreInner.scale.set(0.76 * corePulse, 0.76 * corePulse, 1);

            // Subtle breathing on nebula halos
            nebulaSprites.forEach(function (ns, i) {
                var b = 1.0 + Math.sin(elapsed * 1.4 + i * 1.1) * 0.05 + pulseStrength * 0.14;
                ns.sprite.scale.set(ns.baseScale * b, ns.baseScale * b, 1);
            });

            // Animate traveling semantic packets along the similarity beams
            packets.forEach(function (pk) {
                var t = (elapsed * pk.speed + pk.offset) % 1.0;
                pk.curve.getPoint(t, pk.mesh.position);
                var fade = Math.sin(t * Math.PI);
                var pScale = (0.55 + fade * 0.75) * (1.0 + pulseStrength * 0.5);
                pk.mesh.scale.setScalar(pScale);
            });

            renderer.render(scene, camera);
        }

        // Render initial frame immediately and start loop
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
    }

    function tryMount() {
        var pane = document.querySelector('#notes .ofl-notes-art-pane');
        if (pane) {
            buildConstellation(pane);
            return true;
        }
        return false;
    }

    function boot() {
        if (tryMount()) return;
        // studio_editorial.js injects #notes on DOMContentLoaded — observe briefly until ready
        var attempts = 0;
        var timer = setInterval(function () {
            attempts++;
            if (tryMount() || attempts > 40) {
                clearInterval(timer);
            }
        }, 80);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
