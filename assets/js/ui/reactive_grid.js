/* ==========================================================================
   OPENFRONTIER LABS · PHYSICALLY-BASED 3D PLASTER LIGHTING & RAYCAST ENGINE
   - Loads the real 2K Full-HD Venetian plaster photograph into WebGL.
   - Extracts real-time micro-surface normal maps from the 2K plaster pixels.
   - Simulates ONE SINGLE physical light source: the hanging pendant bulb.
     * Strict opaque shade cutoff (ZERO light bleeding above the metal shade).
     * Wide realistic conical beam (~64 deg half-angle) with inverse-square
       + Lambertian normal-mapped diffuse & micro-specular plaster response.
     * True 3D ray-disc area-light shadow (tight contact umbra + soft penumbra)
       cast by the circular chronometer dial onto the 2K plaster wall.
     * Dust motes illuminate ONLY inside the physical downward light cone.
   - ZERO fake cursor flashlights or stray light anywhere else in the room.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Shared real-time physical scene state updated by hero_studio_100k.js
    const lightState = window.OFLStudioLightState || {
        active: false,
        lampX: 0,      // viewport px from left
        lampY: 0,      // viewport px from top (exact shade mouth)
        lampTilt: 0,   // radians (matches pendant micro-sway)
        dialX: 0,      // viewport px from left
        dialY: 0,      // viewport px from top
        dialR: 260,    // viewport px radius
        scrollY: 0
    };
    window.OFLStudioLightState = lightState;

    // 1. Base Backdrop (graceful fallback + Light Mode alabaster)
    const backdrop = document.createElement('div');
    backdrop.className = 'fluid-mesh-backdrop ofl-studio-plaster-base';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(backdrop, document.body.firstChild);

    // 2. Subtle Grain Layer (Light Mode paper feel; disabled in Dark Mode so 2K WebGL stays razor-sharp)
    const grainEl = document.createElement('div');
    grainEl.className = 'fluid-grain-overlay ofl-studio-plaster-grain';
    grainEl.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(grainEl, backdrop.nextSibling);

    // 3. Full-Viewport Physically-Based WebGL Canvas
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
    const startTime = performance.now();

    window.updateGridTheme = function () {
        targetLight = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
    };

    const bodyObserver = new MutationObserver(() => {
        targetLight = document.body.classList.contains('light-mode') ? 1.0 : 0.0;
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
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
        uniform float u_dpr;
        uniform float u_time;
        uniform float u_light;
        uniform float u_hasTex;
        uniform sampler2D u_wallTex;
        uniform vec2 u_texSize;
        uniform float u_scrollY;

        // Single Physical Light Source: Hanging Pendant Lamp + Chronometer Dial Disc
        uniform float u_lampActive;
        uniform vec2 u_lampPos;    // gl_FragCoord space (px, y-up)
        uniform float u_lampTilt;  // radians
        uniform vec2 u_dialPos;    // gl_FragCoord space (px, y-up)
        uniform float u_dialR;     // px radius

        vec2 coverUV(vec2 fragPx, vec2 res, vec2 texDim) {
            // Subtle physical scroll parallax on the 2K wall texture (tiled vertically smoothly)
            float resAspect = res.x / max(1.0, res.y);
            float texAspect = texDim.x / max(1.0, texDim.y);
            vec2 uv = fragPx / res;
            // Flip Y so image top is viewport top
            uv.y = 1.0 - uv.y;
            if (resAspect > texAspect) {
                float scale = resAspect / texAspect;
                uv.y = (uv.y - 0.5) / scale + 0.5;
            } else {
                float scale = texAspect / resAspect;
                uv.x = (uv.x - 0.5) / scale + 0.5;
            }
            // Gently scroll wall vertically with page scroll (mirrored repeat)
            float scrollOffset = (u_scrollY * u_dpr) / max(1.0, res.y * 1.65);
            uv.y = uv.y + scrollOffset;
            // Mirror-wrap cleanly so there is never a hard seam while scrolling
            vec2 m = mod(uv, 2.0);
            uv = mix(m, 2.0 - m, step(1.0, m));
            return clamp(uv, 0.001, 0.999);
        }

        float luma(vec3 c) {
            return dot(c, vec3(0.299, 0.587, 0.114));
        }

        void main() {
            // In Light Mode, output transparent so alabaster paper CSS shows cleanly
            if (u_light > 0.995) {
                gl_FragColor = vec4(0.0);
                return;
            }

            vec2 frag = gl_FragCoord.xy;
            vec2 uv = coverUV(frag, u_res, u_texSize);

            // 1) Sample 2K Full-HD Venetian Plaster Albedo + Extract Real Micro-Surface Normal
            vec3 albedo = vec3(0.098, 0.088, 0.076);
            vec3 normal = vec3(0.0, 0.0, 1.0);

            if (u_hasTex > 0.5) {
                vec2 stepUV = 1.35 / max(u_texSize, vec2(1.0));
                vec3 cC = texture2D(u_wallTex, uv).rgb;
                float hL = luma(texture2D(u_wallTex, uv - vec2(stepUV.x, 0.0)).rgb);
                float hR = luma(texture2D(u_wallTex, uv + vec2(stepUV.x, 0.0)).rgb);
                float hD = luma(texture2D(u_wallTex, uv + vec2(0.0, stepUV.y)).rgb);
                float hU = luma(texture2D(u_wallTex, uv - vec2(0.0, stepUV.y)).rgb);

                albedo = cC;
                // True plaster relief normal (bumps catch top light and shadow underneath)
                float bumpStrength = 14.0;
                normal = normalize(vec3((hL - hR) * bumpStrength, (hD - hU) * bumpStrength, 1.0));
            }

            // Very low dark room ambient (the unlit plaster room is authentically dark)
            vec2 vnorm = (frag / u_res) - vec2(0.54, 0.52);
            float roomAmb = 0.56 * smoothstep(1.15, 0.12, length(vnorm * vec2(1.0, 1.1)));
            vec3 color = albedo * (0.42 + roomAmb * 0.24);

            // 2) SINGLE PHYSICAL LIGHT SOURCE: Hanging Pendant Bulb in 3D Space
            if (u_lampActive > 0.5) {
                // Scale physical 3D distances relative to dial diameter so physics stays identical on all screens
                float unit = max(u_dialR * 2.0, 320.0);

                // 3D Bulb Position: slightly in front of the plaster wall (zL)
                float zL = unit * 0.52;
                vec3 bulbPos = vec3(u_lampPos.x, u_lampPos.y, zL);
                vec3 wallPos = vec3(frag.x, frag.y, 0.0);

                // Vector from bulb to wall pixel
                vec3 toWall = wallPos - bulbPos;
                float dist = length(toWall);
                vec3 rayDir = toWall / max(dist, 1.0); // points from bulb to wall
                vec3 toBulb = -rayDir;                 // points from wall to bulb

                // Downward shade axis (tilted slightly with physical pendant sway)
                vec3 coneAxis = normalize(vec3(sin(u_lampTilt), -cos(u_lampTilt), -0.18));

                // STRICT OPAQUE METAL SHADE CUTOFF:
                // Above the shade rim plane (frag.y > lampPos.y + small rim lip), metal blocks 100% of direct rays
                float planeDelta = (u_lampPos.y - frag.y) / unit; // positive below lamp, negative above
                float shadeCutoff = smoothstep(-0.025, 0.055, planeDelta);

                // WIDE CONICAL BEAM APERTURE (~64 deg half-angle, soft edge to ~78 deg)
                float cosAngle = dot(rayDir, coneAxis);
                float wideBeam = smoothstep(0.16, 0.72, cosAngle);   // wide studio spread across right & center
                float coreBeam = smoothstep(0.45, 0.94, cosAngle);   // richer center core under shade

                // True Physical Inverse-Square Attenuation
                float dNorm = dist / (unit * 0.68);
                float invSq = 1.0 / (0.28 + dNorm * dNorm * 1.15);

                // True Lambertian Diffuse on 2K Normal-Mapped Plaster + Micro-Specular Sheen
                float ndotl = max(0.0, dot(normal, toBulb));
                vec3 viewDir = vec3(0.0, 0.0, 1.0);
                vec3 halfVec = normalize(toBulb + viewDir);
                float spec = pow(max(0.0, dot(normal, halfVec)), 18.0) * 0.22;

                // 3) TRUE 3D RAY-DISC AREA-LIGHT SHADOW CAST BY THE CHRONOMETER DIAL
                // The dial sits proud of the wall at height zD above the plaster
                float zD = unit * 0.085;
                float tHit = zD / max(zL, 1.0); // fraction along ray from wall (z=0) to bulb (z=zL)
                vec2 hitOnDialPlane = mix(frag, u_lampPos, tHit);
                float distFromDialCenter = length(hitOnDialPlane - u_dialPos);

                // Area-light penumbra width grows physically with distance from the bulb
                // (Tight crisp umbra right at dial edge, soft realistic penumbra further down the wall)
                float distBelowDial = max(0.0, (u_dialPos.y - frag.y) / unit);
                float penumbraPx = max(6.0, u_dialR * (0.045 + distBelowDial * 0.22));
                // Dial casts shadow only where the dial disc intersects the ray to the bulb
                float dialShadowMask = smoothstep(u_dialR - penumbraPx * 0.65, u_dialR + penumbraPx * 1.25, distFromDialCenter);

                // Extra tight contact occlusion right around the lower rim of the circular case
                float rawDistToDial = length(frag - u_dialPos);
                float contactAO = smoothstep(u_dialR * 0.96, u_dialR * 1.12, rawDistToDial);
                float shadowFactor = mix(0.08, 1.0, dialShadowMask) * mix(0.32, 1.0, contactAO);

                // Combine direct physical irradiance on the 2K plaster wall
                float beamProfile = (wideBeam * 0.85 + coreBeam * 0.65) * shadeCutoff;
                float directLight = invSq * beamProfile * shadowFactor;

                // Physical Warm Blackbody Incandescent Color Temperature (3000K hot core -> 2400K rich amber falloff)
                vec3 hotBulbCol  = vec3(1.00, 0.91, 0.72);
                vec3 warmGoldCol = vec3(0.95, 0.72, 0.36);
                vec3 deepAmbCol  = vec3(0.68, 0.42, 0.16);
                vec3 lightCol = mix(deepAmbCol, warmGoldCol, clamp(directLight * 1.1, 0.0, 1.0));
                lightCol = mix(lightCol, hotBulbCol, smoothstep(0.65, 2.2, directLight));

                // Apply physical lighting to the 2K plaster albedo (bright, rich, original, never muddy!)
                vec3 litPlaster = albedo * lightCol * (directLight * ndotl * 4.4)
                                + lightCol * (directLight * spec * 0.65);

                // Subtle volumetric air scatter strictly inside the downward shade cone (zero above shade)
                float volCone = smoothstep(0.52, 0.95, cosAngle) * shadeCutoff * exp(-dNorm * 1.45) * mix(0.28, 1.0, dialShadowMask);
                vec3 volScatter = mix(warmGoldCol, hotBulbCol, 0.45) * volCone * 0.16;

                // Ultra-delicate dust motes illuminated ONLY inside the real physical light beam
                float dust = 0.0;
                for (int i = 0; i < 10; i++) {
                    float fi = float(i);
                    vec2 seed = vec2(
                        u_lampPos.x + (fract(fi * 0.37 + 0.19) - 0.5) * unit * 1.55,
                        u_lampPos.y - (0.06 + fract(fi * 0.61 + 0.13) * 1.18) * unit
                    );
                    vec2 drift = vec2(
                        sin(u_time * (0.14 + fi * 0.017) + fi * 2.1) * (unit * 0.045),
                        cos(u_time * (0.11 + fi * 0.013) + fi * 1.5) * (unit * 0.055)
                    );
                    vec2 dpos = seed + drift;
                    vec2 dd = (frag - dpos) / max(1.0, u_dpr);
                    float speck = exp(-dot(dd, dd) * 0.55);
                    dust += speck;
                }
                vec3 dustLit = hotBulbCol * dust * directLight * 0.34;

                color += litPlaster + volScatter + dustLit;
            }

            // Gentle filmic tone-mapping so bright incandescent highlights stay silky and never clip harsh
            color = color / (color + vec3(0.85)) * 1.32;
            color = clamp(color, 0.0, 1.0);

            float outAlpha = 1.0 - u_light;
            gl_FragColor = vec4(color * outAlpha, outAlpha);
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

    // Load 2K Full-HD Venetian Plaster Texture into WebGL
    const wallTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, wallTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 warm obsidian placeholder until 2K image loads
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([24, 22, 19, 255]));

    let hasTex = 0.0;
    let texW = 2400.0;
    let texH = 1350.0;

    const wallImg = new Image();
    wallImg.decoding = 'async';
    wallImg.onload = () => {
        try {
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, wallTex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wallImg);
            texW = wallImg.naturalWidth || 2400.0;
            texH = wallImg.naturalHeight || 1350.0;
            hasTex = 1.0;
        } catch (_) {
            // Graceful fallback if opened via restricted file:// origin
            hasTex = 0.0;
        }
    };
    const isSubdir = window.location.pathname.includes('/notes/');
    wallImg.src = (isSubdir ? '../' : '') + 'assets/images/studio-plaster-wall-hd.webp';

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uDpr = gl.getUniformLocation(prog, 'u_dpr');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uLight = gl.getUniformLocation(prog, 'u_light');
    const uHasTex = gl.getUniformLocation(prog, 'u_hasTex');
    const uWallTex = gl.getUniformLocation(prog, 'u_wallTex');
    const uTexSize = gl.getUniformLocation(prog, 'u_texSize');
    const uScrollY = gl.getUniformLocation(prog, 'u_scrollY');
    const uLampActive = gl.getUniformLocation(prog, 'u_lampActive');
    const uLampPos = gl.getUniformLocation(prog, 'u_lampPos');
    const uLampTilt = gl.getUniformLocation(prog, 'u_lampTilt');
    const uDialPos = gl.getUniformLocation(prog, 'u_dialPos');
    const uDialR = gl.getUniformLocation(prog, 'u_dialR');

    gl.uniform1i(uWallTex, 0);

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let rafId = null;
    let lastFrameTime = performance.now();

    function drawFrame(now) {
        const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) * 0.001));
        lastFrameTime = now;
        const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

        const themeK = 1 - Math.exp(-dt * 12.0);
        currentLight += (targetLight - currentLight) * themeK;
        if (Math.abs(targetLight - currentLight) < 0.002) currentLight = targetLight;

        // Convert live viewport coordinates (y-down) to WebGL gl_FragCoord (y-up, scaled by DPR)
        const lampActive = lightState.active ? 1.0 : 0.0;
        const lx = lightState.lampX * dpr;
        const ly = (height - lightState.lampY) * dpr;
        const dx = lightState.dialX * dpr;
        const dy = (height - lightState.dialY) * dpr;
        const dr = lightState.dialR * dpr;

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uLight, currentLight);
        gl.uniform1f(uHasTex, hasTex);
        gl.uniform2f(uTexSize, texW, texH);
        gl.uniform1f(uScrollY, window.scrollY || 0);
        gl.uniform1f(uLampActive, lampActive);
        gl.uniform2f(uLampPos, lx, ly);
        gl.uniform1f(uLampTilt, lightState.lampTilt || 0);
        gl.uniform2f(uDialPos, dx, dy);
        gl.uniform1f(uDialR, dr);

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
