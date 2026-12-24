/* ==========================================================================
   OPENFRONTIER LABS · STEP 1 (TRUE OPTICAL PHYSICS CONTROLLER)
   - Feeds exact live viewport coordinates of the single hanging pendant bulb
     and the circular chronometer dial into the 3D WebGL plaster shader
     (window.OFLStudioLightState) on load, resize, scroll, and pendant sway.
   - Raycasts the user's cursor arrow shadow strictly from the pendant bulb:
     * ZERO fake cursor flashlight.
     * Arrow shadow appears ONLY where the physical downward cone illuminates
       the wall/dial (fades cleanly to 0 above the opaque metal shade!).
     * Shadow direction, length, blur, and contrast follow true 3D optics.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('home');
    const dialStage = document.getElementById('hero-profile-container');
    const heroSvg = document.getElementById('ofl-hero-mark');
    if (!hero || !dialStage) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = () => window.innerWidth <= 960;

    // 1. Upgrade #ofl-metal-emblem-dark & outer bezel to rich brushed champagne-gold
    if (heroSvg) {
        const darkEmblemGrad = heroSvg.querySelector('#ofl-metal-emblem-dark');
        if (darkEmblemGrad) {
            darkEmblemGrad.setAttribute('x1', '14%');
            darkEmblemGrad.setAttribute('y1', '6%');
            darkEmblemGrad.setAttribute('x2', '86%');
            darkEmblemGrad.setAttribute('y2', '94%');
            darkEmblemGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff4d6"></stop>
                <stop offset="28%" stop-color="#e0c38d"></stop>
                <stop offset="56%" stop-color="#9c7e4c"></stop>
                <stop offset="82%" stop-color="#e8ce9a"></stop>
                <stop offset="100%" stop-color="#b89862"></stop>
            `;
        }

        const outerBezelGrad = heroSvg.querySelector('#ofl-bezel-outer-grad');
        if (outerBezelGrad) {
            outerBezelGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff3d1"></stop>
                <stop offset="20%" stop-color="#dabe89"></stop>
                <stop offset="48%" stop-color="#8b7146"></stop>
                <stop offset="76%" stop-color="#e7cc96"></stop>
                <stop offset="100%" stop-color="#a88c5c"></stop>
            `;
        }
    }

    // 2. Mount Dial Face Overhead Sheen & Top-Bezel Metallic Specular Rim
    if (!dialStage.querySelector('.ofl-dial-face-lit')) {
        const faceLit = document.createElement('div');
        faceLit.className = 'ofl-dial-face-lit';
        faceLit.setAttribute('aria-hidden', 'true');
        dialStage.appendChild(faceLit);
    }

    if (!dialStage.querySelector('.ofl-dial-top-specular')) {
        const topSpecular = document.createElement('div');
        topSpecular.className = 'ofl-dial-top-specular';
        topSpecular.setAttribute('aria-hidden', 'true');
        dialStage.appendChild(topSpecular);
    }

    // 3. Mount Hanging Pendant Fixture Rig (anchored from ceiling y = 0)
    let pendantRig = hero.querySelector('.ofl-hero-pendant-rig');
    if (!pendantRig) {
        pendantRig = document.createElement('div');
        pendantRig.className = 'ofl-hero-pendant-rig';
        pendantRig.setAttribute('aria-hidden', 'true');
        pendantRig.innerHTML = `
            <span class="ofl-pendant-cord"></span>
            <span class="ofl-pendant-bulb-glow"></span>
            <img class="ofl-pendant-img" src="assets/images/hero-pendant-lamp.webp" alt="" width="132" height="132" decoding="async" fetchpriority="high">
        `;
        hero.appendChild(pendantRig);
    }

    // 4. Mount Realistic Dual-Layer Cursor Arrow Shadow (Raycasted strictly from Pendant Bulb)
    const ARROW_SHADOW_SVG = `
        <svg viewBox="0 0 28 34" fill="none" aria-hidden="true">
            <path d="M 3 2.5 L 3 25.5 L 8.8 19.8 L 13.4 29.8 L 16.9 28.2 L 12.2 18.2 L 20.6 18.2 Z" fill="rgba(0, 0, 0, 0.90)"></path>
        </svg>
    `;

    let arrowShadowPenumbra = hero.querySelector('.ofl-cursor-arrow-shadow-penumbra');
    if (!arrowShadowPenumbra) {
        arrowShadowPenumbra = document.createElement('div');
        arrowShadowPenumbra.className = 'ofl-cursor-arrow-shadow-penumbra';
        arrowShadowPenumbra.setAttribute('aria-hidden', 'true');
        arrowShadowPenumbra.innerHTML = ARROW_SHADOW_SVG;
        hero.appendChild(arrowShadowPenumbra);
    }

    let arrowShadowCore = hero.querySelector('.ofl-cursor-arrow-shadow');
    if (!arrowShadowCore) {
        arrowShadowCore = document.createElement('div');
        arrowShadowCore.className = 'ofl-cursor-arrow-shadow';
        arrowShadowCore.setAttribute('aria-hidden', 'true');
        arrowShadowCore.innerHTML = ARROW_SHADOW_SVG;
        hero.appendChild(arrowShadowCore);
    }

    // 5. Mount Bottom Hero Telemetry Strip
    if (!hero.querySelector('.ofl-hero-telemetry-strip')) {
        const strip = document.createElement('div');
        strip.className = 'ofl-hero-telemetry-strip';
        strip.setAttribute('aria-label', 'Studio key benchmarks');
        strip.innerHTML = `
            <span>4+ HRS US ET OVERLAP</span>
            <span class="ofl-hero-telemetry-dot" aria-hidden="true">&middot;</span>
            <span>400X PDF ENGINE</span>
            <span class="ofl-hero-telemetry-dot" aria-hidden="true">&middot;</span>
            <span>&lt;30MS LOCAL AI</span>
            <span class="ofl-hero-telemetry-dot" aria-hidden="true">&middot;</span>
            <span>100% IP HANDOFF</span>
        `;
        hero.appendChild(strip);
    }

    // Geometry cache
    let lampLocalX = 0;      // inside hero
    let lampLocalY = 0;      // inside hero (exact shade mouth)
    let lampCordLen = 220;
    let dialDiameter = 520;
    let curSwayRad = 0;

    function syncWebGLScene() {
        const state = window.OFLStudioLightState;
        if (!state) return;
        if (isSmallScreen()) {
            state.active = false;
            return;
        }
        const heroRect = hero.getBoundingClientRect();
        const dialRect = dialStage.getBoundingClientRect();
        if (!heroRect.width || !dialRect.width) return;

        // Exact bulb position accounting for physical pendulum swing from ceiling anchor
        const swingDx = -Math.sin(curSwayRad) * lampCordLen;
        const swingDy = (Math.cos(curSwayRad) - 1) * lampCordLen;

        state.active = true;
        state.lampX = heroRect.left + lampLocalX + swingDx;
        state.lampY = heroRect.top + lampLocalY + swingDy;
        state.lampTilt = -curSwayRad * 1.35;
        state.dialX = dialRect.left + dialRect.width * 0.5;
        state.dialY = dialRect.top + dialRect.height * 0.5;
        state.dialR = dialRect.width * 0.495;
    }

    function alignPendantToDial() {
        const heroRect = hero.getBoundingClientRect();
        const dialRect = dialStage.getBoundingClientRect();
        if (!heroRect.width || !dialRect.width) return;

        const dialCenterX = (dialRect.left - heroRect.left) + (dialRect.width * 0.5);
        const dialTopY = dialRect.top - heroRect.top;
        dialDiameter = dialRect.width;

        const lampW = Math.round(Math.max(100, Math.min(144, dialRect.width * 0.252)));
        const clearanceY = Math.round(Math.max(30, Math.min(58, dialRect.width * 0.105)));
        const lampBottomY = Math.round(Math.max(96, dialTopY - clearanceY));

        lampLocalX = dialCenterX;
        lampLocalY = lampBottomY;
        lampCordLen = lampBottomY;

        hero.style.setProperty('--ofl-lamp-x', `${dialCenterX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-lamp-bottom-y', `${lampBottomY}px`);
        hero.style.setProperty('--ofl-lamp-w', `${lampW}px`);
        hero.style.setProperty('--ofl-lamp-shade-h', `${Math.round(lampW * 0.56)}px`);

        syncWebGLScene();
    }

    alignPendantToDial();
    requestAnimationFrame(alignPendantToDial);
    setTimeout(alignPendantToDial, 180);
    setTimeout(alignPendantToDial, 520);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(alignPendantToDial);
    }
    window.addEventListener('resize', alignPendantToDial, { passive: true });
    window.addEventListener('scroll', syncWebGLScene, { passive: true });
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(alignPendantToDial);
        ro.observe(hero);
        ro.observe(dialStage);
    }

    if (prefersReducedMotion) return;

    // 6. Physically Coupled Pendant Sway + Raycasted Cursor Arrow Shadow
    let targetSwayDeg = 0;
    let curSwayDeg = 0;
    let lastCursorX = 0;
    let lastCursorY = 0;
    let pointerInside = false;
    let rafActive = false;

    function updateCursorArrowShadow() {
        if (!pointerInside || isSmallScreen() || !lampLocalX) {
            hero.style.setProperty('--ofl-as-op', '0');
            return;
        }

        // Exact bulb position inside hero (including live sway offset)
        const swingDx = -Math.sin(curSwayRad) * lampCordLen;
        const swingDy = (Math.cos(curSwayRad) - 1) * lampCordLen;
        const bx = lampLocalX + swingDx;
        const by = lampLocalY + swingDy;

        const rx = lastCursorX - bx;
        const ry = lastCursorY - by;
        const unit = Math.max(dialDiameter, 320);

        // STRICT SHADE CUTOFF: Above the opaque metal shade mouth (ry < -10), there is ZERO direct light -> ZERO arrow shadow!
        const belowShade = Math.max(0, Math.min(1, (ry + 12) / 48));
        if (belowShade <= 0.01) {
            hero.style.setProperty('--ofl-as-op', '0');
            return;
        }

        // 3D ray angle from downward cone axis to cursor
        const zL = unit * 0.52;
        const dist3D = Math.hypot(rx, ry, zL);
        const cosAngle = (ry + zL * 0.18) / Math.max(dist3D, 1);
        // Smooth physical falloff at the outer edge of the wide ~64 deg light beam
        const inBeam = Math.max(0, Math.min(1, (cosAngle - 0.16) / 0.52));
        const dNorm = dist3D / (unit * 0.68);
        const lightStrength = (1.0 / (0.35 + dNorm * dNorm)) * inBeam * belowShade;

        if (lightStrength < 0.04) {
            hero.style.setProperty('--ofl-as-op', '0');
            return;
        }

        // Project cursor arrow radially away from the 3D bulb onto the wall/dial plane
        const dist2D = Math.max(Math.hypot(rx, ry), 40);
        const dirX = rx / dist2D;
        const dirY = ry / dist2D;

        const angleFactor = Math.min(1.0, dist2D / (unit * 1.05));
        const throwCore = 7.5 + angleFactor * 16.5;
        const throwPenumbra = throwCore * 1.48;

        const coreX = lastCursorX + dirX * throwCore - 2;
        const coreY = lastCursorY + dirY * throwCore + 4;
        const penX = lastCursorX + dirX * throwPenumbra - 3.5;
        const penY = lastCursorY + dirY * throwPenumbra + 6.5;

        const shadowOpacity = Math.max(0.0, Math.min(0.86, lightStrength * 0.72));
        const shadowBlur = (1.6 + angleFactor * 2.8 + (1.0 - Math.min(1, lightStrength)) * 1.6).toFixed(2);
        const shadowScale = (1.02 + angleFactor * 0.14).toFixed(3);
        const shadowSkew = Math.max(-16, Math.min(16, -dirX * 13)).toFixed(2);

        hero.style.setProperty('--ofl-as-x', `${coreX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-as-y', `${coreY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-asp-x', `${penX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-asp-y', `${penY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-as-op', shadowOpacity.toFixed(3));
        hero.style.setProperty('--ofl-as-blur', `${shadowBlur}px`);
        hero.style.setProperty('--ofl-as-scale', shadowScale);
        hero.style.setProperty('--ofl-as-skew', `${shadowSkew}deg`);
    }

    function tickPhysics() {
        curSwayDeg += (targetSwayDeg - curSwayDeg) * 0.085;
        curSwayRad = (curSwayDeg * Math.PI) / 180;

        hero.style.setProperty('--ofl-sway-deg', `${curSwayDeg.toFixed(3)}deg`);
        dialStage.style.setProperty('--ofl-spec-angle', `${(-curSwayDeg * 14).toFixed(2)}deg`);
        dialStage.style.setProperty('--ofl-face-lit-x', `${(-curSwayDeg * 6).toFixed(2)}%`);

        syncWebGLScene();
        if (pointerInside) updateCursorArrowShadow();

        if (Math.abs(targetSwayDeg - curSwayDeg) > 0.004) {
            requestAnimationFrame(tickPhysics);
        } else {
            rafActive = false;
        }
    }

    function kickRaf() {
        if (!rafActive) {
            rafActive = true;
            requestAnimationFrame(tickPhysics);
        }
    }

    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const heroRect = hero.getBoundingClientRect();
        if (!heroRect.width) return;

        lastCursorX = e.clientX - heroRect.left;
        lastCursorY = e.clientY - heroRect.top;
        pointerInside = true;

        // Gentle physical pendant micro-sway synced with horizontal cursor position
        const nx = Math.max(-1, Math.min(1, (lastCursorX - lampLocalX) / (heroRect.width * 0.55)));
        targetSwayDeg = -nx * 1.15;

        updateCursorArrowShadow();
        kickRaf();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
        pointerInside = false;
        targetSwayDeg = 0;
        updateCursorArrowShadow();
        kickRaf();
    }, { passive: true });
});
