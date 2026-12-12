/* ==========================================================================
   OPENFRONTIER LABS — ORBITAL MAGNETIC REPULSION ENGINE
   Keeps the outer circular ring fixed on center (214, 200) while the solid
   circular orb continuously orbits 360° along the track, dynamically parting
   a negative-space magnetic repulsion gap around its live position.
   ========================================================================== */

function initOrbitalEmblem() {
    const heroContainer = document.getElementById('hero-profile-container');
    const heroSvg = document.getElementById('ofl-hero-mark');
    const rotor = document.getElementById('ofl-ring-rotor');
    const mainArc = document.getElementById('ofl-arc-main');
    const trailArc = document.getElementById('ofl-arc-trail');
    const hitArc = document.getElementById('ofl-arc-hit');
    const pivotBtn = document.getElementById('ofl-pivot-btn');
    const pivotPin = document.getElementById('ofl-pivot-pin');
    const pivotHit = document.getElementById('ofl-pivot-hit');
    const chargeRing = document.getElementById('ofl-pivot-charge-ring');
    const rippleLayer = document.getElementById('ofl-ripple-layer');

    const navSvg = document.getElementById('ofl-nav-mark');
    const navRotor = document.getElementById('ofl-nav-rotor');
    const navOrb = navSvg ? navSvg.querySelector('circle') : null;
    const navPill = document.querySelector('.studio-brand-pill');

    if (!heroSvg && !navSvg) return;

    const RING_CX = 214;
    const RING_CY = 200;
    const RING_R = 150;
    const ORB_R = 146; // Passes cleanly through (68, 200) at 180° (Math.PI)
    const INITIAL_ORB_X = 68;
    const INITIAL_ORB_Y = 200;

    const BASE_GAP_DEG = 22.5;
    const BASE_OMEGA_DEG = 26; // Calm ~13.8s clockwise orbit per full 360° lap
    const ACCENTS = ['#d97757', '#7ae5ff', '#9d7bff', '#c25937'];

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let orbitDeg = 0; // 0° offset corresponds to initial 180° (9 o'clock: 68, 200)
    let boostOmega = 0;
    let cursorGravityBoost = 0;
    let gapExtraDeg = 0;
    let navOrbitDeg = 0;
    let accentIdx = 0;

    if (rotor) rotor.setAttribute('transform', `rotate(0 ${RING_CX} ${RING_CY})`);
    if (navRotor) navRotor.setAttribute('transform', `rotate(0 ${RING_CX} ${RING_CY})`);
    if (chargeRing) chargeRing.style.opacity = '0';

    function currentAccent() {
        return ACCENTS[accentIdx % ACCENTS.length];
    }

    function computeOrbXY(degOffset) {
        const rad = Math.PI + (degOffset * Math.PI) / 180;
        return [
            RING_CX + ORB_R * Math.cos(rad),
            RING_CY + ORB_R * Math.sin(rad),
            rad
        ];
    }

    function buildRepulsionArcPath(rad, gapDeg) {
        const gapRad = (gapDeg * Math.PI) / 180;
        const aStart = rad - gapRad;
        const aEnd = rad + gapRad;
        const sx = RING_CX + RING_R * Math.cos(aStart);
        const sy = RING_CY + RING_R * Math.sin(aStart);
        const ex = RING_CX + RING_R * Math.cos(aEnd);
        const ey = RING_CY + RING_R * Math.sin(aEnd);
        return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${RING_R} ${RING_R} 0 1 0 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
    }

    function renderHeroGeometry() {
        if (!heroSvg) return;
        const [ox, oy, rad] = computeOrbXY(orbitDeg);
        const gapDeg = BASE_GAP_DEG + gapExtraDeg;
        const pathD = buildRepulsionArcPath(rad, gapDeg);

        if (mainArc) mainArc.setAttribute('d', pathD);
        if (hitArc) hitArc.setAttribute('d', pathD);
        if (trailArc) {
            trailArc.setAttribute('d', pathD);
            const trailNorm = Math.min(0.85, Math.abs(boostOmega) / 260);
            trailArc.style.opacity = trailNorm.toFixed(3);
        }

        const dx = ox - INITIAL_ORB_X;
        const dy = oy - INITIAL_ORB_Y;
        if (pivotPin) {
            pivotPin.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
        }
        if (pivotHit) {
            pivotHit.setAttribute('cx', ox.toFixed(2));
            pivotHit.setAttribute('cy', oy.toFixed(2));
        }
        if (rotor) {
            // Keep rotor anchored cleanly on static ring center (zero swing rotation)
            rotor.setAttribute('transform', `rotate(0 ${RING_CX} ${RING_CY})`);
        }
    }

    function renderNavGeometry() {
        if (!navSvg) return;
        const [ox, oy] = computeOrbXY(navOrbitDeg);
        if (navRotor) {
            navRotor.setAttribute('transform', `rotate(${navOrbitDeg.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (navOrb) {
            navOrb.setAttribute('cx', ox.toFixed(2));
            navOrb.setAttribute('cy', oy.toFixed(2));
        }
    }

    function spawnRippleFromOrb(accentColor, maxRadius = 210, strokeW = 4, duration = 740) {
        if (!rippleLayer || reducedMotion) return;
        const [ox, oy] = computeOrbXY(orbitDeg);
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', ox.toFixed(2));
        circle.setAttribute('cy', oy.toFixed(2));
        circle.setAttribute('r', '43');
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', accentColor);
        circle.setAttribute('stroke-width', String(strokeW));
        circle.setAttribute('opacity', '0.82');
        rippleLayer.appendChild(circle);

        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const r = 43 + (maxRadius - 43) * eased;
            circle.setAttribute('r', r.toFixed(1));
            circle.setAttribute('opacity', (0.82 * (1 - p)).toFixed(3));
            circle.setAttribute('stroke-width', Math.max(0.7, strokeW * (1 - p * 0.72)).toFixed(2));
            if (p < 1) requestAnimationFrame(step);
            else circle.remove();
        }
        requestAnimationFrame(step);
    }

    function triggerOrbitalSurge(strength = 1) {
        accentIdx = (accentIdx + 1) % ACCENTS.length;
        const accent = currentAccent();
        if (heroContainer) heroContainer.style.setProperty('--ofl-pivot-accent', accent);

        boostOmega = Math.min(340, boostOmega + 175 * strength);
        gapExtraDeg = Math.min(5.5, gapExtraDeg + 3.2 * strength);
        spawnRippleFromOrb(accent, 210 + strength * 40, 4, 720);

        if (typeof window.OFLPulseArcWordmark === 'function') {
            window.OFLPulseArcWordmark(accent);
        }

        if (!reducedMotion && heroContainer) {
            const icons = document.querySelectorAll('#hero-profile-container .idea-bubble i');
            icons.forEach((icon, idx) => {
                icon.animate(
                    [
                        { transform: 'scale(1)' },
                        { transform: 'scale(1.14)' },
                        { transform: 'scale(1)' }
                    ],
                    { duration: 520, delay: idx * 24, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });
        }

        try {
            if (window.CyberSound && typeof window.CyberSound.playSymbolSound === 'function') {
                window.CyberSound.playSymbolSound(accentIdx % 9);
            }
        } catch (_) {}
    }

    if (pivotBtn) {
        pivotBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerOrbitalSurge(1);
        });
        pivotBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerOrbitalSurge(1);
            }
        });
    }

    if (hitArc) {
        hitArc.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerOrbitalSurge(0.7);
        });
    }

    // Smooth cursor proximity energy gently widens the magnetic repulsion gap & eases orbit pace
    if (heroContainer && heroSvg) {
        heroContainer.addEventListener('mousemove', (e) => {
            const rect = heroSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const svgX = ((e.clientX - rect.left) / rect.width) * 400;
            const svgY = ((e.clientY - rect.top) / rect.height) * 400;
            const [ox, oy] = computeOrbXY(orbitDeg);
            const dist = Math.hypot(svgX - ox, svgY - oy);
            if (dist < 175) {
                const closeness = 1 - dist / 175;
                cursorGravityBoost = closeness * 42;
                gapExtraDeg = Math.max(gapExtraDeg, closeness * 3.4);
            } else {
                cursorGravityBoost = 0;
            }
        }, { passive: true });

        heroContainer.addEventListener('mouseleave', () => {
            cursorGravityBoost = 0;
        });
    }

    if (navPill) {
        navPill.addEventListener('click', () => {
            boostOmega = Math.min(320, boostOmega + 150);
        });
    }

    renderHeroGeometry();
    renderNavGeometry();

    if (!reducedMotion) {
        let lastTime = performance.now();
        function animateOrbit(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            const omega = BASE_OMEGA_DEG + boostOmega + cursorGravityBoost;
            orbitDeg = (orbitDeg + omega * dt) % 360;
            navOrbitDeg = (navOrbitDeg + (BASE_OMEGA_DEG * 0.85 + boostOmega * 0.55) * dt) % 360;

            boostOmega *= Math.exp(-dt * 2.8);
            if (boostOmega < 0.2) boostOmega = 0;

            const targetGapExtra = cursorGravityBoost > 0 ? (cursorGravityBoost / 42) * 3.4 : 0;
            gapExtraDeg += (targetGapExtra - gapExtraDeg) * Math.min(1, dt * 6);

            renderHeroGeometry();
            renderNavGeometry();
            requestAnimationFrame(animateOrbit);
        }
        requestAnimationFrame(animateOrbit);
    }

    window.__oflPivotDebug = () => {
        const [ox, oy] = computeOrbXY(orbitDeg);
        return {
            mode: 'orbital-magnetic-repulsion',
            orbitDeg: Number(orbitDeg.toFixed(2)),
            navOrbitDeg: Number(navOrbitDeg.toFixed(2)),
            orb: [Number(ox.toFixed(2)), Number(oy.toFixed(2))],
            ringCenter: [RING_CX, RING_CY],
            ringRadius: RING_R,
            gapDeg: Number((BASE_GAP_DEG + gapExtraDeg).toFixed(2))
        };
    };
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOrbitalEmblem);
} else {
    initOrbitalEmblem();
}
