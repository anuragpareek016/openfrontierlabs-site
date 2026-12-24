/* ==========================================================================
   OPENFRONTIER LABS — PHOTOREAL GALLERY SCONCE & WEBGL2 VOLUMETRIC SHADER
   Concept 05: Real photoreal brushed-brass sconce asset paired with a custom
   GLSL WebGL volumetric spotlight, anisotropic champagne bezel specular sheen,
   3D dial relief wall shadow, and area-light ray-projected cursor penumbra.
   ========================================================================== */
(function () {
    'use strict';

    const VERT_SRC = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
            vUv = aPos * 0.5 + 0.5;
            gl_Position = vec4(aPos, 0.0, 1.0);
        }
    `;

    // Wall backdrop volumetric spotlight + dial wall shadow (behind dial)
    const WALL_FRAG_SRC = `
        precision highp float;
        varying vec2 vUv;

        uniform vec2 uRes;
        uniform vec2 uLampPos;      // Normalized [0..1] in canvas space (Y=0 bottom, Y=1 top)
        uniform float uLampHalfW;   // Half-width of horizontal tungsten diffuser tube
        uniform vec2 uAimDir;       // Normalized downward spotlight aim direction
        uniform vec2 uDialCenter;   // Dial center in canvas UV
        uniform float uDialRadius;  // Dial radius in aspect-corrected units
        uniform float uIntensity;   // Dynamic glow intensity
        uniform float uLightMode;   // 0.0 = dark obsidian, 1.0 = light alabaster
        uniform float uTime;

        // Interleaved gradient noise for zero 8-bit banding on dark monitors
        float ign(vec2 p) {
            return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
        }

        // Smooth value noise for subtle museum volumetric dust haze
        float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        float noise2(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash21(i);
            float b = hash21(i + vec2(1.0, 0.0));
            float c = hash21(i + vec2(0.0, 1.0));
            float d = hash21(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
            float aspect = uRes.x / max(1.0, uRes.y);
            vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y);
            vec2 lamp = vec2((uLampPos.x - 0.5) * aspect, uLampPos.y);
            vec2 dialC = vec2((uDialCenter.x - 0.5) * aspect, uDialCenter.y);

            // Closest point on the horizontal frosted tungsten diffuser bar
            float clampedX = clamp(p.x, lamp.x - uLampHalfW, lamp.x + uLampHalfW);
            vec2 emitPt = vec2(clampedX, lamp.y);
            vec2 toP = p - emitPt;
            float dist = length(toP);
            vec2 dir = toP / max(dist, 0.0001);

            // Only emit downward hemisphere below the sconce housing
            float belowMask = smoothstep(0.04, -0.045, p.y - lamp.y);

            // Spotlight angular cone around uAimDir
            float cosAng = dot(dir, normalize(uAimDir));
            float wideCone = smoothstep(0.32, 0.94, cosAng);
            float tightCore = smoothstep(0.68, 0.992, cosAng);

            // Inverse-square physical falloff
            float attenWide = 1.0 / (1.0 + dist * dist * 4.8);
            float attenCore = 1.0 / (1.0 + dist * dist * 10.5);
            float nearTubeGlow = exp(-dist * 11.5) * smoothstep(0.055, -0.02, p.y - lamp.y);

            // Subtle slow drifting museum air haze inside cone
            float haze = 0.92 + 0.08 * noise2(p * 4.5 + vec2(uTime * 0.04, -uTime * 0.06));

            // Radial fade at canvas edges so there is never a hard rectangle border
            float edgeFadeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
            float edgeFadeY = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.96, vUv.y);
            float edgeMask = edgeFadeX * edgeFadeY;

            // Combine volumetric light components
            float beam = (wideCone * attenWide * 0.72 + tightCore * attenCore * 0.56 + nearTubeGlow * 0.75) * belowMask * haze * uIntensity * edgeMask;

            // Sculptural 3D drop shadow cast by the raised dial onto the wall behind it
            vec2 lampToDial = dialC - lamp;
            vec2 shadowOffset = normalize(lampToDial) * 0.042 + vec2(uAimDir.x * -0.018, -0.014);
            vec2 shadowCenter = dialC + shadowOffset;
            float dShadow = length(p - shadowCenter) - uDialRadius * 0.985;
            float dialWallShadow = (1.0 - smoothstep(-0.02, 0.095, dShadow)) * edgeMask;

            // 2700K Tungsten -> Champagne Amber -> Warm Terracotta gradient
            vec3 warmCore = vec3(1.00, 0.94, 0.80);
            vec3 warmMid  = vec3(0.93, 0.71, 0.45);
            vec3 warmEdge = vec3(0.84, 0.47, 0.31);

            vec3 lightCol = mix(warmEdge, warmMid, clamp(beam * 1.4, 0.0, 1.0));
            lightCol = mix(lightCol, warmCore, clamp(tightCore * attenCore * 1.15 + nearTubeGlow * 0.9, 0.0, 1.0));

            // Dither to eliminate gradient banding
            float dither = (ign(gl_FragCoord.xy) - 0.5) / 255.0;

            if (uLightMode < 0.5) {
                // Dark Obsidian Gallery Mode: luminous warm light + deep shadow cut
                float shadowDarken = dialWallShadow * 0.62;
                vec3 col = lightCol * (beam * (1.0 - shadowDarken * 0.75)) + dither;
                float alpha = clamp(beam * 0.68 + shadowDarken * 0.55, 0.0, 0.92);
                // Blend dark shadow color where shadow dominates over light
                vec3 finalCol = mix(col, vec3(0.01, 0.01, 0.01), shadowDarken * (1.0 - clamp(beam * 1.4, 0.0, 1.0)));
                gl_FragColor = vec4(max(finalCol, 0.0), alpha);
            } else {
                // Light Alabaster Gallery Mode: refined sunlit warm wash + crisp gallery shadow
                vec3 lightWarm = mix(vec3(0.95, 0.75, 0.52), vec3(1.0, 0.93, 0.78), clamp(beam * 1.3, 0.0, 1.0));
                float lightAlpha = clamp(beam * 0.34, 0.0, 0.42);
                float shadowAlpha = dialWallShadow * 0.19;
                vec3 finalCol = mix(lightWarm, vec3(0.10, 0.08, 0.06), clamp(shadowAlpha / max(lightAlpha + shadowAlpha, 0.001), 0.0, 1.0)) + dither;
                gl_FragColor = vec4(finalCol, clamp(lightAlpha + shadowAlpha * 0.85, 0.0, 0.48));
            }
        }
    `;

    // Surface specular bezel glint + volumetric top veil + ray-projected cursor penumbra shadow (over dial)
    const SURFACE_FRAG_SRC = `
        precision highp float;
        varying vec2 vUv;

        uniform vec2 uRes;
        uniform vec2 uLampPos;
        uniform vec2 uDialCenter;
        uniform float uDialRadius;
        uniform vec2 uCursorPos;        // Cursor UV in canvas space
        uniform float uCursorActive;    // Smooth 0..1 visibility
        uniform float uIntensity;
        uniform float uLightMode;

        // Signed distance to a triangle (for crisp architectural pointer shadow)
        float sdTriangle(vec2 p, vec2 a, vec2 b, vec2 c) {
            vec2 e0 = b - a, e1 = c - b, e2 = a - c;
            vec2 v0 = p - a, v1 = p - b, v2 = p - c;
            vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
            vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
            vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
            float s = sign(e0.x * e2.y - e0.y * e2.x);
            vec2 d = min(min(
                vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
                vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
                vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
            return -sqrt(d.x) * sign(d.y);
        }

        // Signed distance to a line segment (pointer stem)
        float sdSegment(vec2 p, vec2 a, vec2 b) {
            vec2 pa = p - a, ba = b - a;
            float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
            return length(pa - ba * h);
        }

        // Classic precision arrow cursor SDF in local space (tip at origin)
        float sdPointer(vec2 q, float scale) {
            q /= scale;
            // Arrow head triangle (pointing up-left, Y+ is up in WebGL UV)
            float tri = sdTriangle(q, vec2(0.0, 0.0), vec2(0.0, -1.0), vec2(0.72, -0.70));
            // Subtle tail stem
            float stem = sdSegment(q, vec2(0.26, -0.68), vec2(0.46, -1.14)) - 0.075;
            return min(tri, stem) * scale;
        }

        void main() {
            float aspect = uRes.x / max(1.0, uRes.y);
            vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y);
            vec2 lamp = vec2((uLampPos.x - 0.5) * aspect, uLampPos.y);
            vec2 dialC = vec2((uDialCenter.x - 0.5) * aspect, uDialCenter.y);
            vec2 cursor = vec2((uCursorPos.x - 0.5) * aspect, uCursorPos.y);

            vec2 dVec = p - dialC;
            float dDist = length(dVec);

            // 1. Anisotropic Champagne-Gold Specular Highlight on Outer & Inner Chronometer Bezels
            vec2 lightDirOnDial = normalize(lamp - dialC);
            // Bias slightly toward cursor X so metallic sheen responds smoothly to cursor movement
            vec2 cursorBias = clamp((cursor - dialC) * 0.42, -0.35, 0.35);
            vec2 specDir = normalize(lightDirOnDial + vec2(cursorBias.x, 0.0));

            vec2 pNorm = dVec / max(dDist, 0.0001);
            float facing = max(0.0, dot(pNorm, specDir));
            float specTight = pow(facing, 10.0);
            float specBroad = pow(facing, 3.2);

            float outerRing = exp(-pow((dDist - uDialRadius * 0.968) / 0.011, 2.0));
            float innerRing = exp(-pow((dDist - uDialRadius * 0.722) / 0.007, 2.0));

            float bezelGlint = (outerRing * (specTight * 0.85 + specBroad * 0.24) + innerRing * specTight * 0.42) * uIntensity;

            // 2. Subtle Warm Atmospheric Top-Rim Grazing Veil on Upper Dial Face
            float insideDial = 1.0 - smoothstep(uDialRadius * 0.96, uDialRadius * 1.01, dDist);
            float topGraze = smoothstep(0.15, 0.98, dot(pNorm, lightDirOnDial)) * smoothstep(uDialRadius * 0.15, uDialRadius * 0.98, dDist);
            float dialVeil = insideDial * topGraze * 0.12 * uIntensity;

            // 3. Physically Ray-Projected Area-Light Cursor Penumbra Shadow
            float shadowMask = 0.0;
            if (uCursorActive > 0.005) {
                vec2 rayFromLamp = cursor - lamp;
                float rayLen = length(rayFromLamp);
                // Project shadow further along the light ray (as if cursor floats above the dial/wall)
                float projDepth = clamp(0.085 + rayLen * 0.11, 0.085, 0.21);
                vec2 shadowOrigin = cursor + rayFromLamp * projDepth + vec2(0.0, -0.014);

                // Rotate shadow slightly along the light ray angle
                float rayAng = atan(rayFromLamp.x, max(0.08, -rayFromLamp.y));
                float rot = clamp(-rayAng * 0.28, -0.35, 0.35);
                float c = cos(rot), s = sin(rot);
                vec2 localQ = p - shadowOrigin;
                localQ = vec2(localQ.x * c - localQ.y * s, localQ.x * s + localQ.y * c);

                float ptrScale = 0.036 + rayLen * 0.014;
                float sdf = sdPointer(localQ, ptrScale);

                // Penumbra softness increases naturally with distance from the sconce lamp
                float penumbra = 0.0065 + rayLen * 0.016;
                float softPtr = 1.0 - smoothstep(-0.002, penumbra, sdf);

                // Cone falloff: shadow is strongest inside the spotlight cone, fades near outer hero edges
                float coneAtten = smoothstep(0.95, 0.18, abs(rayAng)) * smoothstep(1.05, 0.15, rayLen);
                shadowMask = softPtr * coneAtten * uCursorActive;
            }

            // Composite specular glint + grazing veil + cursor shadow
            vec3 glintCol = mix(vec3(0.98, 0.85, 0.62), vec3(1.0, 0.97, 0.90), clamp(specTight, 0.0, 1.0));
            float glintStrength = (uLightMode < 0.5) ? (bezelGlint * 0.52 + dialVeil) : (bezelGlint * 0.36 + dialVeil * 0.45);
            float shadowStrength = (uLightMode < 0.5) ? (shadowMask * 0.62) : (shadowMask * 0.36);

            vec3 shadowCol = (uLightMode < 0.5) ? vec3(0.01, 0.01, 0.01) : vec3(0.09, 0.07, 0.05);
            float totalAlpha = clamp(glintStrength + shadowStrength, 0.0, 0.88);
            vec3 outCol = mix(glintCol, shadowCol, clamp(shadowStrength / max(glintStrength + shadowStrength, 0.0001), 0.0, 1.0));

            gl_FragColor = vec4(outCol, totalAlpha);
        }
    `;

    function createShader(gl, type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createProgram(gl, vertSrc, fragSrc) {
        const vs = createShader(gl, gl.VERTEX_SHADER, vertSrc);
        const fs = createShader(gl, gl.FRAGMENT_SHADER, fragSrc);
        if (!vs || !fs) return null;
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.deleteProgram(prog);
            return null;
        }
        return prog;
    }

    function setupCanvasContext(canvas, fragSrc) {
        if (!canvas) return null;
        const gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: false,
            depth: false,
            stencil: false,
            premultipliedAlpha: false,
            preserveDrawingBuffer: false,
            powerPreference: 'high-performance'
        });
        if (!gl) return null;

        const prog = createProgram(gl, VERT_SRC, fragSrc);
        if (!prog) return null;

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1, -1, 1, -1, -1, 1,
            -1, 1, 1, -1, 1, 1
        ]), gl.STATIC_DRAW);

        const posLoc = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.useProgram(prog);
        return { gl, prog };
    }

    function initHeroSconceWebGL() {
        const hero = document.getElementById('home');
        const stage = document.querySelector('.ofl-hero-drafting-stage');
        const dialContainer = document.getElementById('hero-profile-container');
        const sconceWrap = document.getElementById('ofl-gallery-sconce');
        const sconceImg = document.getElementById('ofl-sconce-img');
        const wallCanvas = document.getElementById('ofl-sconce-wall-gl');
        const surfaceCanvas = document.getElementById('ofl-sconce-surface-gl');
        const dialShadowFilter = document.querySelector('#ofl-dial-case-shadow feDropShadow');

        if (!hero || !stage || !dialContainer || !sconceWrap || !wallCanvas || !surfaceCanvas) return;

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

        const wallCtx = setupCanvasContext(wallCanvas, WALL_FRAG_SRC);
        const surfCtx = setupCanvasContext(surfaceCanvas, SURFACE_FRAG_SRC);
        if (!wallCtx || !surfCtx) {
            sconceWrap.classList.add('is-webgl-fallback');
            return;
        }

        const wGL = wallCtx.gl;
        const wU = {
            res: wGL.getUniformLocation(wallCtx.prog, 'uRes'),
            lampPos: wGL.getUniformLocation(wallCtx.prog, 'uLampPos'),
            lampHalfW: wGL.getUniformLocation(wallCtx.prog, 'uLampHalfW'),
            aimDir: wGL.getUniformLocation(wallCtx.prog, 'uAimDir'),
            dialCenter: wGL.getUniformLocation(wallCtx.prog, 'uDialCenter'),
            dialRadius: wGL.getUniformLocation(wallCtx.prog, 'uDialRadius'),
            intensity: wGL.getUniformLocation(wallCtx.prog, 'uIntensity'),
            lightMode: wGL.getUniformLocation(wallCtx.prog, 'uLightMode'),
            time: wGL.getUniformLocation(wallCtx.prog, 'uTime')
        };

        const sGL = surfCtx.gl;
        const sU = {
            res: sGL.getUniformLocation(surfCtx.prog, 'uRes'),
            lampPos: sGL.getUniformLocation(surfCtx.prog, 'uLampPos'),
            dialCenter: sGL.getUniformLocation(surfCtx.prog, 'uDialCenter'),
            dialRadius: sGL.getUniformLocation(surfCtx.prog, 'uDialRadius'),
            cursorPos: sGL.getUniformLocation(surfCtx.prog, 'uCursorPos'),
            cursorActive: sGL.getUniformLocation(surfCtx.prog, 'uCursorActive'),
            intensity: sGL.getUniformLocation(surfCtx.prog, 'uIntensity'),
            lightMode: sGL.getUniformLocation(surfCtx.prog, 'uLightMode')
        };

        // Cached geometry in canvas UV space
        let canvasRect = wallCanvas.getBoundingClientRect();
        let lampUvX = 0.5;
        let lampUvY = 0.88;
        let lampHalfW = 0.085;
        let dialUvX = 0.5;
        let dialUvY = 0.47;
        let dialRadiusUv = 0.34;

        function syncGeometry() {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            canvasRect = wallCanvas.getBoundingClientRect();
            const cw = Math.max(2, Math.round(canvasRect.width * dpr));
            const ch = Math.max(2, Math.round(canvasRect.height * dpr));

            if (wallCanvas.width !== cw || wallCanvas.height !== ch) {
                wallCanvas.width = cw;
                wallCanvas.height = ch;
                wGL.viewport(0, 0, cw, ch);
            }
            if (surfaceCanvas.width !== cw || surfaceCanvas.height !== ch) {
                surfaceCanvas.width = cw;
                surfaceCanvas.height = ch;
                sGL.viewport(0, 0, cw, ch);
            }

            if (canvasRect.width < 10 || canvasRect.height < 10) return;
            const aspect = canvasRect.width / canvasRect.height;

            const sRect = sconceWrap.getBoundingClientRect();
            const dRect = dialContainer.getBoundingClientRect();

            // Frosted tungsten diffuser strip sits at ~86% down from top of the sconce PNG
            lampUvX = ((sRect.left + sRect.width * 0.5) - canvasRect.left) / canvasRect.width;
            lampUvY = 1.0 - (((sRect.top + sRect.height * 0.86) - canvasRect.top) / canvasRect.height);
            lampHalfW = ((sRect.width * 0.34) / canvasRect.width) * aspect;

            dialUvX = ((dRect.left + dRect.width * 0.5) - canvasRect.left) / canvasRect.width;
            dialUvY = 1.0 - (((dRect.top + dRect.height * 0.5) - canvasRect.top) / canvasRect.height);
            dialRadiusUv = (dRect.width * 0.488) / canvasRect.height;
        }

        // Smooth animation state
        let targetAimX = 0.0;
        let currentAimX = 0.0;
        let aimVel = 0.0;

        let targetIntensity = 0.92;
        let currentIntensity = 0.92;

        let targetCursorUvX = 0.5;
        let targetCursorUvY = 0.5;
        let currentCursorUvX = 0.5;
        let currentCursorUvY = 0.5;
        let targetCursorActive = 0.0;
        let currentCursorActive = 0.0;

        let targetLightMode = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
        let currentLightMode = targetLightMode;

        let targetShadowDx = 0;
        let currentShadowDx = 0;
        let targetShadowDy = 15;
        let currentShadowDy = 15;

        let isVisible = true;
        let rafId = null;
        let lastTime = performance.now();
        let elapsed = 0;

        function clamp(v, lo, hi) {
            return v < lo ? lo : (v > hi ? hi : v);
        }

        function onPointerMove(e) {
            if (reducedMotion || coarsePointer) return;
            if (canvasRect.width < 10 || canvasRect.height < 10) syncGeometry();

            const uvX = (e.clientX - canvasRect.left) / canvasRect.width;
            const uvY = 1.0 - ((e.clientY - canvasRect.top) / canvasRect.height);

            const dx = uvX - lampUvX;
            const dy = Math.max(0.08, lampUvY - uvY);
            targetAimX = clamp(dx / dy * 0.36, -0.34, 0.34);

            const distToDial = Math.hypot(uvX - dialUvX, uvY - dialUvY);
            const proximity = clamp(1.0 - distToDial / 0.65, 0.0, 1.0);
            targetIntensity = 0.90 + proximity * 0.22;

            // Dynamic 3D dial case drop-shadow offset
            const normX = clamp((uvX - dialUvX) * 2.4, -1.0, 1.0);
            const normY = clamp((uvY - dialUvY) * 2.4, -1.0, 1.0);
            targetShadowDx = clamp(-normX * 11.5, -12.0, 12.0);
            targetShadowDy = clamp(14.5 + normY * 4.5, 10.0, 21.0);

            const inStage = uvX > 0.04 && uvX < 0.96 && uvY > 0.04 && uvY < (lampUvY - 0.02);
            if (inStage) {
                if (targetCursorActive < 0.05) {
                    currentCursorUvX = uvX;
                    currentCursorUvY = uvY;
                }
                targetCursorUvX = uvX;
                targetCursorUvY = uvY;
                targetCursorActive = 1.0;
            } else {
                targetCursorActive = 0.0;
            }
        }

        function onPointerLeave() {
            targetAimX = 0.0;
            targetIntensity = 0.92;
            targetCursorActive = 0.0;
            targetShadowDx = 0;
            targetShadowDy = 15;
        }

        function renderFrame(now) {
            if (!isVisible) {
                rafId = null;
                return;
            }

            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            elapsed += dt;

            // Spring damping on aim vector
            const idleDrift = (targetCursorActive < 0.1 && !reducedMotion) ? Math.sin(elapsed * 0.7) * 0.022 : 0.0;
            const stiffness = 85.0;
            const damping = 14.5;
            const acc = ((targetAimX + idleDrift) - currentAimX) * stiffness - aimVel * damping;
            aimVel += acc * dt;
            currentAimX += aimVel * dt;

            const kSlow = 1.0 - Math.exp(-8.5 * dt);
            const kFast = 1.0 - Math.exp(-18.0 * dt);

            currentIntensity += (targetIntensity - currentIntensity) * kSlow;
            currentLightMode += (targetLightMode - currentLightMode) * kSlow;
            currentCursorUvX += (targetCursorUvX - currentCursorUvX) * kFast;
            currentCursorUvY += (targetCursorUvY - currentCursorUvY) * kFast;
            currentCursorActive += (targetCursorActive - currentCursorActive) * kSlow;
            currentShadowDx += (targetShadowDx - currentShadowDx) * kSlow;
            currentShadowDy += (targetShadowDy - currentShadowDy) * kSlow;

            // Subtle 3D perspective micro-tilt on photoreal brass sconce fixture
            if (sconceImg && !reducedMotion) {
                const rotY = (currentAimX * 14.0).toFixed(2);
                const rotZ = (-currentAimX * 4.5).toFixed(2);
                sconceImg.style.transform = `perspective(700px) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;
            }

            // Dynamic 3D dial case shadow
            if (dialShadowFilter) {
                dialShadowFilter.setAttribute('dx', currentShadowDx.toFixed(2));
                dialShadowFilter.setAttribute('dy', currentShadowDy.toFixed(2));
            }

            // Normalize downward aim vector
            const aimLen = Math.hypot(currentAimX, -1.0);
            const aimX = currentAimX / aimLen;
            const aimY = -1.0 / aimLen;

            // Render Pass 1: Wall Volumetric Spotlight + Dial Relief Shadow
            wGL.clearColor(0, 0, 0, 0);
            wGL.clear(wGL.COLOR_BUFFER_BIT);
            wGL.uniform2f(wU.res, wallCanvas.width, wallCanvas.height);
            wGL.uniform2f(wU.lampPos, lampUvX, lampUvY);
            wGL.uniform1f(wU.lampHalfW, lampHalfW);
            wGL.uniform2f(wU.aimDir, aimX, aimY);
            wGL.uniform2f(wU.dialCenter, dialUvX, dialUvY);
            wGL.uniform1f(wU.dialRadius, dialRadiusUv);
            wGL.uniform1f(wU.intensity, currentIntensity);
            wGL.uniform1f(wU.lightMode, currentLightMode);
            wGL.uniform1f(wU.time, elapsed);
            wGL.drawArrays(wGL.TRIANGLES, 0, 6);

            // Render Pass 2: Bezel Specular Sheen + Grazing Veil + Ray-Projected Cursor Penumbra
            sGL.clearColor(0, 0, 0, 0);
            sGL.clear(sGL.COLOR_BUFFER_BIT);
            sGL.uniform2f(sU.res, surfaceCanvas.width, surfaceCanvas.height);
            sGL.uniform2f(sU.lampPos, lampUvX, lampUvY);
            sGL.uniform2f(sU.dialCenter, dialUvX, dialUvY);
            sGL.uniform1f(sU.dialRadius, dialRadiusUv);
            sGL.uniform2f(sU.cursorPos, currentCursorUvX, currentCursorUvY);
            sGL.uniform1f(sU.cursorActive, currentCursorActive);
            sGL.uniform1f(sU.intensity, currentIntensity);
            sGL.uniform1f(sU.lightMode, currentLightMode);
            sGL.drawArrays(sGL.TRIANGLES, 0, 6);

            if (!reducedMotion) {
                rafId = window.requestAnimationFrame(renderFrame);
            }
        }

        function startLoop() {
            if (rafId !== null || !isVisible) return;
            syncGeometry();
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(renderFrame);
        }

        function stopLoop() {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        // Observe theme toggle changes live
        const themeObserver = new MutationObserver(function () {
            targetLightMode = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
            if (reducedMotion) {
                currentLightMode = targetLightMode;
                renderFrame(performance.now());
            }
        });
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        hero.addEventListener('pointermove', onPointerMove, { passive: true });
        hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
        window.addEventListener('resize', syncGeometry, { passive: true });
        window.addEventListener('scroll', function () {
            // Re-sync cached bounding box lazily if hero is visible
            if (isVisible) canvasRect = wallCanvas.getBoundingClientRect();
        }, { passive: true });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                isVisible = false;
                stopLoop();
            } else {
                isVisible = true;
                startLoop();
            }
        });

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(function (entries) {
                const entry = entries[0];
                if (!entry) return;
                if (entry.isIntersecting && !document.hidden) {
                    isVisible = true;
                    startLoop();
                } else {
                    isVisible = false;
                    stopLoop();
                }
            }, { threshold: 0.02 });
            io.observe(hero);
        }

        // Initial geometry sync (and re-sync once sconce image finishes loading)
        syncGeometry();
        if (sconceImg && !sconceImg.complete) {
            sconceImg.addEventListener('load', syncGeometry, { once: true });
        }

        if (reducedMotion) {
            renderFrame(performance.now());
        } else {
            startLoop();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroSconceWebGL);
    } else {
        initHeroSconceWebGL();
    }
})();
