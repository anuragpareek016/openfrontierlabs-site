/* ==========================================================================
   OPENFRONTIER LABS · MATTE DARK PLASTER STUDIO WALL & LANTERN ENGINE
   Renders a photographic matte warm-obsidian Venetian plaster wall with
   organic multi-scale stucco grain, subtle overhead warm falloff, smooth
   cursor-reactive golden lantern sheen, and delicate floating dust motes.
   Zero diagonal stripes, zero neon blobs. Clean alabaster Light Mode preserved.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Matte Architectural Wall Base Layer (replaces old neon ribbon blobs)
    const backdrop = document.createElement('div');
    backdrop.className = 'fluid-mesh-backdrop ofl-studio-plaster-base';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(backdrop, document.body.firstChild);

    // 2. Fine Photographic Plaster Grain Overlay (multi-scale organic matte texture)
    const grainEl = document.createElement('div');
    grainEl.className = 'fluid-grain-overlay ofl-studio-plaster-grain';
    grainEl.setAttribute('aria-hidden', 'true');
    try {
        const size = 256;
        const gTile = document.createElement('canvas');
        gTile.width = size;
        gTile.height = size;
        const gCtx = gTile.getContext('2d');
        const gImg = gCtx.createImageData(size, size);
        const data = gImg.data;
        for (let i = 0; i < data.length; i += 4) {
            // Warm neutral fine stucco grain (triangular PDF around 128)
            const n = Math.floor(((Math.random() + Math.random()) * 0.5) * 255);
            data[i] = Math.min(255, n + 3);
            data[i + 1] = n;
            data[i + 2] = Math.max(0, n - 4);
            data[i + 3] = 255;
        }
        gCtx.putImageData(gImg, 0, 0);
        grainEl.style.backgroundImage = `url(${gTile.toDataURL('image/png')})`;
    } catch (_) {
        // Fallback if canvas data URL is restricted
    }
    document.body.insertBefore(grainEl, backdrop.nextSibling);

    // 3. Full-Viewport WebGL Matte Plaster & Warm Cursor Lantern Canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'reactive-grid-canvas';
    Object.assign(canvas.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        zIndex: '-2',
        pointerEvents: 'none'
    });
    document.body.insertBefore(canvas, grainEl);

    let targetLight = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
    let currentLight = targetLight;

    let width = window.innerWidth || 1;
    let height = window.innerHeight || 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let targetMouseX = 0.68;
    let targetMouseY = 0.58;
    let currentMouseX = 0.68;
    let currentMouseY = 0.58;
    let pointerActive = 0.0;
    let targetScrollNorm = 0.0;
    let currentScrollNorm = 0.0;

    const startTime = performance.now();

    window.updateGridTheme = function () {
        targetLight = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
    };

    const bodyObserver = new MutationObserver(() => {
        targetLight = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    function pushPointer(clientX, clientY) {
        if (!width || !height) return;
        targetMouseX = Math.max(0, Math.min(1, clientX / width));
        targetMouseY = Math.max(0, Math.min(1, 1.0 - (clientY / height)));
        pointerActive = 1.0;
    }

    document.addEventListener('mousemove', (e) => pushPointer(e.clientX, e.clientY), { passive: true });
    document.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            pushPointer(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    window.addEventListener('scroll', () => {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        targetScrollNorm = Math.min(1, Math.max(0, window.scrollY / docH));
    }, { passive: true });

    const gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false
    });

    function resizeCanvas() {
        width = window.innerWidth || 1;
        height = window.innerHeight || 1;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        if (gl) {
            gl.viewport(0, 0, canvas.width, canvas.height);
        }
    }

    if (!gl) {
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        return;
    }

    const vertSrc = `
        attribute vec2 a_pos;
        void main() {
            gl_Position = vec4(a_pos, 0.0, 1.0);
        }
    `;

    const fragSrc = `
        precision highp float;

        uniform vec2 u_res;
        uniform vec2 u_mouse;
        uniform float u_pointerActive;
        uniform float u_time;
        uniform float u_light;
        uniform float u_scroll;

        float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        float valueNoise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            float a = hash21(i);
            float b = hash21(i + vec2(1.0, 0.0));
            float c = hash21(i + vec2(0.0, 1.0));
            float d = hash21(i + vec2(1.0, 1.0));
            return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        float fbm(vec2 p) {
            float v = 0.0;
            float amp = 0.5;
            mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
            for (int i = 0; i < 4; i++) {
                v += amp * valueNoise(p);
                p = rot * p * 2.04 + vec2(11.7, 7.3);
                amp *= 0.5;
            }
            return v;
        }

        void main() {
            vec2 uv = gl_FragCoord.xy / u_res.xy;
            float aspect = u_res.x / max(1.0, u_res.y);
            vec2 p = vec2(uv.x * aspect, uv.y);

            // Subtle scroll-linked plaster wall travel so texture feels physical
            vec2 wallP = p + vec2(0.0, -u_scroll * 0.45);

            // Multi-scale Venetian plaster cloud & fine stucco tooth
            float macroCloud = fbm(wallP * 2.25);
            float midTrowel  = fbm(wallP * 6.4 + vec2(macroCloud * 0.55));
            float fineTooth  = valueNoise(wallP * 38.0);
            float microPore  = hash21(floor(gl_FragCoord.xy * 0.75));

            // Organic plaster height variation (0..1)
            float plaster = macroCloud * 0.52 + midTrowel * 0.30 + fineTooth * 0.12 + microPore * 0.06;

            // Soft vignette framing the dark studio wall
            vec2 vc = uv - vec2(0.50, 0.52);
            float vignette = smoothstep(0.92, 0.16, length(vc * vec2(1.05, 1.15)));

            // Warm dark obsidian charcoal plaster palette
            vec3 darkDeep = vec3(0.055, 0.051, 0.047);   // #0e0d0c
            vec3 darkMid  = vec3(0.094, 0.088, 0.080);   // #181614
            vec3 darkWarm = vec3(0.125, 0.114, 0.100);   // #201d19
            vec3 darkBase = mix(darkDeep, darkMid, vignette * 0.78 + 0.18);
            darkBase = mix(darkBase, darkWarm, smoothstep(0.32, 0.76, plaster) * 0.62);

            // Light mode: warm alabaster archival paper
            vec3 lightDeep = vec3(0.925, 0.906, 0.867);
            vec3 lightHigh = vec3(0.973, 0.961, 0.933);
            vec3 lightBase = mix(lightDeep, lightHigh, 0.55 + (plaster - 0.5) * 0.24);

            vec3 wallCol = mix(darkBase, lightBase, u_light);

            // Subtle cursor-reactive warm lantern sheen gliding over the plaster texture
            vec2 md = uv - u_mouse;
            vec2 mdA = vec2(md.x * aspect, md.y);
            float mDist = length(mdA);
            float lanternBroad = exp(-mDist * mDist * 5.2) * (0.38 + 0.62 * u_pointerActive);
            float lanternCore  = exp(-mDist * mDist * 22.0) * u_pointerActive;

            // Specular catch on raised plaster micro-texture under cursor light
            float plasterCatch = smoothstep(0.38, 0.78, plaster);
            vec3 warmGold = vec3(0.84, 0.63, 0.36);
            vec3 lightWarm = vec3(0.85, 0.47, 0.34);

            vec3 darkLightAdd = warmGold * (lanternBroad * 0.075 + lanternCore * 0.055) * (0.72 + 0.48 * plasterCatch);
            vec3 lightTintAdd = (lightWarm - wallCol) * (lanternBroad * 0.025);

            wallCol += mix(darkLightAdd, lightTintAdd, u_light);

            // Ultra-delicate drifting warm dust motes (dark mode only, very restrained)
            if (u_light < 0.95) {
                float dust = 0.0;
                for (int i = 0; i < 6; i++) {
                    float fi = float(i);
                    vec2 seed = vec2(0.18 + fract(fi * 0.37) * 0.72, 0.15 + fract(fi * 0.61) * 0.75);
                    vec2 drift = vec2(
                        sin(u_time * (0.14 + fi * 0.02) + fi * 2.1) * 0.035,
                        cos(u_time * (0.11 + fi * 0.015) + fi * 1.7) * 0.045
                    );
                    vec2 dpos = seed + drift;
                    vec2 dd = uv - dpos;
                    dd.x *= aspect;
                    float speck = exp(-dot(dd, dd) * 42000.0);
                    // Motes catch light primarily near the cursor or right-side hero lamp zone
                    float nearLamp = exp(-dot(dpos - vec2(0.68, 0.66), dpos - vec2(0.68, 0.66)) * 6.0);
                    float nearCursor = exp(-dot(dpos - u_mouse, dpos - u_mouse) * 10.0) * u_pointerActive;
                    dust += speck * (0.12 + 0.55 * max(nearLamp, nearCursor));
                }
                wallCol += vec3(0.96, 0.80, 0.52) * dust * (1.0 - u_light) * 0.42;
            }

            gl_FragColor = vec4(wallCol, 1.0);
        }
    `;

    function compile(type, src) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
        return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) {
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        return;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1, 1, -1, -1, 1,
        -1, 1, 1, -1, 1, 1
    ]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uPointerActive = gl.getUniformLocation(prog, 'u_pointerActive');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uLight = gl.getUniformLocation(prog, 'u_light');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let rafId = null;
    let lastFrameTime = performance.now();

    function drawFrame(now) {
        const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) * 0.001));
        lastFrameTime = now;
        const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

        const themeK = 1 - Math.exp(-dt * 12.0);
        const mouseK = 1 - Math.exp(-dt * 7.5);

        currentLight += (targetLight - currentLight) * themeK;
        if (Math.abs(targetLight - currentLight) < 0.002) currentLight = targetLight;

        currentMouseX += (targetMouseX - currentMouseX) * mouseK;
        currentMouseY += (targetMouseY - currentMouseY) * mouseK;
        currentScrollNorm += (targetScrollNorm - currentScrollNorm) * mouseK;
        pointerActive *= Math.exp(-dt * 0.32);

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, currentMouseX, currentMouseY);
        gl.uniform1f(uPointerActive, pointerActive);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uLight, currentLight);
        gl.uniform1f(uScroll, currentScrollNorm);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!prefersReducedMotion && !document.hidden) {
            rafId = requestAnimationFrame(drawFrame);
        } else {
            rafId = null;
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !rafId && !prefersReducedMotion) {
            lastFrameTime = performance.now();
            rafId = requestAnimationFrame(drawFrame);
        }
    });

    const origUpdate = window.updateGridTheme;
    window.updateGridTheme = function () {
        origUpdate();
        if (!rafId) {
            currentLight = targetLight;
            drawFrame(performance.now());
        }
    };

    rafId = requestAnimationFrame(drawFrame);
});
