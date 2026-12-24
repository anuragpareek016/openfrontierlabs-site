/* ==========================================================================
   OPENFRONTIER LABS · STEP 1: OPTION 02 HANGING PENDANT & INTERACTIVE LIGHTING
   - Dynamically aligns photoreal matte-black & brass pendant lamp dead-center
     above #hero-profile-container from ceiling (y = 0) on every viewport.
   - Upgrades dark-mode center dial emblem gradient to warm brushed champagne gold.
   - Drives smooth damped cursor-reactive pendant micro-sway, grounded dial
     cast-shadow parallax, top-bezel specular angle, and warm plaster lantern.
   - Injects the bottom hero telemetry strip.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('home');
    const dialStage = document.getElementById('hero-profile-container');
    const heroSvg = document.getElementById('ofl-hero-mark');
    if (!hero || !dialStage) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Upgrade #ofl-metal-emblem-dark stops to warm brushed champagne-gold matching outer bezel
    if (heroSvg) {
        const darkEmblemGrad = heroSvg.querySelector('#ofl-metal-emblem-dark');
        if (darkEmblemGrad) {
            darkEmblemGrad.setAttribute('x1', '14%');
            darkEmblemGrad.setAttribute('y1', '6%');
            darkEmblemGrad.setAttribute('x2', '86%');
            darkEmblemGrad.setAttribute('y2', '94%');
            darkEmblemGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff1cf"></stop>
                <stop offset="28%" stop-color="#dec18b"></stop>
                <stop offset="56%" stop-color="#9e8150"></stop>
                <stop offset="82%" stop-color="#e7cc98"></stop>
                <stop offset="100%" stop-color="#b79862"></stop>
            `;
        }

        const outerBezelGrad = heroSvg.querySelector('#ofl-bezel-outer-grad');
        if (outerBezelGrad) {
            outerBezelGrad.innerHTML = `
                <stop offset="0%" stop-color="#fff0cc"></stop>
                <stop offset="20%" stop-color="#d8bc88"></stop>
                <stop offset="48%" stop-color="#8b7248"></stop>
                <stop offset="76%" stop-color="#e4c994"></stop>
                <stop offset="100%" stop-color="#a88c5d"></stop>
            `;
        }
    }

    // 2. Mount Grounded Cast Shadow & Top-Bezel Specular Rim on #hero-profile-container
    if (!dialStage.querySelector('.ofl-dial-cast-shadow')) {
        const castShadow = document.createElement('div');
        castShadow.className = 'ofl-dial-cast-shadow';
        castShadow.setAttribute('aria-hidden', 'true');
        dialStage.insertBefore(castShadow, dialStage.firstChild);
    }

    if (!dialStage.querySelector('.ofl-dial-top-specular')) {
        const topSpecular = document.createElement('div');
        topSpecular.className = 'ofl-dial-top-specular';
        topSpecular.setAttribute('aria-hidden', 'true');
        dialStage.appendChild(topSpecular);
    }

    // 3. Mount Warm Wall Light Pool, Volumetric Cone, Cursor Lantern & Hanging Pendant Rig
    let wallPool = hero.querySelector('.ofl-pendant-wall-pool');
    if (!wallPool) {
        wallPool = document.createElement('div');
        wallPool.className = 'ofl-pendant-wall-pool';
        wallPool.setAttribute('aria-hidden', 'true');
        hero.insertBefore(wallPool, hero.firstChild);
    }

    let lightCone = hero.querySelector('.ofl-pendant-cone');
    if (!lightCone) {
        lightCone = document.createElement('div');
        lightCone.className = 'ofl-pendant-cone';
        lightCone.setAttribute('aria-hidden', 'true');
        hero.insertBefore(lightCone, wallPool.nextSibling);
    }

    let cursorLantern = hero.querySelector('.ofl-hero-cursor-lantern');
    if (!cursorLantern) {
        cursorLantern = document.createElement('div');
        cursorLantern.className = 'ofl-hero-cursor-lantern';
        cursorLantern.setAttribute('aria-hidden', 'true');
        hero.insertBefore(cursorLantern, lightCone.nextSibling);
    }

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

    // 4. Mount Bottom Hero Telemetry Strip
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

    // 5. Pixel-Exact Pendant & Light Pool Alignment Above Dial Center
    function alignPendantToDial() {
        const heroRect = hero.getBoundingClientRect();
        const dialRect = dialStage.getBoundingClientRect();
        if (!heroRect.width || !dialRect.width) return;

        const dialCenterX = (dialRect.left - heroRect.left) + (dialRect.width * 0.5);
        const dialTopY = dialRect.top - heroRect.top;

        // Match Option 02 proportions: shade width ~24.5% of dial diameter, clearance ~10.5% above bezel
        const lampW = Math.round(Math.max(96, Math.min(138, dialRect.width * 0.245)));
        const clearanceY = Math.round(Math.max(30, Math.min(58, dialRect.width * 0.105)));
        const lampBottomY = Math.round(Math.max(96, dialTopY - clearanceY));
        const poolSize = Math.round(dialRect.width * 1.56);
        const coneW = Math.round(dialRect.width * 1.10);
        const coneH = Math.round(dialRect.height * 0.92);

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

    // 6. Smooth Damped Cursor-Reactive Lighting, Pendant Micro-Sway & Cast Shadow Parallax
    if (prefersReducedMotion) return;

    let targetNx = 0; // -1..1 relative to dial center
    let targetNy = 0;
    let curNx = 0;
    let curNy = 0;
    let targetLanternX = 0;
    let targetLanternY = 0;
    let curLanternX = 0;
    let curLanternY = 0;
    let lanternOpacity = 0;
    let targetLanternOpacity = 0;
    let rafActive = false;

    function tickLighting() {
        const k = 0.085;
        curNx += (targetNx - curNx) * k;
        curNy += (targetNy - curNy) * k;
        curLanternX += (targetLanternX - curLanternX) * 0.14;
        curLanternY += (targetLanternY - curLanternY) * 0.14;
        lanternOpacity += (targetLanternOpacity - lanternOpacity) * 0.08;

        // Subtle pendant micro-sway (±0.75deg) + gentle light shift
        const swayDeg = (-curNx * 0.72).toFixed(3);
        const lightShiftX = (curNx * 14).toFixed(2);
        const lightShiftY = (curNy * 8).toFixed(2);

        // Grounded cast shadow shifts gently opposite to cursor light direction
        const shadowX = (-8 - curNx * 12).toFixed(2);
        const shadowY = (32 - curNy * 8).toFixed(2);
        const specAngle = (curNx * 14).toFixed(2);

        hero.style.setProperty('--ofl-sway-deg', `${swayDeg}deg`);
        hero.style.setProperty('--ofl-light-shift-x', `${lightShiftX}px`);
        hero.style.setProperty('--ofl-light-shift-y', `${lightShiftY}px`);
        hero.style.setProperty('--ofl-cx', `${curLanternX.toFixed(1)}px`);
        hero.style.setProperty('--ofl-cy', `${curLanternY.toFixed(1)}px`);
        hero.style.setProperty('--ofl-lantern-op', lanternOpacity.toFixed(3));

        dialStage.style.setProperty('--ofl-shadow-x', `${shadowX}px`);
        dialStage.style.setProperty('--ofl-shadow-y', `${shadowY}px`);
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

        const dialCx = dialRect.left + dialRect.width * 0.5;
        const dialCy = dialRect.top + dialRect.height * 0.5;
        targetNx = Math.max(-1, Math.min(1, (e.clientX - dialCx) / (heroRect.width * 0.5)));
        targetNy = Math.max(-1, Math.min(1, (e.clientY - dialCy) / (heroRect.height * 0.5)));

        targetLanternX = e.clientX - heroRect.left;
        targetLanternY = e.clientY - heroRect.top;
        targetLanternOpacity = 1;
        kickRaf();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
        targetNx = 0;
        targetNy = 0;
        targetLanternOpacity = 0;
        kickRaf();
    }, { passive: true });
});
