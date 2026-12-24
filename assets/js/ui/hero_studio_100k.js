/* ==========================================================================
   OPENFRONTIER LABS · STEP 1 (HD REALISM UPGRADE):
   OPTION 02 HANGING PENDANT + DUAL-LAYER PHYSICAL SHADOWS +
   RAYCASTED CURSOR ARROW SHADOW & REALISTIC INTERACTIVE GLOW
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('home');
    const dialStage = document.getElementById('hero-profile-container');
    const heroSvg = document.getElementById('ofl-hero-mark');
    if (!hero || !dialStage) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Upgrade #ofl-metal-emblem-dark & outer bezel to rich brushed champagne-gold
    if (heroSvg) {
        const darkEmblemGrad = heroSvg.querySelector('#ofl-metal-emblem-dark');
        if (darkEmblemGrad) {
            darkEmblemGrad.setAttribute('x1', '14%');
            darkEmblemGrad.setAttribute('y1', '6%');
            darkEmblemGrad.setAttribute('x2', '86%');
            darkEmblemGrad.setAttribute('y2', '94%');
            darkEmblemGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff3d4"></stop>
                <stop offset="28%" stop-color="#dfc28c"></stop>
                <stop offset="56%" stop-color="#9c7e4c"></stop>
                <stop offset="82%" stop-color="#e8ce9a"></stop>
                <stop offset="100%" stop-color="#b89862"></stop>
            `;
        }

        const outerBezelGrad = heroSvg.querySelector('#ofl-bezel-outer-grad');
        if (outerBezelGrad) {
            outerBezelGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff2cf"></stop>
                <stop offset="20%" stop-color="#dabe89"></stop>
                <stop offset="48%" stop-color="#8b7146"></stop>
                <stop offset="76%" stop-color="#e7cc96"></stop>
                <stop offset="100%" stop-color="#a88c5c"></stop>
            `;
        }
    }

    // 2. Mount Dual-Layer Physical Cast Shadows (Tight Contact Umbra + Soft Projected Penumbra) + Top Specular
    if (!dialStage.querySelector('.ofl-dial-shadow-penumbra')) {
        const penumbra = document.createElement('div');
        penumbra.className = 'ofl-dial-shadow-penumbra';
        penumbra.setAttribute('aria-hidden', 'true');
        dialStage.insertBefore(penumbra, dialStage.firstChild);
    }

    if (!dialStage.querySelector('.ofl-dial-shadow-umbra')) {
        const umbra = document.createElement('div');
        umbra.className = 'ofl-dial-shadow-umbra';
        umbra.setAttribute('aria-hidden', 'true');
        dialStage.insertBefore(umbra, dialStage.firstChild.nextSibling);
    }

    if (!dialStage.querySelector('.ofl-dial-top-specular')) {
        const topSpecular = document.createElement('div');
        topSpecular.className = 'ofl-dial-top-specular';
        topSpecular.setAttribute('aria-hidden', 'true');
        dialStage.appendChild(topSpecular);
    }

    // 3. Mount Photoreal Layered Wall Illumination, Volumetric Cone & Dual-Layer Cursor Glow
    const ensureHeroLayer = (cls, insertAfter) => {
        let el = hero.querySelector(`.${cls}`);
        if (!el) {
            el = document.createElement('div');
            el.className = cls;
            el.setAttribute('aria-hidden', 'true');
            if (insertAfter) hero.insertBefore(el, insertAfter.nextSibling);
            else hero.insertBefore(el, hero.firstChild);
        }
        return el;
    };

    const wallPool = ensureHeroLayer('ofl-pendant-wall-pool', null);
    const wallRelief = ensureHeroLayer('ofl-pendant-wall-relief', wallPool);
    const lightCone = ensureHeroLayer('ofl-pendant-cone', wallRelief);
    const cursorLantern = ensureHeroLayer('ofl-hero-cursor-lantern', lightCone);
    ensureHeroLayer('ofl-hero-cursor-relief', cursorLantern);

    // 4. Mount Hanging Pendant Fixture Rig
    let pendantRig = hero.querySelector('.ofl-hero-pendant-rig');
    if (!pendantRig) {
        pendantRig = document.createElement('div');
        pendantRig.className = 'ofl-hero-pendant-rig';
        pendantRig.setAttribute('aria-hidden', 'true');
        pendantRig.innerHTML = `
            <span class="ofl-pendant-cord"></span>
            <span class="ofl-pendant-bulb-glow"></span>
            <img class="ofl-pendant-img" src="assets/images/hero-pendant-lamp.webp" alt="" width="128" height="128" decoding="async" fetchpriority="high">
        `;
        hero.appendChild(pendantRig);
    }

    // 5. Mount Realistic Dual-Layer Cursor Arrow Shadow (Raycasted from Overhead Pendant Bulb)
    const ARROW_SHADOW_SVG = `
        <svg viewBox="0 0 28 34" fill="none" aria-hidden="true">
            <path d="M 3 2.5 L 3 25.5 L 8.8 19.8 L 13.4 29.8 L 16.9 28.2 L 12.2 18.2 L 20.6 18.2 Z" fill="rgba(0, 0, 0, 0.88)"></path>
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

    // 6. Mount Bottom Hero Telemetry Strip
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

    // Cached live lamp bulb coordinates inside hero (updated on load/resize)
    let lampOriginX = 0;
    let lampOriginY = 0;
    let dialDiameter = 520;

    function alignPendantToDial() {
        const heroRect = hero.getBoundingClientRect();
        const dialRect = dialStage.getBoundingClientRect();
        if (!heroRect.width || !dialRect.width) return;

        const dialCenterX = (dialRect.left - heroRect.left) + (dialRect.width * 0.5);
        const dialTopY = dialRect.top - heroRect.top;
        dialDiameter = dialRect.width;

        const lampW = Math.round(Math.max(98, Math.min(140, dialRect.width * 0.248)));
        const clearanceY = Math.round(Math.max(30, Math.min(58, dialRect.width * 0.105)));
        const lampBottomY = Math.round(Math.max(96, dialTopY - clearanceY));
        const poolSize = Math.round(dialRect.width * 1.72);
        const coneW = Math.round(dialRect.width * 1.18);
        const coneH = Math.round(dialRect.height * 0.98);

        lampOriginX = dialCenterX;
        lampOriginY = lampBottomY;

        hero.style.setProperty('--ofl-lamp-x', `${dialCenterX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-lamp-bottom-y', `${lampBottomY}px`);
        hero.style.setProperty('--ofl-lamp-w', `${lampW}px`);
        hero.style.setProperty('--ofl-lamp-shade-h', `${Math.round(lampW * 0.56)}px`);
        hero.style.setProperty('--ofl-pool-size', `${poolSize}px`);
        hero.style.setProperty('--ofl-cone-w', `${coneW}px`);
        hero.style.setProperty('--ofl-cone-h', `${coneH}px`);
    }

    alignPendantToDial();
    requestAnimationFrame(alignPendantToDial);
    setTimeout(alignPendantToDial, 180);
    setTimeout(alignPendantToDial, 520);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(alignPendantToDial);
    }
    window.addEventListener('resize', alignPendantToDial, { passive: true });
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(alignPendantToDial);
        ro.observe(hero);
        ro.observe(dialStage);
    }

    // 7. Real-Time Raycasted Cursor Arrow Shadow + Dual Dial Shadow Parallax + Smooth Glow
    if (prefersReducedMotion) return;

    let targetNx = 0;
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;

    let rawCursorX = 0;
    let rawCursorY = 0;
    let curLanternX = 0;
    let curLanternY = 0;
    let lanternOpacity = 0;
    let targetLanternOpacity = 0;
    let pointerInside = false;
    let rafActive = false;

    function updateCursorArrowShadow(cx, cy, inside) {
        if (!inside || !lampOriginX) {
            hero.style.setProperty('--ofl-as-op', '0');
            return;
        }

        // Ray vector from overhead pendant bulb to the user's cursor arrow
        const rx = cx - lampOriginX;
        const ry = cy - lampOriginY;
        const dist = Math.hypot(rx, ry);
        const safeDist = Math.max(dist, 64);

        // Unit ray direction away from the light source
        const dirX = rx / safeDist;
        const dirY = ry / safeDist;

        // Shadow throw distance grows realistically with angle/distance from bulb
        const distFactor = Math.min(1.0, dist / (dialDiameter * 1.15));
        const throwCore = 8.5 + distFactor * 14.5;
        const throwPenumbra = throwCore * 1.48;

        // Position shadow projected radially away from bulb (plus natural downward wall drop)
        const coreX = cx + dirX * throwCore - 2;
        const coreY = cy + dirY * throwCore + 5.5;
        const penX = cx + dirX * throwPenumbra - 3.5;
        const penY = cy + dirY * throwPenumbra + 8.0;

        // Shadow is sharper & darker inside the bright lamp cone, softer & fainter in dark room corners
        const lightProximity = Math.exp(-(dist * dist) / (dialDiameter * dialDiameter * 1.45));
        const shadowOpacity = Math.max(0.28, Math.min(0.84, 0.26 + lightProximity * 0.62));
        const shadowBlur = (1.7 + (1.0 - lightProximity) * 2.8 + distFactor * 1.1).toFixed(2);
        const shadowScale = (1.02 + distFactor * 0.14).toFixed(3);
        const shadowSkew = Math.max(-14, Math.min(14, -dirX * 11)).toFixed(2);

        hero.style.setProperty('--ofl-as-x', `${coreX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-as-y', `${coreY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-asp-x', `${penX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-asp-y', `${penY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-as-op', shadowOpacity.toFixed(3));
        hero.style.setProperty('--ofl-as-blur', `${shadowBlur}px`);
        hero.style.setProperty('--ofl-as-scale', shadowScale);
        hero.style.setProperty('--ofl-as-skew', `${shadowSkew}deg`);
    }

    function tickLighting() {
        const k = 0.095;
        curNx += (targetNx - curNx) * k;
        curNy += (targetNy - curNy) * k;
        curLanternX += (rawCursorX - curLanternX) * 0.18;
        curLanternY += (rawCursorY - curLanternY) * 0.18;
        lanternOpacity += (targetLanternOpacity - lanternOpacity) * 0.10;

        const swayDeg = (-curNx * 0.72).toFixed(3);
        const lightShiftX = (curNx * 14).toFixed(2);
        const lightShiftY = (curNy * 8).toFixed(2);

        // Dual-layer dial shadow parallax (umbra stays tight to bezel, penumbra throws wider on wall)
        const umbraX = (-2 - curNx * 6).toFixed(2);
        const umbraY = (14 - curNy * 4).toFixed(2);
        const penumbraX = (-8 - curNx * 16).toFixed(2);
        const penumbraY = (46 - curNy * 10).toFixed(2);
        const specAngle = (curNx * 18).toFixed(2);

        hero.style.setProperty('--ofl-sway-deg', `${swayDeg}deg`);
        hero.style.setProperty('--ofl-light-shift-x', `${lightShiftX}px`);
        hero.style.setProperty('--ofl-light-shift-y', `${lightShiftY}px`);
        hero.style.setProperty('--ofl-cx', `${curLanternX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-cy', `${curLanternY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-lantern-op', lanternOpacity.toFixed(3));

        dialStage.style.setProperty('--ofl-umbra-x', `${umbraX}px`);
        dialStage.style.setProperty('--ofl-umbra-y', `${umbraY}px`);
        dialStage.style.setProperty('--ofl-penumbra-x', `${penumbraX}px`);
        dialStage.style.setProperty('--ofl-penumbra-y', `${penumbraY}px`);
        dialStage.style.setProperty('--ofl-spec-angle', `${specAngle}deg`);

        const settled =
            Math.abs(targetNx - curNx) < 0.002 &&
            Math.abs(targetNy - curNy) < 0.002 &&
            Math.abs(targetLanternOpacity - lanternOpacity) < 0.005;

        if (!settled) {
            requestAnimationFrame(tickLighting);
        } else {
            rafActive = false;
        }
    }

    function kickRaf() {
        if (!rafActive) {
            rafActive = true;
            requestAnimationFrame(tickLighting);
        }
    }

    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const heroRect = hero.getBoundingClientRect();
        const dialRect = dialStage.getBoundingClientRect();
        if (!heroRect.width || !dialRect.width) return;

        rawCursorX = e.clientX - heroRect.left;
        rawCursorY = e.clientY - heroRect.top;
        pointerInside = true;

        // Instant zero-lag physical arrow shadow locked to cursor + lamp ray
        updateCursorArrowShadow(rawCursorX, rawCursorY, true);

        const dialCx = dialRect.left + dialRect.width * 0.5;
        const dialCy = dialRect.top + dialRect.height * 0.5;
        targetNx = Math.max(-1, Math.min(1, (e.clientX - dialCx) / (heroRect.width * 0.5)));
        targetNy = Math.max(-1, Math.min(1, (e.clientY - dialCy) / (heroRect.height * 0.5)));
        targetLanternOpacity = 1;
        kickRaf();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
        pointerInside = false;
        targetNx = 0;
        targetNy = 0;
        targetLanternOpacity = 0;
        updateCursorArrowShadow(0, 0, false);
        kickRaf();
    }, { passive: true });
});
