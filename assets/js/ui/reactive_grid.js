/* ==========================================================================
   OPENFRONTIER LABS · FULL-HD PLASTER WALL & REAL-TIME ATMOSPHERIC LIGHTING
   Pairs the real 2K Full-HD Venetian plaster wall photograph in CSS with a
   transparent WebGL atmospheric layer (cinematic corner vignette, warm
   cursor-reactive lantern bounce, and delicate drifting golden dust motes).
   Preserves clean alabaster Light Mode seamlessly.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Full-HD 2K Matte Venetian Plaster Wall Base Layer
    const backdrop = document.createElement('div');
    backdrop.className = 'fluid-mesh-backdrop ofl-studio-plaster-base';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(backdrop, document.body.firstChild);

    // 2. Ultra-Fine Archival Grain Layer (kept whisper-subtle so 2K plaster stays razor-sharp)
    const grainEl = document.createElement('div');
    grainEl.className = 'fluid-grain-overlay ofl-studio-plaster-grain';
    grainEl.setAttribute('aria-hidden', 'true');
    try {
        const size = 192;
        const gTile = document.createElement('canvas');
        gTile.width = size;
        gTile.height = size;
        const gCtx = gTile.getContext('2d');
        const gImg = gCtx.createImageData(size, size);
        const data = gImg.data;
        for (let i = 0; i < data.length; i += 4) {
            const n = Math.floor(((Math.random() + Math.random()) * 0.5) * 255);
            data[i] = Math.min(255, n + 2);
            data[i + 1] = n;
            data[i + 2] = Math.max(0, n - 3);
            data[i + 3] = 255;
        }
        gCtx.putImageData(gImg, 0, 0);
        grainEl.style.backgroundImage = `url(${gTile.toDataURL('image/png')})`;
    } catch (_) {
        // Fallback if canvas data URL is restricted
    }
    document.body.insertBefore(grainEl, backdrop.nextSibling);

    // 3. Transparent WebGL Atmospheric Vignette, Cursor Warmth & Dust Motes Layer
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

        void main() {
            vec2 uv = gl_FragCoord.xy / u_res.xy;
            float aspect = u_res.x / max(1.0, u_res.y);

            // 1) Cinematic dark studio room vignette (transparent in center so 2K plaster stays crisp)
            vec2 vc = (uv - vec2(0.54, 0.50)) * vec2(1.08, 1.18);
            float vigEdge = smoothstep(0.32, 0.96, length(vc));
            float darkVigAlpha = vigEdge * 0.56 * (1.0 - u_light);

            // 2) Subtle warm cursor lantern sheen across the room
            vec2 md = uv - u_mouse;
            vec2 mdA = vec2(md.x * aspect, md.y);
            float mDist = length(mdA);
            float lanternBroad = exp(-mDist * mDist * 6.5) * u_pointerActive;
            float lanternCore  = exp(-mDist * mDist * 28.0) * u_pointerActive;
            float warmGlowA = (lanternBroad * 0.065 + lanternCore * 0.055) * (1.0 - u_light);

            // 3) Ultra-delicate drifting golden dust motes caught in light
            float dust = 0.0;
            if (u_light < 0.92) {
                for (int i = 0; i < 8; i++) {
                    float fi = float(i);
                    vec2 seed = vec2(0.14 + fract(fi * 0.37 + 0.11) * 0.78, 0.14 + fract(fi * 0.61 + 0.07) * 0.76);
                    vec2 drift = vec2(
                        sin(u_time * (0.12 + fi * 0.018) + fi * 2.3) * 0.032,
                        cos(u_time * (0.09 + fi * 0.014) + fi * 1.6) * 0.040
                    );
                    vec2 dpos = seed + drift;
                    vec2 dd = uv - dpos;
                    dd.x *= aspect;
                    float speck = exp(-dot(dd, dd) * 46000.0);
                    float nearLamp = exp(-dot(dpos - vec2(0.68, 0.64), dpos - vec2(0.68, 0.64)) * 5.2);
                    float nearCursor = exp(-dot(dpos - u_mouse, dpos - u_mouse) * 12.0) * u_pointerActive;
                    dust += speck * (0.08 + 0.62 * max(nearLamp, nearCursor));
                }
            }
            float dustA = clamp(dust * 0.48 * (1.0 - u_light), 0.0, 0.55);

            // Premultiplied alpha compositing: vignette darkens edges, warm lantern & dust add golden light
            vec3 vigCol = vec3(0.025, 0.022, 0.020);
            vec3 goldCol = vec3(0.95, 0.74, 0.42);
            vec3 dustCol = vec3(1.00, 0.87, 0.60);

            vec3 outPremul = vigCol * darkVigAlpha + goldCol * warmGlowA + dustCol * dustA;
            float outAlpha = clamp(darkVigAlpha + warmGlowA + dustA, 0.0, 0.82);

            gl_FragColor = vec4(outPremul, outAlpha);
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
    gl.clearColor(0, 0, 0, 0);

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

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let rafId = null;
    let lastFrameTime = performance.now();

    function drawFrame(now) {
        const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) * 0.001));
        lastFrameTime = now;
        const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

        const themeK = 1 - Math.exp(-dt * 12.0);
        const mouseK = 1 - Math.exp(-dt * 9.0);

        currentLight += (targetLight - currentLight) * themeK;
        if (Math.abs(targetLight - currentLight) < 0.002) currentLight = targetLight;

        currentMouseX += (targetMouseX - currentMouseX) * mouseK;
        currentMouseY += (targetMouseY - currentMouseY) * mouseK;
        pointerActive *= Math.exp(-dt * 0.45);

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, currentMouseX, currentMouseY);
        gl.uniform1f(uPointerActive, pointerActive);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uLight, currentLight);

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
