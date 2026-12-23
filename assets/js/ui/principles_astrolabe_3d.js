/* ==========================================================================
   OPENFRONTIER LABS · OUR PRINCIPLES 3D KINETIC BRASS ASTROLABE & SCALE
   Real-time Three.js WebGL sculpture matching the exact architectural
   silhouette: top brass drafting compass, rotating 3D gimbal astrolabe,
   harmonic balance scale with sculpted geometric weights, carved triple-arch
   stone aqueduct base, and backlit terracotta/mint quadrant discs.
   ========================================================================== */

(function () {
    'use strict';

    function createBrushedMetalTextures() {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, size, size);

        for (let y = 0; y < size; y++) {
            const v = 112 + Math.floor(Math.random() * 34);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(0, y, size, 1);
        }
        for (let i = 0; i < 420; i++) {
            const y = Math.random() * size;
            const alpha = 0.04 + Math.random() * 0.1;
            ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
            ctx.fillRect(0, y, size, 1);
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 2);
        return tex;
    }

    function createStoneTextures() {
        const size = 256;
        const darkCanvas = document.createElement('canvas');
        darkCanvas.width = size;
        darkCanvas.height = size;
        const dctx = darkCanvas.getContext('2d');

        const lightCanvas = document.createElement('canvas');
        lightCanvas.width = size;
        lightCanvas.height = size;
        const lctx = lightCanvas.getContext('2d');

        const bumpCanvas = document.createElement('canvas');
        bumpCanvas.width = size;
        bumpCanvas.height = size;
        const bctx = bumpCanvas.getContext('2d');

        // Dark Mode: weathered obsidian-slate stone
        dctx.fillStyle = '#2d302e';
        dctx.fillRect(0, 0, size, size);
        // Light Mode: warm Roman travertine / carved limestone
        lctx.fillStyle = '#d7cfc1';
        lctx.fillRect(0, 0, size, size);
        bctx.fillStyle = '#808080';
        bctx.fillRect(0, 0, size, size);

        // Subtle horizontal travertine sedimentary veining for Light Mode
        for (let i = 0; i < 42; i++) {
            const y = Math.random() * size;
            const h = 1 + Math.random() * 2.5;
            const warm = 186 + Math.floor(Math.random() * 34);
            lctx.fillStyle = `rgba(${warm}, ${warm - 7}, ${warm - 18}, 0.22)`;
            lctx.fillRect(0, y, size, h);
        }

        // Fine weathered stone grain shared across both themes
        for (let i = 0; i < 6000; i++) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            const r = 1 + Math.random() * 2.4;
            const shade = 28 + Math.floor(Math.random() * 44);
            dctx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade}, 0.42)`;
            dctx.fillRect(x, y, r, r);

            const lShade = 176 + Math.floor(Math.random() * 52);
            lctx.fillStyle = `rgba(${lShade}, ${lShade - 6}, ${lShade - 16}, 0.36)`;
            lctx.fillRect(x, y, r, r);

            const bv = 75 + Math.floor(Math.random() * 105);
            bctx.fillStyle = `rgba(${bv},${bv},${bv},0.5)`;
            bctx.fillRect(x, y, r, r);
        }

        // Carved ashlar masonry courses
        const rows = 8;
        const rowH = size / rows;
        dctx.strokeStyle = 'rgba(10, 11, 10, 0.72)';
        dctx.lineWidth = 1.6;
        lctx.strokeStyle = 'rgba(84, 75, 62, 0.46)';
        lctx.lineWidth = 1.6;
        bctx.strokeStyle = 'rgba(15, 15, 15, 0.85)';
        bctx.lineWidth = 2.2;

        for (let r = 0; r < rows; r++) {
            const y = r * rowH;
            [dctx, lctx, bctx].forEach((ctx) => {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(size, y);
                ctx.stroke();
            });

            const cols = 4;
            const colW = size / cols;
            const offset = (r % 2) * (colW * 0.5);
            for (let c = 0; c <= cols; c++) {
                const x = (c * colW + offset) % size;
                [dctx, lctx, bctx].forEach((ctx) => {
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x, y + rowH);
                    ctx.stroke();
                });
            }
        }

        const darkColorTex = new THREE.CanvasTexture(darkCanvas);
        darkColorTex.encoding = THREE.sRGBEncoding;
        darkColorTex.wrapS = THREE.RepeatWrapping;
        darkColorTex.wrapT = THREE.RepeatWrapping;
        darkColorTex.repeat.set(2.2, 1.4);

        const lightColorTex = new THREE.CanvasTexture(lightCanvas);
        lightColorTex.encoding = THREE.sRGBEncoding;
        lightColorTex.wrapS = THREE.RepeatWrapping;
        lightColorTex.wrapT = THREE.RepeatWrapping;
        lightColorTex.repeat.set(2.2, 1.4);

        const bumpTex = new THREE.CanvasTexture(bumpCanvas);
        bumpTex.wrapS = THREE.RepeatWrapping;
        bumpTex.wrapT = THREE.RepeatWrapping;
        bumpTex.repeat.set(2.2, 1.4);

        return { darkColorTex, lightColorTex, bumpTex };
    }

    function createContactShadowTexture() {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.04, size * 0.5, size * 0.5, size * 0.5);
        grad.addColorStop(0.0, 'rgba(20, 17, 13, 0.72)');
        grad.addColorStop(0.45, 'rgba(20, 17, 13, 0.30)');
        grad.addColorStop(0.78, 'rgba(20, 17, 13, 0.08)');
        grad.addColorStop(1.0, 'rgba(20, 17, 13, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        return tex;
    }

    function createStudioEnvMap(renderer, isLight) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();

        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(isLight ? 0xe4ddd0 : 0x0b0a09);

        const addLightPanel = (color, intensity, pos, scale, rot) => {
            const mat = new THREE.MeshBasicMaterial({
                color: new THREE.Color(color).multiplyScalar(intensity),
                side: THREE.DoubleSide
            });
            const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
            mesh.position.set(pos[0], pos[1], pos[2]);
            mesh.scale.set(scale[0], scale[1], 1);
            if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
            mesh.lookAt(0, 0, 0);
            envScene.add(mesh);
        };

        if (isLight) {
            // Bright airy architectural gallery daylight studio for warm alabaster paper
            addLightPanel(0xfff9ec, 2.05, [-1, 8, 5], [10, 4.4]);
            addLightPanel(0xf3a17c, 1.45, [-8, 3, 4], [7.0, 7.0]);
            addLightPanel(0xa2e5c1, 1.15, [8, -1.5, 4], [6.0, 6.0]);
            addLightPanel(0xffffff, 1.85, [2.5, 5, 8], [4.2, 2.2]);
            addLightPanel(0xcabca4, 1.05, [0, -7, 4], [10, 5.5]);
            addLightPanel(0x6d5633, 0.55, [-5, -3, 6], [3.2, 2.4]);
        } else {
            // Warm golden overhead key strip for rich burnished brass highlights
            addLightPanel(0xffe4ad, 2.3, [-1, 8, 5], [9, 3.6]);
            // Warm terracotta-amber left softbox
            addLightPanel(0xf08556, 1.85, [-8, 3, 4], [6.5, 6.5]);
            // Soft mint-emerald right rim panel
            addLightPanel(0x8be0b4, 1.35, [8, -1.5, 4], [5.5, 5.5]);
            // Crisp front-top specular strip for beveled brass edges
            addLightPanel(0xfff1cf, 2.0, [2.5, 5, 8], [3.6, 1.9]);
            // Deep warm bronze bottom bounce
            addLightPanel(0x523f24, 0.65, [0, -7, 4], [9, 4.5]);
        }

        const envRT = pmrem.fromScene(envScene, 0.04);
        pmrem.dispose();
        return envRT.texture;
    }

    function buildTripleArchStoneBase(stoneMat, darkStoneMat) {
        const group = new THREE.Group();

        // Main arched facade extruded with 3 real semicircular Roman arches
        const width = 3.84;
        const height = 1.42;
        const halfW = width * 0.5;
        const archR = 0.41;
        const archCenterY = 0.56;
        const archCentersX = [-1.14, 0, 1.14];

        const shape = new THREE.Shape();
        shape.moveTo(-halfW, 0);
        shape.lineTo(halfW, 0);
        shape.lineTo(halfW, height);
        shape.lineTo(-halfW, height);
        shape.closePath();

        // Cut out 3 semicircular arched openings
        archCentersX.forEach((ax) => {
            const hole = new THREE.Path();
            hole.moveTo(ax - archR, 0.01);
            hole.lineTo(ax - archR, archCenterY);
            hole.absarc(ax, archCenterY, archR, Math.PI, 0, true);
            hole.lineTo(ax + archR, 0.01);
            hole.closePath();
            shape.holes.push(hole);
        });

        const extrudeDepth = 0.62;
        const facadeGeo = new THREE.ExtrudeGeometry(shape, {
            depth: extrudeDepth,
            bevelEnabled: true,
            bevelThickness: 0.028,
            bevelSize: 0.022,
            bevelSegments: 2,
            curveSegments: 28
        });
        facadeGeo.translate(0, 0, -extrudeDepth * 0.5);
        const facade = new THREE.Mesh(facadeGeo, stoneMat);
        group.add(facade);

        // Recessed inner dark arch liners & raised front archivolt rings + keystones
        archCentersX.forEach((ax) => {
            const ringShape = new THREE.Shape();
            ringShape.absarc(0, 0, archR + 0.085, 0, Math.PI, false);
            ringShape.absarc(0, 0, archR - 0.01, Math.PI, 0, true);
            ringShape.closePath();

            const ringGeo = new THREE.ExtrudeGeometry(ringShape, {
                depth: 0.06,
                bevelEnabled: true,
                bevelThickness: 0.014,
                bevelSize: 0.012,
                bevelSegments: 2,
                curveSegments: 28
            });
            const frontRing = new THREE.Mesh(ringGeo, darkStoneMat);
            frontRing.position.set(ax, archCenterY, extrudeDepth * 0.5 - 0.005);
            group.add(frontRing);

            const backRing = frontRing.clone();
            backRing.position.z = -extrudeDepth * 0.5 - 0.055;
            group.add(backRing);

            // Tapered keystone at crown of each arch
            const ksGeo = new THREE.BoxGeometry(0.14, 0.19, extrudeDepth + 0.11);
            const ks = new THREE.Mesh(ksGeo, stoneMat);
            ks.position.set(ax, archCenterY + archR + 0.045, 0);
            group.add(ks);
        });

        // Four vertical pilasters with classical capitals and bases between/flanking arches
        const pierXs = [-1.72, -0.57, 0.57, 1.72];
        pierXs.forEach((px) => {
            const shaft = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, height - 0.08, extrudeDepth + 0.09),
                stoneMat
            );
            shaft.position.set(px, height * 0.5, 0);
            group.add(shaft);

            // Pier impost / capital molding
            const cap = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.09, extrudeDepth + 0.16),
                darkStoneMat
            );
            cap.position.set(px, archCenterY + 0.02, 0);
            group.add(cap);

            // Pier base block
            const pBase = new THREE.Mesh(
                new THREE.BoxGeometry(0.33, 0.14, extrudeDepth + 0.18),
                darkStoneMat
            );
            pBase.position.set(px, 0.08, 0);
            group.add(pBase);
        });

        // Stepped classical upper cornice / entablature
        const frieze = new THREE.Mesh(
            new THREE.BoxGeometry(width + 0.12, 0.12, extrudeDepth + 0.14),
            darkStoneMat
        );
        frieze.position.set(0, height + 0.05, 0);
        group.add(frieze);

        const cornice = new THREE.Mesh(
            new THREE.BoxGeometry(width + 0.28, 0.11, extrudeDepth + 0.26),
            stoneMat
        );
        cornice.position.set(0, height + 0.16, 0);
        group.add(cornice);

        // Stepped foundation plinth at the bottom
        const stepTop = new THREE.Mesh(
            new THREE.BoxGeometry(width + 0.18, 0.13, extrudeDepth + 0.2),
            darkStoneMat
        );
        stepTop.position.set(0, -0.06, 0);
        group.add(stepTop);

        const stepBottom = new THREE.Mesh(
            new THREE.BoxGeometry(width + 0.36, 0.15, extrudeDepth + 0.32),
            stoneMat
        );
        stepBottom.position.set(0, -0.2, 0);
        group.add(stepBottom);

        // Center stone pedestal block supporting the brass balance pillar
        const centerPlinth = new THREE.Mesh(
            new THREE.BoxGeometry(0.76, 0.12, 0.68),
            darkStoneMat
        );
        centerPlinth.position.set(0, height + 0.26, 0);
        group.add(centerPlinth);

        return group;
    }

    function buildTurnedBrassPillar(brassMat, darkBrassMat) {
        const pts = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.34, 0.0),
            new THREE.Vector2(0.34, 0.06),
            new THREE.Vector2(0.26, 0.10),
            new THREE.Vector2(0.22, 0.16),
            new THREE.Vector2(0.14, 0.24),
            new THREE.Vector2(0.11, 0.42),
            new THREE.Vector2(0.17, 0.50),
            new THREE.Vector2(0.11, 0.58),
            new THREE.Vector2(0.085, 0.96),
            new THREE.Vector2(0.15, 1.04),
            new THREE.Vector2(0.10, 1.12),
            new THREE.Vector2(0.075, 1.24),
            new THREE.Vector2(0.13, 1.32),
            new THREE.Vector2(0.0, 1.36)
        ];
        const geo = new THREE.LatheGeometry(pts, 36);
        const pillar = new THREE.Mesh(geo, brassMat);

        const group = new THREE.Group();
        group.add(pillar);

        // Dark bronze accent collar rings
        [0.16, 0.50, 1.04].forEach((y, idx) => {
            const r = idx === 0 ? 0.23 : idx === 1 ? 0.175 : 0.155;
            const collar = new THREE.Mesh(
                new THREE.TorusGeometry(r, 0.018, 12, 32),
                darkBrassMat
            );
            collar.rotation.x = Math.PI * 0.5;
            collar.position.y = y;
            group.add(collar);
        });

        return group;
    }

    function buildScalePan(side, brassMat, darkBrassMat, obsidianMat, glassMat) {
        const panGroup = new THREE.Group();

        // Top suspension ring
        const hookRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.048, 0.012, 10, 20),
            brassMat
        );
        panGroup.add(hookRing);

        // 3 brass suspension rods descending to the saucer rim
        const panY = -0.96;
        const panR = 0.45;
        const rodMat = darkBrassMat;
        for (let i = 0; i < 3; i++) {
            const angle = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const endX = Math.cos(angle) * (panR - 0.03);
            const endZ = Math.sin(angle) * (panR - 0.03);
            const start = new THREE.Vector3(0, -0.04, 0);
            const end = new THREE.Vector3(endX, panY + 0.02, endZ);
            const dir = new THREE.Vector3().subVectors(end, start);
            const len = dir.length();

            const rod = new THREE.Mesh(
                new THREE.CylinderGeometry(0.009, 0.009, len, 8),
                rodMat
            );
            rod.position.copy(start).addScaledVector(dir, 0.5);
            rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
            panGroup.add(rod);
        }

        // Concave turned brass saucer pan
        const saucerPts = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.18, 0.01),
            new THREE.Vector2(0.35, 0.055),
            new THREE.Vector2(panR, 0.115),
            new THREE.Vector2(panR + 0.025, 0.115),
            new THREE.Vector2(0.36, 0.03),
            new THREE.Vector2(0.18, -0.02),
            new THREE.Vector2(0.0, -0.025)
        ];
        const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 36), brassMat);
        saucer.position.y = panY - 0.07;
        panGroup.add(saucer);

        // Sculpted geometric weights sitting inside each pan (matching mockup #3)
        if (side === 'left') {
            const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.145, 28, 20), obsidianMat);
            sphere.position.set(0.14, panY + 0.09, 0.04);
            panGroup.add(sphere);

            const pyramid = new THREE.Mesh(new THREE.ConeGeometry(0.155, 0.28, 4), darkBrassMat);
            pyramid.position.set(-0.14, panY + 0.11, 0.02);
            pyramid.rotation.y = Math.PI * 0.25;
            panGroup.add(pyramid);

            const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), glassMat);
            prism.position.set(-0.01, panY + 0.08, -0.14);
            panGroup.add(prism);
        } else {
            const tetra = new THREE.Mesh(new THREE.ConeGeometry(0.185, 0.30, 4), obsidianMat);
            tetra.position.set(-0.11, panY + 0.12, 0.02);
            tetra.rotation.y = Math.PI * 0.2;
            panGroup.add(tetra);

            const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.135, 0), glassMat);
            crystal.position.set(0.15, panY + 0.09, 0.05);
            panGroup.add(crystal);

            const cube = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), brassMat);
            cube.position.set(0.02, panY + 0.06, -0.15);
            cube.rotation.set(0.2, 0.6, 0.15);
            panGroup.add(cube);
        }

        return panGroup;
    }

    function buildAstrolabe(brassMat, darkBrassMat, obsidianMat, accentMat) {
        const root = new THREE.Group();

        // 1. Outer heavy machined meridian ring with 48 radial ticks & cardinal rivets
        const outerR = 0.98;
        const outerRing = new THREE.Mesh(
            new THREE.TorusGeometry(outerR, 0.058, 18, 72),
            brassMat
        );
        root.add(outerRing);

        const innerLip = new THREE.Mesh(
            new THREE.TorusGeometry(outerR - 0.08, 0.018, 12, 64),
            darkBrassMat
        );
        root.add(innerLip);

        // Degree ticks on the outer bezel face
        const tickGeo = new THREE.BoxGeometry(0.014, 0.055, 0.022);
        const majorTickGeo = new THREE.BoxGeometry(0.022, 0.088, 0.032);
        for (let i = 0; i < 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const isMajor = i % 4 === 0;
            const tick = new THREE.Mesh(isMajor ? majorTickGeo : tickGeo, isMajor ? brassMat : darkBrassMat);
            const r = outerR - 0.005;
            tick.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.055);
            tick.rotation.z = a - Math.PI * 0.5;
            root.add(tick);
        }

        // Crosshair meridian struts on outer housing
        const vBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, outerR * 1.92, 10), darkBrassMat);
        root.add(vBar);
        const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, outerR * 1.92, 10), darkBrassMat);
        hBar.rotation.z = Math.PI * 0.5;
        root.add(hBar);

        // 2. Rotating Gimbal Ring 1 (Brushed Gold)
        const gimbal1 = new THREE.Group();
        const g1Ring = new THREE.Mesh(new THREE.TorusGeometry(0.80, 0.036, 16, 64), brassMat);
        gimbal1.add(g1Ring);
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const stud = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), darkBrassMat);
            stud.position.set(Math.cos(a) * 0.80, Math.sin(a) * 0.80, 0.034);
            gimbal1.add(stud);
        }
        // Gimbal pivot pins connecting to outer ring
        [-0.89, 0.89].forEach((px) => {
            const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.16, 10), brassMat);
            pin.rotation.z = Math.PI * 0.5;
            pin.position.x = px;
            gimbal1.add(pin);
        });
        root.add(gimbal1);

        // 3. Rotating Gimbal Ring 2 (Antique Bronze + Eccentric Ecliptic Ring)
        const gimbal2 = new THREE.Group();
        const g2Ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 16, 56), darkBrassMat);
        gimbal2.add(g2Ring);

        // Offset zodiac / ecliptic ring inside gimbal 2
        const ecliptic = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.022, 14, 48), brassMat);
        ecliptic.position.set(0.11, 0.08, 0.02);
        gimbal2.add(ecliptic);

        // Rete filigree star-pointers
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.3;
            const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.16, 4), brassMat);
            pointer.position.set(Math.cos(a) * 0.51, Math.sin(a) * 0.51, 0.01);
            pointer.rotation.z = a + Math.PI * 0.5;
            gimbal2.add(pointer);
        }
        root.add(gimbal2);

        // 4. Inner Rotating Alidade Needle & Core Hub
        const innerCore = new THREE.Group();
        const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.024, 14, 48), brassMat);
        innerCore.add(coreRing);

        // Precision tapered alidade pointer bar
        const needle = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.036, 0.028), brassMat);
        needle.position.z = 0.045;
        needle.rotation.z = Math.PI * 0.22;
        innerCore.add(needle);

        // Central layered hub boss + terracotta jewel pivot
        const hubBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.11, 28), darkBrassMat);
        hubBase.rotation.x = Math.PI * 0.5;
        innerCore.add(hubBase);

        const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.14, 24), obsidianMat);
        hubCap.rotation.x = Math.PI * 0.5;
        innerCore.add(hubCap);

        const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 16), accentMat);
        jewel.position.z = 0.072;
        innerCore.add(jewel);

        root.add(innerCore);

        return { root, gimbal1, gimbal2, innerCore };
    }

    function buildDraftingCompass(brassMat, darkBrassMat, steelMat) {
        const compass = new THREE.Group();

        // Top sculpted hinge knuckle (at local y = 0)
        const hingeOuter = new THREE.Mesh(
            new THREE.CylinderGeometry(0.20, 0.20, 0.18, 32),
            brassMat
        );
        hingeOuter.rotation.x = Math.PI * 0.5;
        compass.add(hingeOuter);

        const hingeRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.20, 0.026, 12, 32),
            darkBrassMat
        );
        hingeRing.position.z = 0.075;
        compass.add(hingeRing);

        const hingePin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.075, 0.075, 0.23, 20),
            darkBrassMat
        );
        hingePin.rotation.x = Math.PI * 0.5;
        compass.add(hingePin);

        // Knurled top grip handle finial above hinge
        const finialStem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.06, 0.24, 16),
            brassMat
        );
        finialStem.position.y = 0.26;
        compass.add(finialStem);

        const finialCap = new THREE.Mesh(
            new THREE.SphereGeometry(0.068, 18, 14),
            brassMat
        );
        finialCap.position.y = 0.38;
        compass.add(finialCap);

        // Left & Right tapered beveled brass compass legs framing the astrolabe
        const legLen = 2.86;
        const spreadAngle = 0.74; // ~42 deg on each side matching mockup #3

        const makeLeg = (sign) => {
            const legGroup = new THREE.Group();

            // Tapered brass upper leg blade
            const bladeShape = new THREE.Shape();
            bladeShape.moveTo(-0.075, 0);
            bladeShape.lineTo(0.075, 0);
            bladeShape.lineTo(0.032, -legLen * 0.82);
            bladeShape.lineTo(-0.032, -legLen * 0.82);
            bladeShape.closePath();

            const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
                depth: 0.09,
                bevelEnabled: true,
                bevelThickness: 0.018,
                bevelSize: 0.014,
                bevelSegments: 2
            });
            bladeGeo.translate(0, 0, -0.045);
            const blade = new THREE.Mesh(bladeGeo, brassMat);
            legGroup.add(blade);

            // Recessed dark bronze center fuller groove along the leg
            const groove = new THREE.Mesh(
                new THREE.BoxGeometry(0.028, legLen * 0.56, 0.115),
                darkBrassMat
            );
            groove.position.y = -legLen * 0.36;
            legGroup.add(groove);

            // Clamp collar + sharp steel divider needle point
            const clamp = new THREE.Mesh(
                new THREE.CylinderGeometry(0.048, 0.042, 0.14, 14),
                darkBrassMat
            );
            clamp.position.y = -legLen * 0.82;
            legGroup.add(clamp);

            const needle = new THREE.Mesh(
                new THREE.ConeGeometry(0.024, legLen * 0.22, 12),
                steelMat
            );
            needle.rotation.x = Math.PI;
            needle.position.y = -legLen * 0.93;
            legGroup.add(needle);

            legGroup.position.set(sign * 0.06, -0.04, 0.05);
            legGroup.rotation.z = sign * spreadAngle;
            return legGroup;
        };

        compass.add(makeLeg(-1));
        compass.add(makeLeg(1));

        // Curved brass calibration wing-arc between the two legs
        const wingArc = new THREE.Mesh(
            new THREE.TorusGeometry(1.42, 0.022, 10, 48, 1.32),
            darkBrassMat
        );
        wingArc.rotation.z = -Math.PI * 0.5 - 0.66;
        wingArc.position.z = -0.04;
        compass.add(wingArc);

        return compass;
    }

    function mountPrinciplesAstrolabe3D() {
        if (typeof window.THREE === 'undefined') return;
        const pane = document.querySelector('#principles .ofl-principles-art-pane');
        if (!pane || pane.dataset.ofl3dMounted === '1') return;

        // Check WebGL support cleanly before hiding fallback art
        let testCanvas = document.createElement('canvas');
        let gl = null;
        try {
            gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
        } catch (_) {
            gl = null;
        }
        testCanvas = null;
        if (!gl) return;

        pane.dataset.ofl3dMounted = '1';
        pane.classList.add('ofl-principles-3d-active');

        const stage = document.createElement('div');
        stage.className = 'ofl-principles-3d-stage';
        stage.setAttribute('role', 'img');
        stage.setAttribute('aria-label', 'Interactive 3D Kinetic Brass Astrolabe, Balance Scale, and Architectural Stone Base');
        stage.title = 'Drag to orbit 3D sculpture · Click to spin astrolabe';
        pane.appendChild(stage);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.96;
        renderer.domElement.className = 'ofl-principles-3d-canvas';
        stage.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
        camera.position.set(0, -0.04, 10.75);
        camera.lookAt(0, -0.08, 0);

        // Dual PMREM studio environment maps (Dark museum vs Light gallery daylight)
        const envMapDark = createStudioEnvMap(renderer, false);
        const envMapLight = createStudioEnvMap(renderer, true);
        scene.environment = envMapDark;

        // Dramatic museum studio lighting (dynamically adapted per theme in syncThemePalette)
        const hemiLight = new THREE.HemisphereLight(0xffe9c2, 0x181715, 0.65);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffe2b0, 1.65);
        keyLight.position.set(-4.2, 6.8, 6.2);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xffcfa3, 0.72);
        fillLight.position.set(5.5, 2.2, 4.8);
        scene.add(fillLight);

        const terracottaGlow = new THREE.PointLight(0xe87b56, 1.8, 10);
        terracottaGlow.position.set(-2.3, 1.3, -0.35);
        scene.add(terracottaGlow);

        const mintGlow = new THREE.PointLight(0x92e2b8, 1.65, 10);
        mintGlow.position.set(2.3, -1.1, -0.35);
        scene.add(mintGlow);

        const rimLight = new THREE.DirectionalLight(0xf6dfba, 0.95);
        rimLight.position.set(0.5, 4.2, -6.5);
        scene.add(rimLight);

        // Materials
        const metalTex = createBrushedMetalTextures();
        const stoneTex = createStoneTextures();
        const shadowTex = createContactShadowTexture();

        const srgb = (hex) => new THREE.Color(hex).convertSRGBToLinear();

        const brassMat = new THREE.MeshStandardMaterial({
            color: srgb(0xd4a654),
            metalness: 0.90,
            roughness: 0.27,
            roughnessMap: metalTex,
            bumpMap: metalTex,
            bumpScale: 0.013,
            envMapIntensity: 1.45
        });

        const darkBrassMat = new THREE.MeshStandardMaterial({
            color: srgb(0x6e5126),
            metalness: 0.86,
            roughness: 0.34,
            roughnessMap: metalTex,
            bumpMap: metalTex,
            bumpScale: 0.015,
            envMapIntensity: 1.25
        });

        const steelMat = new THREE.MeshStandardMaterial({
            color: srgb(0xb8b1a0),
            metalness: 0.92,
            roughness: 0.24,
            envMapIntensity: 1.25
        });

        const obsidianMat = new THREE.MeshStandardMaterial({
            color: srgb(0x1a1918),
            metalness: 0.58,
            roughness: 0.22,
            envMapIntensity: 1.3
        });

        const glassMat = new THREE.MeshPhysicalMaterial({
            color: srgb(0xf4dec6),
            metalness: 0.1,
            roughness: 0.14,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1,
            envMapIntensity: 1.4
        });

        const accentMat = new THREE.MeshStandardMaterial({
            color: srgb(0xd97757),
            emissive: srgb(0xd97757),
            emissiveIntensity: 0.55,
            metalness: 0.25,
            roughness: 0.3
        });

        const stoneMat = new THREE.MeshStandardMaterial({
            color: srgb(0x6c716b),
            map: stoneTex.darkColorTex,
            bumpMap: stoneTex.bumpTex,
            bumpScale: 0.06,
            roughness: 0.86,
            metalness: 0.07,
            envMapIntensity: 0.55
        });

        const darkStoneMat = new THREE.MeshStandardMaterial({
            color: srgb(0x454945),
            map: stoneTex.darkColorTex,
            bumpMap: stoneTex.bumpTex,
            bumpScale: 0.055,
            roughness: 0.88,
            metalness: 0.08,
            envMapIntensity: 0.45
        });

        // Root sculpture group
        const sculpture = new THREE.Group();
        scene.add(sculpture);

        // 0. Backlit Terracotta (top-left) & Mint (bottom-right) Quadrant Discs behind sculpture
        const discsGroup = new THREE.Group();
        discsGroup.position.set(0, 0.06, -1.08);

        const terracottaDiscMat = new THREE.MeshBasicMaterial({
            color: srgb(0xe87b56),
            side: THREE.DoubleSide,
            toneMapped: false
        });
        const terracottaDisc = new THREE.Mesh(
            new THREE.CircleGeometry(2.38, 72, Math.PI * 0.5, Math.PI * 0.5),
            terracottaDiscMat
        );
        terracottaDisc.position.set(-0.02, 0.14, 0);
        discsGroup.add(terracottaDisc);

        const mintDiscMat = new THREE.MeshBasicMaterial({
            color: srgb(0x92e2b8),
            side: THREE.DoubleSide,
            toneMapped: false
        });
        const mintDisc = new THREE.Mesh(
            new THREE.CircleGeometry(2.44, 72, Math.PI * 1.5, Math.PI * 0.5),
            mintDiscMat
        );
        mintDisc.position.set(0.02, 0.08, -0.01);
        discsGroup.add(mintDisc);

        sculpture.add(discsGroup);

        // 1. Bottom Architectural Triple-Arch Stone Base + Grounded Contact Shadow
        const stoneBase = buildTripleArchStoneBase(stoneMat, darkStoneMat);
        stoneBase.position.set(0, -2.62, 0);
        sculpture.add(stoneBase);

        const contactShadowMat = new THREE.MeshBasicMaterial({
            map: shadowTex,
            transparent: true,
            opacity: 0.36,
            depthWrite: false,
            toneMapped: false
        });
        const contactShadow = new THREE.Mesh(
            new THREE.PlaneGeometry(4.85, 1.75),
            contactShadowMat
        );
        contactShadow.rotation.x = -Math.PI * 0.5;
        contactShadow.position.set(0, -2.905, 0);
        sculpture.add(contactShadow);

        // 2. Central Turned Brass Balance Scale Column
        const pillar = buildTurnedBrassPillar(brassMat, darkBrassMat);
        pillar.position.set(0, -0.94, 0);
        sculpture.add(pillar);

        // 3. Rocking Balance Beam & Hanging Pans
        const beamPivot = new THREE.Group();
        beamPivot.position.set(0, 0.24, 0);
        sculpture.add(beamPivot);

        const beamSpan = 2.94;
        const beamMain = new THREE.Mesh(
            new THREE.BoxGeometry(beamSpan, 0.068, 0.072),
            brassMat
        );
        beamPivot.add(beamMain);

        // Central diamond fulcrum boss
        const fulcrum = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.13, 0),
            darkBrassMat
        );
        fulcrum.scale.set(1.0, 1.25, 0.72);
        beamPivot.add(fulcrum);

        // Decorative end finials on the balance beam
        [-beamSpan * 0.5, beamSpan * 0.5].forEach((bx) => {
            const endBall = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), brassMat);
            endBall.position.set(bx, 0, 0);
            beamPivot.add(endBall);
        });

        const leftPan = buildScalePan('left', brassMat, darkBrassMat, obsidianMat, glassMat);
        leftPan.position.set(-beamSpan * 0.47, -0.03, 0);
        beamPivot.add(leftPan);

        const rightPan = buildScalePan('right', brassMat, darkBrassMat, obsidianMat, glassMat);
        rightPan.position.set(beamSpan * 0.47, -0.03, 0);
        beamPivot.add(rightPan);

        // 4. Upper-Center Kinetic Brass Astrolabe
        const astrolabe = buildAstrolabe(brassMat, darkBrassMat, obsidianMat, accentMat);
        astrolabe.root.position.set(0, 1.38, 0.08);
        sculpture.add(astrolabe.root);

        // 5. Top Arching Brass Drafting Compass
        const compass = buildDraftingCompass(brassMat, darkBrassMat, steelMat);
        compass.position.set(0, 2.74, 0.14);
        sculpture.add(compass);

        // Dual-theme studio palette & lighting sync (Light gallery travertine vs Dark museum obsidian)
        function syncThemePalette() {
            const isLight = document.body.classList.contains('light-mode');

            scene.environment = isLight ? envMapLight : envMapDark;

            const targetStoneMap = isLight ? stoneTex.lightColorTex : stoneTex.darkColorTex;
            if (stoneMat.map !== targetStoneMap) {
                stoneMat.map = targetStoneMap;
                stoneMat.needsUpdate = true;
            }
            if (darkStoneMat.map !== targetStoneMap) {
                darkStoneMat.map = targetStoneMap;
                darkStoneMat.needsUpdate = true;
            }

            // Architectural stone: warm Roman travertine in Light Mode, obsidian-slate in Dark Mode
            stoneMat.color.copy(srgb(isLight ? 0xc6bba7 : 0x6c716b));
            stoneMat.roughness = isLight ? 0.85 : 0.86;
            stoneMat.envMapIntensity = isLight ? 0.36 : 0.55;

            darkStoneMat.color.copy(srgb(isLight ? 0x8c816f : 0x454945));
            darkStoneMat.roughness = isLight ? 0.88 : 0.88;
            darkStoneMat.envMapIntensity = isLight ? 0.30 : 0.45;

            // Antique brushed brass & bronze tuned for crisp contrast against alabaster & obsidian
            brassMat.color.copy(srgb(isLight ? 0xb6802b : 0xd4a654));
            brassMat.roughness = isLight ? 0.26 : 0.27;
            brassMat.envMapIntensity = isLight ? 1.08 : 1.45;

            darkBrassMat.color.copy(srgb(isLight ? 0x523714 : 0x6e5126));
            darkBrassMat.roughness = isLight ? 0.33 : 0.34;
            darkBrassMat.envMapIntensity = isLight ? 0.98 : 1.25;

            steelMat.color.copy(srgb(isLight ? 0x827d74 : 0xb8b1a0));
            obsidianMat.color.copy(srgb(isLight ? 0x262422 : 0x1a1918));
            obsidianMat.envMapIntensity = isLight ? 0.95 : 1.3;
            glassMat.color.copy(srgb(isLight ? 0xe4c5a6 : 0xf4dec6));

            // Editorial risograph quadrant discs
            terracottaDiscMat.color.copy(srgb(isLight ? 0xde7553 : 0xe87b56));
            mintDiscMat.color.copy(srgb(isLight ? 0x82d4a9 : 0x92e2b8));

            // Studio lighting rig: airy gallery daylight vs dramatic museum spotlight
            hemiLight.color.setHex(isLight ? 0xfff9ee : 0xffe9c2);
            hemiLight.groundColor.setHex(isLight ? 0xb5a892 : 0x181715);
            hemiLight.intensity = isLight ? 0.82 : 0.65;

            keyLight.color.setHex(isLight ? 0xfff0d4 : 0xffe2b0);
            keyLight.intensity = isLight ? 1.52 : 1.65;

            fillLight.color.setHex(isLight ? 0xffeed6 : 0xffcfa3);
            fillLight.intensity = isLight ? 0.78 : 0.72;

            terracottaGlow.intensity = isLight ? 0.85 : 1.8;
            mintGlow.intensity = isLight ? 0.75 : 1.65;
            rimLight.intensity = isLight ? 0.82 : 0.95;

            contactShadowMat.opacity = isLight ? 0.34 : 0.36;
            renderer.toneMappingExposure = isLight ? 0.98 : 1.08;
        }
        syncThemePalette();

        const themeObserver = new MutationObserver(syncThemePalette);
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        // Responsive Resize
        function resize() {
            const rect = stage.getBoundingClientRect();
            const w = Math.max(260, Math.round(rect.width));
            const h = Math.max(360, Math.round(rect.height));
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        }
        resize();
        const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
        if (ro) ro.observe(stage);
        window.addEventListener('resize', resize, { passive: true });

        // Interactive Pointer Tilt, Drag-to-Orbit & Click Spin Boost
        let targetRotY = -0.08;
        let targetRotX = 0.04;
        let currRotY = -0.08;
        let currRotX = 0.04;
        let pointerBiasX = 0;
        let spinBoost = 0;

        let isDragging = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragBaseRotY = 0;
        let dragBaseRotX = 0;
        let movedDist = 0;

        stage.addEventListener('pointerdown', (e) => {
            isDragging = true;
            movedDist = 0;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragBaseRotY = targetRotY;
            dragBaseRotX = targetRotX;
            stage.classList.add('is-dragging');
            if (stage.setPointerCapture) {
                try { stage.setPointerCapture(e.pointerId); } catch (_) {}
            }
        });

        stage.addEventListener('pointermove', (e) => {
            const rect = stage.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
            const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
            pointerBiasX = Math.max(-1, Math.min(1, nx));

            if (isDragging) {
                const dx = e.clientX - dragStartX;
                const dy = e.clientY - dragStartY;
                movedDist = Math.hypot(dx, dy);
                targetRotY = Math.max(-0.95, Math.min(0.95, dragBaseRotY + dx * 0.0085));
                targetRotX = Math.max(-0.38, Math.min(0.42, dragBaseRotX + dy * 0.0055));
            } else {
                targetRotY = nx * 0.24;
                targetRotX = ny * 0.12 + 0.03;
            }
        });

        const endDrag = () => {
            if (!isDragging) return;
            isDragging = false;
            stage.classList.remove('is-dragging');
            if (movedDist < 6) {
                spinBoost = Math.min(spinBoost + 2.8, 5.5);
            }
        };

        stage.addEventListener('pointerup', endDrag);
        stage.addEventListener('pointercancel', endDrag);
        stage.addEventListener('pointerleave', () => {
            if (!isDragging) {
                targetRotY = -0.06;
                targetRotX = 0.04;
                pointerBiasX = 0;
            }
        });

        // Visibility-gated animation loop (zero GPU cost when scrolled offscreen)
        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let isVisible = true;
        let isTabActive = !document.hidden;
        let rafId = null;
        let lastTime = performance.now();
        let simTime = 0;

        function shouldRun() {
            return !reducedMotion && isVisible && isTabActive;
        }

        function syncLoop() {
            if (shouldRun()) {
                if (!rafId) {
                    lastTime = performance.now();
                    rafId = requestAnimationFrame(renderFrame);
                }
            } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        function renderFrame(now) {
            if (!shouldRun()) {
                rafId = null;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            if (!reducedMotion) {
                simTime += dt;
                spinBoost *= Math.pow(0.18, dt);

                // Smoothly damp sculpture orientation
                const ease = 1 - Math.pow(0.0025, dt);
                currRotY += (targetRotY - currRotY) * ease;
                currRotX += (targetRotX - currRotX) * ease;

                sculpture.rotation.y = currRotY + Math.sin(simTime * 0.45) * 0.045;
                sculpture.rotation.x = currRotX;
                sculpture.position.y = Math.sin(simTime * 0.9) * 0.055;

                // Subtle parallax on backlit terracotta/mint discs
                discsGroup.position.x = -currRotY * 0.22;
                discsGroup.position.y = 0.08 + currRotX * 0.14;

                // Kinetic Astrolabe 3D Gimbal Rotation
                const speedMult = 1 + spinBoost;
                astrolabe.gimbal1.rotation.y += dt * 0.42 * speedMult;
                astrolabe.gimbal1.rotation.x = Math.sin(simTime * 0.55) * 0.34;

                astrolabe.gimbal2.rotation.x += dt * 0.52 * speedMult;
                astrolabe.gimbal2.rotation.y = Math.cos(simTime * 0.48) * 0.42;

                astrolabe.innerCore.rotation.z -= dt * 0.35 * speedMult;

                // Harmonic precision balance scale rocking + gentle pointer bias
                const beamAngle = Math.sin(simTime * 1.15) * 0.036 - pointerBiasX * 0.045;
                beamPivot.rotation.z += (beamAngle - beamPivot.rotation.z) * ease;
                leftPan.rotation.z = -beamPivot.rotation.z;
                rightPan.rotation.z = -beamPivot.rotation.z;
            }

            renderer.render(scene, camera);
            if (shouldRun()) {
                rafId = requestAnimationFrame(renderFrame);
            } else {
                rafId = null;
            }
        }

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                syncLoop();
            }, { threshold: 0.05 });
            io.observe(pane);
        }

        document.addEventListener('visibilitychange', () => {
            isTabActive = !document.hidden;
            syncLoop();
        });

        // Initial render immediately
        renderer.render(scene, camera);
        syncLoop();
    }

    // Wait for studio_editorial.js to inject #principles on DOMContentLoaded
    function boot() {
        if (document.querySelector('#principles .ofl-principles-art-pane')) {
            mountPrinciplesAstrolabe3D();
            return;
        }
        // Fallback short delay if studio_editorial runs right after
        setTimeout(mountPrinciplesAstrolabe3D, 60);
        setTimeout(mountPrinciplesAstrolabe3D, 250);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
    } else {
        boot();
    }
})();
