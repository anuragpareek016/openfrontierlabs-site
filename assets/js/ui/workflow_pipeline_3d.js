/* ==========================================================================
   OPENFRONTIER LABS — WORKFLOW BENTO (#workflow) 3D PDF-TO-LEDGER PIPELINE
   Interactive Three.js isometric pipeline machine:
     Left   (01 Manual Work)     : Curved fluttering financial PDF sheets
     Center (02 Core Engine)     : Conveyor bed + brushed brass/terracotta
                                   scanner arch + glowing laser scan curtain
     Right  (03 Verified Results): Fanned mint-emerald ledger cards + curved
                                   data-flow filaments with traveling pulses
   Dual-theme (Obsidian Dark + Warm Paper Light), tab-synced, drag-to-orbit,
   click-to-scan-pulse, IntersectionObserver pause, graceful fallback.
   ========================================================================== */

(function () {
    'use strict';

    function initWorkflowPipeline3D() {
        if (typeof window.THREE === 'undefined') return;
        const THREE = window.THREE;

        const workflowSec = document.getElementById('workflow');
        const visualPane = document.getElementById('ofl-bento-visual');
        if (!workflowSec || !visualPane || visualPane.dataset.ofl3dMounted === '1') return;

        // Verify WebGL availability before hiding fallback editorial plate
        let glOk = false;
        try {
            const probe = document.createElement('canvas');
            const ctx = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
            glOk = Boolean(ctx);
        } catch (_) {
            glOk = false;
        }
        if (!glOk) return;

        visualPane.dataset.ofl3dMounted = '1';
        visualPane.classList.add('ofl-workflow-3d-active');

        const stage = document.createElement('div');
        stage.className = 'ofl-workflow-3d-stage';
        stage.setAttribute('role', 'img');
        stage.setAttribute('aria-label', 'Interactive 3D PDF-to-Ledger Pipeline Machine: drag to orbit, click to pulse scan beam');
        stage.title = 'Drag to orbit · Click to fire scan pulse';
        visualPane.appendChild(stage);

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // ------------------------------------------------------------------
        // Renderer, Scene & Isometric-Like Perspective Camera
        // ------------------------------------------------------------------
        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.className = 'ofl-workflow-3d-canvas';
        stage.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        // Moderate telephoto FOV (28 deg) gives clean architectural isometric proportions
        const camera = new THREE.PerspectiveCamera(28, 1.5, 0.1, 100);
        camera.position.set(0.35, 6.2, 13.8);
        camera.lookAt(0.15, 0.15, 0);

        // ------------------------------------------------------------------
        // Procedural Studio Environment Map for Brushed Brass & Glass
        // ------------------------------------------------------------------
        function buildEnvTexture(isLight) {
            const c = document.createElement('canvas');
            c.width = 512;
            c.height = 256;
            const ctx = c.getContext('2d');
            const g = ctx.createLinearGradient(0, 0, 0, 256);
            if (isLight) {
                g.addColorStop(0.0, '#fff9ee');
                g.addColorStop(0.38, '#e8dbc4');
                g.addColorStop(0.55, '#b89b72');
                g.addColorStop(0.82, '#69533a');
                g.addColorStop(1.0, '#362c22');
            } else {
                g.addColorStop(0.0, '#fff4de');
                g.addColorStop(0.28, '#e2be8a');
                g.addColorStop(0.52, '#5c4632');
                g.addColorStop(0.80, '#221c18');
                g.addColorStop(1.0, '#0f0e0d');
            }
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 512, 256);

            // Warm specular studio softboxes
            ctx.fillStyle = 'rgba(255, 245, 224, 0.92)';
            ctx.fillRect(46, 20, 120, 52);
            ctx.fillStyle = 'rgba(255, 175, 130, 0.55)';
            ctx.fillRect(220, 32, 90, 44);
            ctx.fillStyle = 'rgba(130, 245, 195, 0.35)';
            ctx.fillRect(365, 42, 110, 46);

            const tex = new THREE.CanvasTexture(c);
            tex.mapping = THREE.EquirectangularReflectionMapping;
            tex.encoding = THREE.sRGBEncoding;
            return tex;
        }

        const envDark = buildEnvTexture(false);
        const envLight = buildEnvTexture(true);

        // ------------------------------------------------------------------
        // Lighting Rig
        // ------------------------------------------------------------------
        const hemiLight = new THREE.HemisphereLight(0xfff1dc, 0x26211d, 0.95);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffe6c7, 1.85);
        keyLight.position.set(5.5, 9.5, 7.5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xff9f73, 0.85);
        rimLight.position.set(-7.5, 5.0, -4.5);
        scene.add(rimLight);

        const emeraldFill = new THREE.PointLight(0x64f0b5, 1.35, 11, 1.6);
        emeraldFill.position.set(3.2, 1.3, 1.2);
        scene.add(emeraldFill);

        const scanPointLight = new THREE.PointLight(0xff7742, 2.2, 6.5, 1.7);
        scanPointLight.position.set(-0.25, 0.85, 0.1);
        scene.add(scanPointLight);

        // ------------------------------------------------------------------
        // Procedural High-Res Textures (PDF Sheet, Mint Ledger Card, Laser, Shadow)
        // ------------------------------------------------------------------
        function createPdfTexture(isLight) {
            const c = document.createElement('canvas');
            c.width = 512;
            c.height = 640;
            const ctx = c.getContext('2d');

            // Warm parchment paper stock
            const bg = ctx.createLinearGradient(0, 0, 512, 640);
            if (isLight) {
                bg.addColorStop(0, '#fcfaf4');
                bg.addColorStop(1, '#ede6d8');
            } else {
                bg.addColorStop(0, '#f3eee4');
                bg.addColorStop(1, '#dad2c3');
            }
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, 512, 640);

            // Subtle border frame
            ctx.strokeStyle = isLight ? 'rgba(30, 28, 24, 0.24)' : 'rgba(36, 32, 28, 0.28)';
            ctx.lineWidth = 4;
            ctx.strokeRect(2, 2, 508, 636);

            // Document header block
            ctx.fillStyle = isLight ? 'rgba(28, 26, 24, 0.72)' : 'rgba(34, 31, 28, 0.72)';
            ctx.fillRect(42, 46, 175, 18);
            ctx.fillStyle = '#c96240';
            ctx.fillRect(365, 46, 102, 16);

            ctx.fillStyle = 'rgba(40, 36, 32, 0.36)';
            ctx.fillRect(42, 76, 250, 9);
            ctx.fillRect(42, 94, 190, 9);

            // Horizontal divider
            ctx.fillStyle = 'rgba(30, 28, 25, 0.22)';
            ctx.fillRect(42, 122, 428, 3);

            // Financial statement tabular rows
            for (let r = 0; r < 14; r++) {
                const y = 148 + r * 31;
                if (r % 2 === 0) {
                    ctx.fillStyle = 'rgba(30, 28, 25, 0.045)';
                    ctx.fillRect(42, y - 6, 428, 24);
                }
                // Date col
                ctx.fillStyle = 'rgba(36, 33, 29, 0.42)';
                ctx.fillRect(50, y, 58, 9);
                // Description col
                const wDesc = 120 + ((r * 37) % 95);
                ctx.fillStyle = 'rgba(36, 33, 29, 0.56)';
                ctx.fillRect(128, y, wDesc, 9);
                // Debit / Credit cols
                ctx.fillStyle = 'rgba(36, 33, 29, 0.48)';
                ctx.fillRect(352, y, 48, 9);
                ctx.fillRect(416, y, 46, 9);
            }

            // Bottom total bar
            ctx.fillStyle = 'rgba(30, 28, 25, 0.34)';
            ctx.fillRect(42, 590, 428, 3);
            ctx.fillStyle = 'rgba(30, 28, 25, 0.72)';
            ctx.fillRect(330, 604, 136, 12);

            const tex = new THREE.CanvasTexture(c);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            return tex;
        }

        function createLedgerCardTexture(isLight, variant) {
            const c = document.createElement('canvas');
            c.width = 384;
            c.height = 480;
            const ctx = c.getContext('2d');

            // Rounded card silhouette
            const r = 20;
            ctx.clearRect(0, 0, 384, 480);
            ctx.beginPath();
            ctx.moveTo(r, 8);
            ctx.lineTo(384 - r, 8);
            ctx.quadraticCurveTo(376, 8, 376, r);
            ctx.lineTo(376, 480 - r);
            ctx.quadraticCurveTo(376, 472, 384 - r, 472);
            ctx.lineTo(r, 472);
            ctx.quadraticCurveTo(8, 472, 8, 480 - r);
            ctx.lineTo(8, r);
            ctx.quadraticCurveTo(8, 8, r, 8);
            ctx.closePath();

            // Glassy emerald fill
            const g = ctx.createLinearGradient(0, 0, 384, 480);
            if (isLight) {
                g.addColorStop(0, 'rgba(13, 86, 58, 0.94)');
                g.addColorStop(1, 'rgba(9, 58, 40, 0.96)');
            } else {
                g.addColorStop(0, 'rgba(18, 52, 39, 0.86)');
                g.addColorStop(1, 'rgba(10, 29, 22, 0.90)');
            }
            ctx.fillStyle = g;
            ctx.fill();

            // Crisp luminous emerald border
            ctx.lineWidth = isLight ? 6 : 5;
            ctx.strokeStyle = isLight ? '#52e0a4' : '#7ef5c2';
            ctx.stroke();

            // Inner header bar
            ctx.fillStyle = isLight ? 'rgba(126, 245, 194, 0.24)' : 'rgba(126, 245, 194, 0.18)';
            ctx.fillRect(24, 26, 336, 44);

            // Header status dots + title bar
            ctx.fillStyle = isLight ? '#9effd5' : '#8affcc';
            ctx.beginPath();
            ctx.arc(44, 48, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(64, 42, 130 + (variant % 3) * 28, 12);
            ctx.fillStyle = isLight ? '#7ef5c2' : '#5be0a8';
            ctx.fillRect(298, 42, 48, 12);

            // Structured grid columns & rows
            const rows = 9;
            const startY = 92;
            const rowH = 38;
            ctx.strokeStyle = isLight ? 'rgba(158, 255, 213, 0.30)' : 'rgba(126, 245, 194, 0.28)';
            ctx.lineWidth = 2;

            // Vertical column dividers
            [115, 232, 300].forEach((vx) => {
                ctx.beginPath();
                ctx.moveTo(vx, startY - 6);
                ctx.lineTo(vx, startY + rows * rowH - 8);
                ctx.stroke();
            });

            for (let i = 0; i < rows; i++) {
                const y = startY + i * rowH;
                ctx.beginPath();
                ctx.moveTo(24, y + rowH - 10);
                ctx.lineTo(360, y + rowH - 10);
                ctx.stroke();

                // Cell data bars
                ctx.fillStyle = isLight ? 'rgba(215, 255, 238, 0.85)' : 'rgba(148, 255, 210, 0.78)';
                ctx.fillRect(34, y + 6, 56 + ((i + variant) % 2) * 14, 10);
                ctx.fillStyle = isLight ? 'rgba(158, 255, 213, 0.65)' : 'rgba(116, 240, 188, 0.56)';
                ctx.fillRect(128, y + 6, 62 + ((i * 19 + variant * 7) % 30), 10);
                ctx.fillStyle = isLight ? 'rgba(215, 255, 238, 0.90)' : 'rgba(165, 255, 218, 0.85)';
                ctx.fillRect(244, y + 6, 42, 10);
                ctx.fillStyle = i === rows - 1 ? '#ffb085' : (isLight ? '#86ffca' : '#7ef5c2');
                ctx.fillRect(310, y + 6, 38, 10);
            }

            const tex = new THREE.CanvasTexture(c);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            return tex;
        }

        function createBeltLedgerTexture(isLight) {
            const c = document.createElement('canvas');
            c.width = 512;
            c.height = 384;
            const ctx = c.getContext('2d');

            ctx.fillStyle = isLight ? '#0f5e40' : '#0f2b21';
            ctx.fillRect(0, 0, 512, 384);

            // Glowing mint ledger grid
            ctx.strokeStyle = isLight ? 'rgba(142, 255, 208, 0.75)' : 'rgba(122, 245, 194, 0.85)';
            ctx.lineWidth = 4;
            ctx.strokeRect(10, 10, 492, 364);

            ctx.lineWidth = 2;
            ctx.strokeStyle = isLight ? 'rgba(142, 255, 208, 0.42)' : 'rgba(122, 245, 194, 0.42)';
            for (let x = 64; x < 492; x += 68) {
                ctx.beginPath();
                ctx.moveTo(x, 12);
                ctx.lineTo(x, 372);
                ctx.stroke();
            }
            for (let y = 48; y < 372; y += 38) {
                ctx.beginPath();
                ctx.moveTo(12, y);
                ctx.lineTo(500, y);
                ctx.stroke();
                ctx.fillStyle = isLight ? 'rgba(204, 255, 234, 0.84)' : 'rgba(138, 255, 206, 0.84)';
                ctx.fillRect(28, y - 22, 24, 9);
                ctx.fillRect(78, y - 22, 46, 9);
                ctx.fillRect(148, y - 22, 44, 9);
                ctx.fillRect(216, y - 22, 42, 9);
                ctx.fillRect(284, y - 22, 48, 9);
                ctx.fillRect(354, y - 22, 42, 9);
                ctx.fillRect(422, y - 22, 54, 9);
            }

            const tex = new THREE.CanvasTexture(c);
            tex.encoding = THREE.sRGBEncoding;
            tex.anisotropy = 4;
            return tex;
        }

        function createLaserCurtainTexture(isLight) {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 256;
            const ctx = c.getContext('2d');

            const g = ctx.createLinearGradient(0, 0, 0, 256);
            if (isLight) {
                g.addColorStop(0.0, 'rgba(235, 100, 48, 0.85)');
                g.addColorStop(0.18, 'rgba(217, 102, 56, 0.44)');
                g.addColorStop(0.75, 'rgba(217, 102, 56, 0.34)');
                g.addColorStop(0.95, 'rgba(245, 118, 62, 0.88)');
                g.addColorStop(1.0, 'rgba(255, 224, 196, 0.95)');
            } else {
                g.addColorStop(0.0, 'rgba(255, 214, 176, 0.92)');
                g.addColorStop(0.14, 'rgba(255, 132, 76, 0.52)');
                g.addColorStop(0.76, 'rgba(238, 108, 56, 0.40)');
                g.addColorStop(0.95, 'rgba(255, 160, 104, 0.92)');
                g.addColorStop(1.0, 'rgba(255, 240, 220, 1.0)');
            }
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 256, 256);

            // Subtle vertical optical scan streaks
            for (let i = 0; i < 18; i++) {
                const x = (i / 18) * 256 + 6;
                ctx.fillStyle = isLight ? 'rgba(255, 185, 145, 0.22)' : 'rgba(255, 225, 195, 0.20)';
                ctx.fillRect(x, 0, 3, 256);
            }

            const tex = new THREE.CanvasTexture(c);
            tex.encoding = THREE.sRGBEncoding;
            return tex;
        }

        function createSoftShadowTexture() {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 256;
            const ctx = c.getContext('2d');
            const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
            g.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
            g.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
            g.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 256, 256);
            const tex = new THREE.CanvasTexture(c);
            return tex;
        }

        function createGlowDotTexture() {
            const c = document.createElement('canvas');
            c.width = 64;
            c.height = 64;
            const ctx = c.getContext('2d');
            const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
            g.addColorStop(0, 'rgba(255, 255, 255, 1)');
            g.addColorStop(0.32, 'rgba(130, 255, 205, 0.85)');
            g.addColorStop(1, 'rgba(90, 220, 165, 0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 64, 64);
            return new THREE.CanvasTexture(c);
        }

        const pdfTexDark = createPdfTexture(false);
        const pdfTexLight = createPdfTexture(true);
        const beltLedgerDark = createBeltLedgerTexture(false);
        const beltLedgerLight = createBeltLedgerTexture(true);
        const laserTexDark = createLaserCurtainTexture(false);
        const laserTexLight = createLaserCurtainTexture(true);
        const shadowTex = createSoftShadowTexture();
        const glowDotTex = createGlowDotTexture();

        const ledgerTexDark = [0, 1, 2].map((v) => createLedgerCardTexture(false, v));
        const ledgerTexLight = [0, 1, 2].map((v) => createLedgerCardTexture(true, v));

        // ------------------------------------------------------------------
        // Root Assembly (Isometric Framing Group)
        // ------------------------------------------------------------------
        const root = new THREE.Group();
        // Base isometric presentation matching mockup: arch opening angled clearly toward viewer
        const BASE_ROT_Y = -0.54;
        const BASE_ROT_X = 0.08;
        root.rotation.set(BASE_ROT_X, BASE_ROT_Y, 0);
        root.position.set(-0.14, -0.42, 0);
        scene.add(root);

        // Grounded Contact Shadow
        const shadowMat = new THREE.MeshBasicMaterial({
            map: shadowTex,
            transparent: true,
            opacity: 0.48,
            depthWrite: false
        });
        const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.4), shadowMat);
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.set(0.0, -0.58, 0.1);
        root.add(shadowPlane);

        // ------------------------------------------------------------------
        // Shared Materials (Theme-Swappable)
        // ------------------------------------------------------------------
        const brassMat = new THREE.MeshStandardMaterial({
            color: 0xd9b87e,
            metalness: 0.82,
            roughness: 0.28
        });

        const copperTrimMat = new THREE.MeshStandardMaterial({
            color: 0xd97757,
            metalness: 0.62,
            roughness: 0.34,
            emissive: 0x3a1408,
            emissiveIntensity: 0.25
        });

        const chassisMat = new THREE.MeshStandardMaterial({
            color: 0x22201d,
            metalness: 0.45,
            roughness: 0.58
        });

        const beltSurfaceMat = new THREE.MeshStandardMaterial({
            color: 0x171614,
            metalness: 0.25,
            roughness: 0.72
        });

        const rollerMat = new THREE.MeshStandardMaterial({
            color: 0x3b3833,
            metalness: 0.68,
            roughness: 0.36
        });

        // ------------------------------------------------------------------
        // 1. CENTER — CONVEYOR BED CHASSIS & MOVING BELT
        // ------------------------------------------------------------------
        const machineGroup = new THREE.Group();
        machineGroup.position.set(-0.25, 0, 0);
        root.add(machineGroup);

        // Main low-profile conveyor deck
        const deckW = 4.2;
        const deckH = 0.34;
        const deckD = 2.05;
        const deckMesh = new THREE.Mesh(new THREE.BoxGeometry(deckW, deckH, deckD), chassisMat);
        deckMesh.position.set(0, -0.22, 0);
        machineGroup.add(deckMesh);

        // Recessed belt top track
        const beltTop = new THREE.Mesh(new THREE.BoxGeometry(deckW - 0.14, 0.06, deckD - 0.28), beltSurfaceMat);
        beltTop.position.set(0, -0.04, 0);
        machineGroup.add(beltTop);

        // Brushed brass side rails along front and back of conveyor
        const railGeo = new THREE.BoxGeometry(deckW + 0.08, 0.11, 0.13);
        const frontRail = new THREE.Mesh(railGeo, brassMat);
        frontRail.position.set(0, -0.05, deckD * 0.5 - 0.04);
        machineGroup.add(frontRail);

        const backRail = new THREE.Mesh(railGeo, brassMat);
        backRail.position.set(0, -0.05, -deckD * 0.5 + 0.04);
        machineGroup.add(backRail);

        // Copper lower accent trim strips along side chassis
        const lowerTrimGeo = new THREE.BoxGeometry(deckW - 0.12, 0.04, 0.04);
        const frontLowerTrim = new THREE.Mesh(lowerTrimGeo, copperTrimMat);
        frontLowerTrim.position.set(0, -0.28, deckD * 0.5 + 0.005);
        machineGroup.add(frontLowerTrim);

        // End rollers (intake left, exit right)
        const rollerGeo = new THREE.CylinderGeometry(0.17, 0.17, deckD - 0.18, 24);
        rollerGeo.rotateX(Math.PI / 2);
        const leftRoller = new THREE.Mesh(rollerGeo, rollerMat);
        leftRoller.position.set(-deckW * 0.5, -0.18, 0);
        machineGroup.add(leftRoller);

        const rightRoller = new THREE.Mesh(rollerGeo, rollerMat);
        rightRoller.position.set(deckW * 0.5, -0.18, 0);
        machineGroup.add(rightRoller);

        // Brass roller endcaps
        const capGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 18);
        capGeo.rotateX(Math.PI / 2);
        [-deckW * 0.5, deckW * 0.5].forEach((rx) => {
            [-deckD * 0.5 - 0.02, deckD * 0.5 + 0.02].forEach((rz) => {
                const cap = new THREE.Mesh(capGeo, brassMat);
                cap.position.set(rx, -0.18, rz);
                machineGroup.add(cap);
            });
        });

        // Subtle emerald glow strip at the exit roller lip
        const exitLipMat = new THREE.MeshBasicMaterial({
            color: 0x6af2b8,
            transparent: true,
            opacity: 0.72
        });
        const exitLip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, deckD - 0.36), exitLipMat);
        exitLip.position.set(deckW * 0.5 + 0.09, -0.04, 0);
        machineGroup.add(exitLip);

        // Moving belt ribs
        const beltRibs = [];
        const ribGeo = new THREE.BoxGeometry(0.035, 0.014, deckD - 0.34);
        const ribMat = new THREE.MeshStandardMaterial({
            color: 0x38342e,
            metalness: 0.35,
            roughness: 0.65
        });
        const RIB_COUNT = 12;
        for (let i = 0; i < RIB_COUNT; i++) {
            const rib = new THREE.Mesh(ribGeo, ribMat);
            rib.position.set(-deckW * 0.46 + (i / RIB_COUNT) * (deckW * 0.92), -0.005, 0);
            machineGroup.add(rib);
            beltRibs.push(rib);
        }

        // ------------------------------------------------------------------
        // 2. TRANSFORMING DOCUMENT SHEET ON CONVEYOR (Custom Shader: PDF -> Mint Ledger)
        // ------------------------------------------------------------------
        const sheetUniforms = {
            uPdfTex: { value: pdfTexDark },
            uLedgerTex: { value: beltLedgerDark },
            uScroll: { value: 0.0 },
            uScanX: { value: 0.0 },
            uPulse: { value: 0.0 },
            uIsLight: { value: 0.0 }
        };

        const conveyorSheetMat = new THREE.ShaderMaterial({
            uniforms: sheetUniforms,
            transparent: true,
            side: THREE.DoubleSide,
            vertexShader: [
                'varying vec2 vUv;',
                'varying vec3 vLocalPos;',
                'void main() {',
                '  vUv = uv;',
                '  vLocalPos = position;',
                '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
                '}'
            ].join('\n'),
            fragmentShader: [
                'uniform sampler2D uPdfTex;',
                'uniform sampler2D uLedgerTex;',
                'uniform float uScroll;',
                'uniform float uScanX;',
                'uniform float uPulse;',
                'uniform float uIsLight;',
                'varying vec2 vUv;',
                'varying vec3 vLocalPos;',
                'void main() {',
                '  vec2 uvMoved = vec2(fract(vUv.x - uScroll), vUv.y);',
                '  vec4 pdfCol = texture2D(uPdfTex, uvMoved);',
                '  vec4 ledCol = texture2D(uLedgerTex, uvMoved);',
                '  float split = smoothstep(uScanX - 0.08, uScanX + 0.08, vLocalPos.x);',
                '  vec3 base = mix(pdfCol.rgb, ledCol.rgb, split);',
                '  // Bright terracotta-amber scan line right at uScanX',
                '  float dScan = abs(vLocalPos.x - uScanX);',
                '  float laserCore = exp(-dScan * 22.0) * (1.0 + uPulse * 0.75);',
                '  float laserHalo = exp(-dScan * 5.2) * (0.48 + uPulse * 0.35);',
                '  vec3 scanTint = mix(vec3(1.0, 0.56, 0.32), vec3(0.96, 0.42, 0.22), uIsLight);',
                '  base += scanTint * (laserCore * 0.95 + laserHalo * 0.45);',
                '  // Subtle emerald boost on exit side',
                '  base += vec3(0.10, 0.36, 0.24) * split * (0.28 - uIsLight * 0.14);',
                '  // Soft fade at very far left/right roller edges',
                '  float edgeFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.93, vUv.x);',
                '  gl_FragColor = vec4(base, edgeFade * 0.97);',
                '}'
            ].join('\n')
        });

        const conveyorSheetGeo = new THREE.PlaneGeometry(3.75, 1.56, 32, 4);
        const conveyorSheet = new THREE.Mesh(conveyorSheetGeo, conveyorSheetMat);
        conveyorSheet.rotation.x = -Math.PI / 2;
        conveyorSheet.position.set(0.02, 0.015, 0);
        machineGroup.add(conveyorSheet);

        // ------------------------------------------------------------------
        // 3. INVERTED-U BRUSHED BRASS & TERRACOTTA SCANNER ARCH
        // ------------------------------------------------------------------
        const archGroup = new THREE.Group();
        archGroup.position.set(-0.22, -0.02, 0);
        machineGroup.add(archGroup);

        function createArchShape(outerHalfW, outerH, innerHalfW, innerH, cornerR) {
            const s = new THREE.Shape();
            const r = cornerR;
            // Outer inverted-U perimeter
            s.moveTo(-outerHalfW, 0);
            s.lineTo(-outerHalfW, outerH - r);
            s.quadraticCurveTo(-outerHalfW, outerH, -outerHalfW + r, outerH);
            s.lineTo(outerHalfW - r, outerH);
            s.quadraticCurveTo(outerHalfW, outerH, outerHalfW, outerH - r);
            s.lineTo(outerHalfW, 0);
            // Step in to inner arch opening
            s.lineTo(innerHalfW, 0);
            s.lineTo(innerHalfW, innerH - r * 0.65);
            s.quadraticCurveTo(innerHalfW, innerH, innerHalfW - r * 0.65, innerH);
            s.lineTo(-innerHalfW + r * 0.65, innerH);
            s.quadraticCurveTo(-innerHalfW, innerH, -innerHalfW, innerH - r * 0.65);
            s.lineTo(-innerHalfW, 0);
            s.closePath();
            return s;
        }

        // Main brushed champagne-brass arch housing (extruded along X, then rotated so arch spans Z!)
        const outerArchShape = createArchShape(1.24, 2.28, 0.92, 1.92, 0.30);
        const outerArchGeo = new THREE.ExtrudeGeometry(outerArchShape, {
            depth: 0.44,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 1,
            bevelSize: 0.055,
            bevelThickness: 0.055
        });
        outerArchGeo.translate(0, 0, -0.22);
        outerArchGeo.rotateY(Math.PI / 2);
        const outerArchMesh = new THREE.Mesh(outerArchGeo, brassMat);
        archGroup.add(outerArchMesh);

        // Terracotta-copper inner beveled arch liner
        const innerLinerShape = createArchShape(0.95, 1.96, 0.84, 1.84, 0.22);
        const innerLinerGeo = new THREE.ExtrudeGeometry(innerLinerShape, {
            depth: 0.48,
            bevelEnabled: true,
            bevelSegments: 3,
            steps: 1,
            bevelSize: 0.025,
            bevelThickness: 0.025
        });
        innerLinerGeo.translate(0, 0, -0.24);
        innerLinerGeo.rotateY(Math.PI / 2);
        const innerLinerMesh = new THREE.Mesh(innerLinerGeo, copperTrimMat);
        archGroup.add(innerLinerMesh);

        // Grounded metallic gantry feet straddling the conveyor bed
        const footGeo = new THREE.BoxGeometry(0.76, 0.24, 0.42);
        [-1.12, 1.12].forEach((fz) => {
            const foot = new THREE.Mesh(footGeo, brassMat);
            foot.position.set(0, -0.18, fz);
            archGroup.add(foot);

            const footCap = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.06, 0.46), copperTrimMat);
            footCap.position.set(0, -0.31, fz);
            archGroup.add(footCap);
        });

        // Optical scanner emitter bar tucked under top arch crossbar
        const emitterBarMat = new THREE.MeshBasicMaterial({ color: 0xffb88c });
        const emitterBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 1.62), emitterBarMat);
        emitterBar.position.set(0, 1.82, 0);
        archGroup.add(emitterBar);

        // Glowing Terracotta-Amber Laser Scan Curtain
        const laserCurtainMat = new THREE.MeshBasicMaterial({
            map: laserTexDark,
            transparent: true,
            opacity: 0.88,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        const laserCurtain = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 1.80), laserCurtainMat);
        laserCurtain.rotation.y = Math.PI / 2;
        laserCurtain.position.set(0, 0.91, 0);
        archGroup.add(laserCurtain);

        // Secondary slightly angled soft volumetric glow sheet for 3D depth
        const laserGlowBackMat = new THREE.MeshBasicMaterial({
            map: laserTexDark,
            transparent: true,
            opacity: 0.34,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        const laserGlowBack = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 1.80), laserGlowBackMat);
        laserGlowBack.rotation.y = Math.PI / 2;
        laserGlowBack.position.set(0.07, 0.91, 0);
        archGroup.add(laserGlowBack);

        // Bright glowing laser contact line on the paper surface
        const scanBarMat = new THREE.MeshBasicMaterial({
            color: 0xffd7b8,
            transparent: true,
            opacity: 0.95
        });
        const scanBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.018, 1.62), scanBarMat);
        scanBar.position.set(0, 0.032, 0);
        archGroup.add(scanBar);

        // ------------------------------------------------------------------
        // 4. LEFT (01 MANUAL WORK) — CURVED FLYING PDF PAPER SHEETS
        // ------------------------------------------------------------------
        const pdfGroup = new THREE.Group();
        root.add(pdfGroup);

        function createCurvedPaperGeometry(w, h, bendAmp, twistAmp) {
            const geo = new THREE.PlaneGeometry(w, h, 20, 20);
            const pos = geo.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const y = pos.getY(i);
                const nx = x / (w * 0.5);
                const ny = y / (h * 0.5);
                // S/C paper curl + gentle aerodynamic twist
                const z = Math.sin(ny * 1.45) * bendAmp + (nx * nx) * (bendAmp * 0.42) + nx * ny * twistAmp;
                pos.setZ(i, z);
            }
            geo.computeVertexNormals();
            return geo;
        }

        const pdfPaperMat = new THREE.MeshStandardMaterial({
            map: pdfTexDark,
            roughness: 0.62,
            metalness: 0.04,
            side: THREE.DoubleSide
        });

        const pdfPaperGhostMat = new THREE.MeshStandardMaterial({
            map: pdfTexDark,
            roughness: 0.68,
            metalness: 0.02,
            transparent: true,
            opacity: 0.72,
            side: THREE.DoubleSide
        });

        const pdfConfigs = [
            // Far-left trailing fluttering sheet
            {
                pos: [-4.45, 1.05, -0.35],
                rot: [-0.25, 0.35, -0.45],
                w: 1.25, h: 1.55, bend: 0.28, twist: 0.14,
                mat: pdfPaperGhostMat,
                phase: 0.0
            },
            // Lower-left swooping sheet
            {
                pos: [-3.95, 0.48, 0.55],
                rot: [-0.72, 0.22, -0.32],
                w: 1.32, h: 1.62, bend: 0.32, twist: -0.10,
                mat: pdfPaperMat,
                phase: 1.6
            },
            // Upper-mid curved tall sheet cascading down
            {
                pos: [-3.15, 1.52, -0.25],
                rot: [-0.18, 0.28, -0.18],
                w: 1.40, h: 1.78, bend: 0.34, twist: 0.12,
                mat: pdfPaperMat,
                phase: 3.1
            },
            // Front intake sheet curving directly onto conveyor
            {
                pos: [-2.42, 0.92, 0.26],
                rot: [-0.52, 0.14, -0.12],
                w: 1.38, h: 1.72, bend: 0.30, twist: -0.08,
                mat: pdfPaperMat,
                phase: 4.5
            }
        ];

        const pdfMeshes = pdfConfigs.map((cfg) => {
            const geo = createCurvedPaperGeometry(cfg.w, cfg.h, cfg.bend, cfg.twist);
            const mesh = new THREE.Mesh(geo, cfg.mat);
            mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            mesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            pdfGroup.add(mesh);
            return { mesh, basePos: new THREE.Vector3(...cfg.pos), baseRot: new THREE.Euler(...cfg.rot), phase: cfg.phase };
        });

        // ------------------------------------------------------------------
        // 5. RIGHT (03 VERIFIED RESULTS) — FANNED EMERALD LEDGER CARDS & DATA FILAMENTS
        // ------------------------------------------------------------------
        const ledgerGroup = new THREE.Group();
        root.add(ledgerGroup);

        const cardConfigs = [
            { pos: [2.75, 1.88, -0.82], rotY: -0.35, scale: 0.94, v: 0, phase: 0.2 },
            { pos: [3.62, 2.15, -0.30], rotY: -0.38, scale: 1.00, v: 1, phase: 1.1 },
            { pos: [4.58, 1.72, -0.76], rotY: -0.40, scale: 0.92, v: 2, phase: 2.0 },
            { pos: [3.48, 0.92, 0.08],  rotY: -0.36, scale: 0.96, v: 0, phase: 2.9 },
            { pos: [4.62, 0.62, 0.12],  rotY: -0.38, scale: 1.04, v: 1, phase: 3.8 },
            { pos: [3.55, -0.18, 0.62], rotY: -0.34, scale: 0.94, v: 2, phase: 4.7 },
            { pos: [5.12, 1.12, -0.32], rotY: -0.42, scale: 0.82, v: 0, phase: 5.5 }
        ];

        const ledgerCardMats = [0, 1, 2].map((v) => new THREE.MeshBasicMaterial({
            map: ledgerTexDark[v],
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide
        }));

        const cardGeo = new THREE.PlaneGeometry(1.06, 1.32);
        const ledgerCards = cardConfigs.map((cfg) => {
            const mesh = new THREE.Mesh(cardGeo, ledgerCardMats[cfg.v]);
            mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            mesh.rotation.set(0, cfg.rotY, 0);
            mesh.scale.setScalar(cfg.scale);
            ledgerGroup.add(mesh);
            return { mesh, basePos: new THREE.Vector3(...cfg.pos), phase: cfg.phase };
        });

        // Curved Glowing Mint-Emerald Data-Flow Filaments + Traveling Pulses
        const filamentMat = new THREE.MeshBasicMaterial({
            color: 0x6af2b8,
            transparent: true,
            opacity: 0.56,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const filamentCurves = [];
        const exitOrigin = new THREE.Vector3(1.82, -0.01, 0.0);

        cardConfigs.forEach((cfg, idx) => {
            const target = new THREE.Vector3(cfg.pos[0] - 0.35, cfg.pos[1] - 0.05, cfg.pos[2]);
            const mid1 = new THREE.Vector3(
                exitOrigin.x + 0.65 + (idx % 3) * 0.14,
                exitOrigin.y + 0.18 + (target.y - exitOrigin.y) * 0.22,
                exitOrigin.z + (target.z - exitOrigin.z) * 0.32
            );
            const mid2 = new THREE.Vector3(
                exitOrigin.x + (target.x - exitOrigin.x) * 0.68,
                target.y - 0.18,
                target.z + (idx % 2 === 0 ? 0.12 : -0.12)
            );
            const curve = new THREE.CubicBezierCurve3(
                new THREE.Vector3(exitOrigin.x, exitOrigin.y, exitOrigin.z + (idx - 3) * 0.14),
                mid1,
                mid2,
                target
            );
            filamentCurves.push(curve);

            const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.013, 6, false);
            const tubeMesh = new THREE.Mesh(tubeGeo, filamentMat);
            ledgerGroup.add(tubeMesh);
        });

        // Traveling Data-Pulse Sprites along Filaments
        const pulseMat = new THREE.SpriteMaterial({
            map: glowDotTex,
            color: 0x92ffd0,
            transparent: true,
            opacity: 0.92,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const pulses = [];
        filamentCurves.forEach((curve, idx) => {
            for (let k = 0; k < 2; k++) {
                const sp = new THREE.Sprite(pulseMat);
                sp.scale.set(0.24, 0.24, 1);
                ledgerGroup.add(sp);
                pulses.push({
                    sprite: sp,
                    curve,
                    offset: (idx * 0.17 + k * 0.5) % 1,
                    speed: 0.24 + (idx % 3) * 0.045
                });
            }
        });

        // ------------------------------------------------------------------
        // Dual-Theme Synchronization (Dark Obsidian <-> Light Warm Paper)
        // ------------------------------------------------------------------
        let isLightMode = document.body.classList.contains('light-mode');

        function applyTheme(light) {
            isLightMode = light;
            scene.environment = light ? envLight : envDark;
            sheetUniforms.uIsLight.value = light ? 1.0 : 0.0;
            sheetUniforms.uPdfTex.value = light ? pdfTexLight : pdfTexDark;
            sheetUniforms.uLedgerTex.value = light ? beltLedgerLight : beltLedgerDark;

            pdfPaperMat.map = light ? pdfTexLight : pdfTexDark;
            pdfPaperGhostMat.map = light ? pdfTexLight : pdfTexDark;
            pdfPaperGhostMat.opacity = light ? 0.84 : 0.72;
            pdfPaperMat.needsUpdate = true;
            pdfPaperGhostMat.needsUpdate = true;

            for (let v = 0; v < 3; v++) {
                ledgerCardMats[v].map = light ? ledgerTexLight[v] : ledgerTexDark[v];
                ledgerCardMats[v].needsUpdate = true;
            }

            if (light) {
                renderer.toneMappingExposure = 1.04;
                hemiLight.color.setHex(0xfff9f0);
                hemiLight.groundColor.setHex(0x8a7c6b);
                hemiLight.intensity = 1.15;
                keyLight.intensity = 1.75;
                rimLight.intensity = 0.65;
                emeraldFill.intensity = 0.65;
                scanPointLight.intensity = 1.45;

                // Burnished antique-gold arch & deeper terracotta on warm #ede9df card
                brassMat.color.setHex(0xb88642);
                brassMat.metalness = 0.76;
                brassMat.roughness = 0.31;
                copperTrimMat.color.setHex(0xc25430);
                copperTrimMat.emissive.setHex(0x5a1d0a);
                copperTrimMat.emissiveIntensity = 0.22;
                chassisMat.color.setHex(0x282622);
                beltSurfaceMat.color.setHex(0x1d1b18);

                // Normal-blended laser curtain & rich jewel-emerald filaments so zero washout on beige
                laserCurtainMat.map = laserTexLight;
                laserCurtainMat.blending = THREE.NormalBlending;
                laserCurtainMat.opacity = 0.88;
                laserCurtainMat.needsUpdate = true;

                laserGlowBackMat.map = laserTexLight;
                laserGlowBackMat.blending = THREE.NormalBlending;
                laserGlowBackMat.opacity = 0.36;
                laserGlowBackMat.needsUpdate = true;

                filamentMat.color.setHex(0x127850);
                filamentMat.blending = THREE.NormalBlending;
                filamentMat.opacity = 0.78;
                filamentMat.needsUpdate = true;

                pulseMat.color.setHex(0x189c68);
                pulseMat.blending = THREE.NormalBlending;
                pulseMat.opacity = 0.94;
                pulseMat.needsUpdate = true;

                exitLipMat.color.setHex(0x16875a);
                shadowMat.opacity = 0.32;
            } else {
                renderer.toneMappingExposure = 1.15;
                hemiLight.color.setHex(0xffe9cc);
                hemiLight.groundColor.setHex(0x26201a);
                hemiLight.intensity = 0.90;
                keyLight.intensity = 1.82;
                rimLight.intensity = 0.92;
                emeraldFill.intensity = 1.45;
                scanPointLight.intensity = 2.85;

                brassMat.color.setHex(0xd4a464);
                brassMat.metalness = 0.82;
                brassMat.roughness = 0.26;
                copperTrimMat.color.setHex(0xe06840);
                copperTrimMat.emissive.setHex(0x8c2e12);
                copperTrimMat.emissiveIntensity = 0.48;
                chassisMat.color.setHex(0x22201d);
                beltSurfaceMat.color.setHex(0x171614);

                laserCurtainMat.map = laserTexDark;
                laserCurtainMat.blending = THREE.AdditiveBlending;
                laserCurtainMat.opacity = 0.88;
                laserCurtainMat.needsUpdate = true;

                laserGlowBackMat.map = laserTexDark;
                laserGlowBackMat.blending = THREE.AdditiveBlending;
                laserGlowBackMat.opacity = 0.34;
                laserGlowBackMat.needsUpdate = true;

                filamentMat.color.setHex(0x6af2b8);
                filamentMat.blending = THREE.AdditiveBlending;
                filamentMat.opacity = 0.56;
                filamentMat.needsUpdate = true;

                pulseMat.color.setHex(0x92ffd0);
                pulseMat.blending = THREE.AdditiveBlending;
                pulseMat.opacity = 0.92;
                pulseMat.needsUpdate = true;

                exitLipMat.color.setHex(0x6af2b8);
                shadowMat.opacity = 0.50;
            }
        }

        applyTheme(isLightMode);

        const themeObserver = new MutationObserver(() => {
            const nowLight = document.body.classList.contains('light-mode');
            if (nowLight !== isLightMode) applyTheme(nowLight);
        });
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        // ------------------------------------------------------------------
        // Interactive Tab Stage Sync + Drag-to-Orbit + Click Scan Pulse
        // ------------------------------------------------------------------
        let activeStep = 'before';
        let targetLookX = 0.15;
        let currentLookX = 0.15;
        let targetCamX = 0.35;
        let currentCamX = 0.35;
        let scanPulse = 0.0;

        function setPipelineStep(step) {
            activeStep = step || 'before';
            if (activeStep === 'before') {
                targetLookX = -0.25;
                targetCamX = -0.35;
            } else if (activeStep === 'pipeline') {
                targetLookX = 0.05;
                targetCamX = 0.25;
                scanPulse = 1.0;
            } else {
                targetLookX = 0.55;
                targetCamX = 0.95;
                scanPulse = 0.7;
            }
        }

        workflowSec.addEventListener('ofl:workflow-step', (e) => {
            if (e.detail && e.detail.step) setPipelineStep(e.detail.step);
        });
        // Direct fallback listener in case event wasn't dispatched
        workflowSec.querySelectorAll('.ofl-bento-tab').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (btn.dataset.step) setPipelineStep(btn.dataset.step);
            });
        });

        let isDragging = false;
        let dragMoved = false;
        let lastPx = 0;
        let lastPy = 0;
        let userYaw = 0;
        let userPitch = 0;
        let targetYaw = 0;
        let targetPitch = 0;
        let hoverX = 0;
        let hoverY = 0;

        stage.addEventListener('pointerdown', (e) => {
            isDragging = true;
            dragMoved = false;
            lastPx = e.clientX;
            lastPy = e.clientY;
            stage.classList.add('is-dragging');
            if (stage.setPointerCapture) {
                try { stage.setPointerCapture(e.pointerId); } catch (_) {}
            }
        });

        stage.addEventListener('pointermove', (e) => {
            const rect = stage.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            }
            if (!isDragging) return;
            const dx = e.clientX - lastPx;
            const dy = e.clientY - lastPy;
            if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragMoved = true;
            lastPx = e.clientX;
            lastPy = e.clientY;
            targetYaw = Math.max(-0.56, Math.min(0.56, targetYaw + dx * 0.0065));
            targetPitch = Math.max(-0.26, Math.min(0.30, targetPitch + dy * 0.0055));
        });

        function endDrag(e) {
            if (!isDragging) return;
            isDragging = false;
            stage.classList.remove('is-dragging');
            if (!dragMoved) {
                scanPulse = 1.0;
            }
            if (stage.releasePointerCapture && e && e.pointerId !== undefined) {
                try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
            }
        }
        stage.addEventListener('pointerup', endDrag);
        stage.addEventListener('pointercancel', endDrag);
        stage.addEventListener('pointerleave', () => {
            hoverX = 0;
            hoverY = 0;
            if (!isDragging) {
                targetYaw *= 0.4;
                targetPitch *= 0.4;
            }
        });

        // ------------------------------------------------------------------
        // Resize Handling
        // ------------------------------------------------------------------
        function resize() {
            const w = Math.max(260, stage.clientWidth || 540);
            const h = Math.max(220, stage.clientHeight || 360);
            camera.aspect = w / h;
            // Adjust distance slightly on narrower screens so full machine fits with zero clipping
            const narrowFactor = w < 420 ? 1.18 : 1.0;
            camera.position.set(currentCamX, 5.45 * narrowFactor, 12.2 * narrowFactor);
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        }

        resize();
        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(resize).observe(stage);
        } else {
            window.addEventListener('resize', resize, { passive: true });
        }

        // ------------------------------------------------------------------
        // Animation Loop (IntersectionObserver Auto-Pause)
        // ------------------------------------------------------------------
        let isVisible = true;
        let isTabActive = !document.hidden;
        let rafId = 0;
        let prevTs = performance.now();
        let elapsed = 0;

        function syncLoop() {
            if (isVisible && isTabActive) {
                if (!rafId) {
                    prevTs = performance.now();
                    rafId = requestAnimationFrame(tick);
                }
            } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        }

        function renderFrame(dt) {
            const speedMul = activeStep === 'pipeline' ? 1.45 : 1.0;
            elapsed += dt * (reducedMotion ? 0.15 : speedMul);

            // Smooth camera & orbit damping
            userYaw += (targetYaw - userYaw) * Math.min(1, dt * 6.5);
            userPitch += (targetPitch - userPitch) * Math.min(1, dt * 6.5);
            currentLookX += (targetLookX - currentLookX) * Math.min(1, dt * 4.5);
            currentCamX += (targetCamX - currentCamX) * Math.min(1, dt * 4.5);

            const idleBreath = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.035;
            root.rotation.y = BASE_ROT_Y + userYaw + hoverX * 0.075 + idleBreath;
            root.rotation.x = BASE_ROT_X + userPitch + hoverY * 0.045;

            const w = Math.max(260, stage.clientWidth || 540);
            const narrowFactor = w < 420 ? 1.18 : 1.0;
            camera.position.x = currentCamX;
            camera.position.y = 5.45 * narrowFactor;
            camera.position.z = 12.2 * narrowFactor;
            camera.lookAt(currentLookX, 0.26, 0);

            // Decay scan pulse
            if (scanPulse > 0.001) {
                scanPulse = Math.max(0, scanPulse - dt * 1.45);
            }

            // Conveyor belt ribs + transforming sheet scroll
            const beltSpeed = 0.22;
            sheetUniforms.uScroll.value = (elapsed * beltSpeed) % 1.0;
            sheetUniforms.uPulse.value = scanPulse;

            const span = deckW * 0.92;
            for (let i = 0; i < beltRibs.length; i++) {
                const frac = ((i / RIB_COUNT) + elapsed * beltSpeed) % 1.0;
                beltRibs[i].position.x = -span * 0.5 + frac * span;
            }
            leftRoller.rotation.z = -elapsed * 1.4;
            rightRoller.rotation.z = -elapsed * 1.4;

            // Laser curtain subtle shimmer & pulse
            const scanShimmer = 0.84 + Math.sin(elapsed * 5.2) * 0.10 + scanPulse * 0.35;
            laserCurtainMat.opacity = (isLightMode ? 0.64 : 0.80) * Math.min(1.25, scanShimmer);
            scanPointLight.intensity = (isLightMode ? 1.35 : 2.1) * scanShimmer;

            // Left curved PDF sheets gentle aerodynamic flutter
            const pdfBoost = activeStep === 'before' ? 1.35 : 1.0;
            for (let i = 0; i < pdfMeshes.length; i++) {
                const item = pdfMeshes[i];
                const t = elapsed * 1.35 + item.phase;
                item.mesh.position.y = item.basePos.y + Math.sin(t) * 0.095 * pdfBoost;
                item.mesh.position.x = item.basePos.x + Math.cos(t * 0.75) * 0.055 * pdfBoost;
                item.mesh.rotation.z = item.baseRot.z + Math.sin(t * 0.9) * 0.045;
            }

            // Right fanned emerald ledger cards buoyant hover
            const ledgerBoost = activeStep === 'after' ? 1.35 : 1.0;
            for (let i = 0; i < ledgerCards.length; i++) {
                const card = ledgerCards[i];
                const t = elapsed * 1.15 + card.phase;
                card.mesh.position.y = card.basePos.y + Math.sin(t) * 0.075 * ledgerBoost;
            }

            // Traveling emerald data pulses along curved filaments
            const pulseSpeedMul = activeStep === 'after' ? 1.45 : (1.0 + scanPulse * 0.8);
            for (let i = 0; i < pulses.length; i++) {
                const p = pulses[i];
                const u = (p.offset + elapsed * p.speed * pulseSpeedMul) % 1.0;
                p.curve.getPoint(u, p.sprite.position);
                const s = (0.17 + Math.sin(u * Math.PI) * 0.11) * (1.0 + scanPulse * 0.25);
                p.sprite.scale.set(s, s, 1);
            }

            renderer.render(scene, camera);
        }

        function tick(now) {
            if (!isVisible || !isTabActive) {
                rafId = 0;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - prevTs) * 0.001));
            prevTs = now;
            renderFrame(dt);
            rafId = requestAnimationFrame(tick);
        }

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                const vis = Boolean(entries[0] && entries[0].isIntersecting);
                if (vis === isVisible) return;
                isVisible = vis;
                syncLoop();
            }, { threshold: 0.05 });
            io.observe(workflowSec);
        }

        document.addEventListener('visibilitychange', () => {
            isTabActive = !document.hidden;
            syncLoop();
        });

        // Render initial frame immediately and start loop
        renderFrame(0.016);
        syncLoop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(initWorkflowPipeline3D, 0));
    } else {
        setTimeout(initWorkflowPipeline3D, 0);
    }
})();
