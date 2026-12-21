/* ==========================================================================
   OPENFRONTIER LABS · ASTROLABE ORBITAL MAGNETIC REPULSION ENGINE
   Concentric scientific-astrolabe hero emblem centered on (320, 320) in a
   640x640 viewBox:
   - Center open ring + solid orb orbiting 360° starting at 12 o'clock (-90°)
     with dynamic negative-space magnetic repulsion gap.
   - 5 concentric telemetry rings (inner radial ticks, middle medallion track,
     dashed orbit with stippled dust arcs, cardinal calibration ring, and
     outer framing dashed ring) with calm counter-rotating motion.
   - Decorative top & bottom double-arc brackets + 8 arc connector segments
     bridging the 9 right-arc capability icons.
   - Preserves independent navbar emblem (#ofl-nav-mark) orbital motion.
   ========================================================================== */

function initOrbitalEmblem() {
    const SVG_NS = 'http://www.w3.org/2000/svg';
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

    const innerTicksLayer = document.getElementById('ofl-astro-inner-ticks');
    const ticksSubLayer = document.getElementById('ofl-astro-ticks-layer');
    const medallionsLayer = document.getElementById('ofl-astro-medallions');
    const dashedOrbitLayer = document.getElementById('ofl-astro-dashed-orbit');
    const stippleSubLayer = document.getElementById('ofl-astro-stipple-layer');
    const outerDashLayer = document.getElementById('ofl-astro-outer-dashed');
    const bracketsLayer = document.getElementById('ofl-astro-brackets');
    const connectorsLayer = document.getElementById('ofl-astro-icon-connectors');

    const navSvg = document.getElementById('ofl-nav-mark');
    const navRotor = document.getElementById('ofl-nav-rotor');
    const navOrb = navSvg ? navSvg.querySelector('circle') : null;
    const navPill = document.querySelector('.studio-brand-pill');

    if (!heroSvg && !navSvg) return;

    // Hero Astrolabe Geometry (640x640 viewBox)
    const RING_CX = 320;
    const RING_CY = 320;
    const RING_R = 86;
    const ORB_R = 86;
    const INITIAL_ANGLE_RAD = -Math.PI / 2; // 12 o'clock (-90°) matching reference PNG
    const INITIAL_ORB_X = RING_CX + ORB_R * Math.cos(INITIAL_ANGLE_RAD);
    const INITIAL_ORB_Y = RING_CY + ORB_R * Math.sin(INITIAL_ANGLE_RAD);

    // Navbar Mark Geometry (400x400 viewBox)
    const NAV_CX = 214;
    const NAV_CY = 200;
    const NAV_ORB_R = 146;

    const BASE_GAP_DEG = 26.5;
    const BASE_OMEGA_DEG = 18; // Calm ~20s clockwise orbit per 360° lap
    const ACCENTS = ['#c25937', '#d97757', '#b84a27', '#e08564'];

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let orbitDeg = 0; // 0° offset corresponds to 12 o'clock (-90°)
    let boostOmega = 0;
    let cursorGravityBoost = 0;
    let gapExtraDeg = 0;
    let navOrbitDeg = 0;
    let innerTickAngle = 0;
    let medallionAngle = 0;
    let dashedAngle = 0;
    let outerDashAngle = 0;
    let accentIdx = 0;

    if (rotor) rotor.setAttribute('transform', `rotate(0 ${RING_CX} ${RING_CY})`);
    if (navRotor) navRotor.setAttribute('transform', `rotate(0 ${NAV_CX} ${NAV_CY})`);
    if (chargeRing) chargeRing.style.opacity = '0';

    function degToRad(deg) {
        return (deg * Math.PI) / 180;
    }

    function polar(cx, cy, r, deg) {
        const rad = degToRad(deg);
        return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    }

    function arcPath(cx, cy, r, startDeg, endDeg, sweep = 1) {
        const [sx, sy] = polar(cx, cy, r, startDeg);
        const [ex, ey] = polar(cx, cy, r, endDeg);
        const span = Math.abs(endDeg - startDeg);
        const largeArc = span > 180 ? 1 : 0;
        return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${largeArc} ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
    }

    function el(tag, attrs = {}) {
        const node = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        return node;
    }

    // Build precision astrolabe micro-details once on mount
    function buildAstrolabeDetails() {
        if (!heroSvg) return;

        // 1. Fine radial terracotta ticks along upper arc of Inner Ring (r = 140)
        if (ticksSubLayer && !ticksSubLayer.childNodes.length) {
            for (let deg = -148; deg <= -12; deg += 3.2) {
                const isMajor = Math.abs(Math.round(deg) % 16) < 2;
                const rInner = 144;
                const rOuter = isMajor ? 153.5 : 150.2;
                const [x1, y1] = polar(RING_CX, RING_CY, rInner, deg);
                const [x2, y2] = polar(RING_CX, RING_CY, rOuter, deg);
                ticksSubLayer.appendChild(el('line', {
                    class: 'ofl-astro-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    'stroke-width': isMajor ? '1.35' : '0.95',
                    opacity: isMajor ? '0.92' : '0.68'
                }));
            }
        }

        // 2. Deterministic organic stippled terracotta dust arcs on Dashed Ring (r = 190..208)
        if (stippleSubLayer && !stippleSubLayer.childNodes.length) {
            let seed = 4219;
            const rand = () => {
                seed = (seed * 1664525 + 1013904223) % 4294967296;
                return seed / 4294967296;
            };
            const bands = [
                { start: 192, end: 262, count: 140 }, // Upper-left quadrant
                { start: 12, end: 82, count: 140 }    // Lower-right quadrant
            ];
            bands.forEach(({ start, end, count }) => {
                for (let i = 0; i < count; i++) {
                    const t = i / count;
                    const angle = start + (end - start) * (t + (rand() - 0.5) * 0.04);
                    // Taper radial spread near band ends for refined stipple fade
                    const edgeFade = Math.sin(Math.PI * Math.max(0.05, Math.min(0.95, t)));
                    const r = 196 + (rand() - 0.5) * 11 * edgeFade;
                    const [x, y] = polar(RING_CX, RING_CY, r, angle);
                    stippleSubLayer.appendChild(el('circle', {
                        class: 'ofl-astro-stipple',
                        cx: x.toFixed(2),
                        cy: y.toFixed(2),
                        r: (0.65 + rand() * 0.85).toFixed(2),
                        opacity: (0.28 + rand() * 0.55 * edgeFade).toFixed(2)
                    }));
                }
            });
        }

        // 3. Decorative Top & Bottom Double-Arc Brackets flanking OPEN FRONTIER LABS & icons
        if (bracketsLayer && !bracketsLayer.childNodes.length) {
            // Top bracket (-109° to -90°)
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-ink',
                d: arcPath(RING_CX, RING_CY, 282, -109, -90, 1)
            }));
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-accent',
                d: arcPath(RING_CX, RING_CY, 266, -106, -91.5, 1)
            }));
            const [topDotX, topDotY] = polar(RING_CX, RING_CY, 266, -90);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-badge-bg ofl-astro-accent-stroke',
                cx: topDotX.toFixed(2),
                cy: topDotY.toFixed(2),
                r: '3.2'
            }));

            // Bottom bracket (90° to 113°)
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-ink',
                d: arcPath(RING_CX, RING_CY, 282, 90, 113, 1)
            }));
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-accent',
                d: arcPath(RING_CX, RING_CY, 266, 91, 111, 1)
            }));
            const [botAccentX, botAccentY] = polar(RING_CX, RING_CY, 266, 105.5);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-accent-fill',
                cx: botAccentX.toFixed(2),
                cy: botAccentY.toFixed(2),
                r: '4.5'
            }));
            const [botInkX, botInkY] = polar(RING_CX, RING_CY, 282, 102);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-badge-bg ofl-astro-accent-stroke',
                cx: botInkX.toFixed(2),
                cy: botInkY.toFixed(2),
                r: '2.8'
            }));
        }

        // 4. 8 Short Connector Arc Segments bridging between the 9 right-side icons (-80° to +80°, step 20°)
        if (connectorsLayer && !connectorsLayer.childNodes.length) {
            const iconAngles = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
            const trimDeg = 6.4;
            for (let i = 0; i < iconAngles.length - 1; i++) {
                const a1 = iconAngles[i] + trimDeg;
                const a2 = iconAngles[i + 1] - trimDeg;
                connectorsLayer.appendChild(el('path', {
                    class: 'ofl-astro-icon-connector',
                    d: arcPath(RING_CX, RING_CY, 276, a1, a2, 1)
                }));
            }
        }
    }

    function currentAccent() {
        return ACCENTS[accentIdx % ACCENTS.length];
    }

    function computeOrbXY(degOffset) {
        const rad = INITIAL_ANGLE_RAD + degToRad(degOffset);
        return [
            RING_CX + ORB_R * Math.cos(rad),
            RING_CY + ORB_R * Math.sin(rad),
            rad
        ];
    }

    function computeNavOrbXY(degOffset) {
        const rad = Math.PI + degToRad(degOffset);
        return [
            NAV_CX + NAV_ORB_R * Math.cos(rad),
            NAV_CY + NAV_ORB_R * Math.sin(rad)
        ];
    }

    function buildRepulsionArcPath(rad, gapDeg) {
        const gapRad = degToRad(gapDeg);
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
            const trailNorm = Math.min(0.85, Math.abs(boostOmega) / 240);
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
            rotor.setAttribute('transform', `rotate(0 ${RING_CX} ${RING_CY})`);
        }

        // Counter-rotating concentric astrolabe rings
        if (innerTicksLayer) {
            innerTicksLayer.setAttribute('transform', `rotate(${innerTickAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (medallionsLayer) {
            medallionsLayer.setAttribute('transform', `rotate(${medallionAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (dashedOrbitLayer) {
            dashedOrbitLayer.setAttribute('transform', `rotate(${dashedAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (outerDashLayer) {
            outerDashLayer.setAttribute('transform', `rotate(${outerDashAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
    }

    function renderNavGeometry() {
        if (!navSvg) return;
        const [ox, oy] = computeNavOrbXY(navOrbitDeg);
        if (navRotor) {
            navRotor.setAttribute('transform', `rotate(${navOrbitDeg.toFixed(2)} ${NAV_CX} ${NAV_CY})`);
        }
        if (navOrb) {
            navOrb.setAttribute('cx', ox.toFixed(2));
            navOrb.setAttribute('cy', oy.toFixed(2));
        }
    }

    function spawnRippleFromOrb(accentColor, maxRadius = 230, strokeW = 3, duration = 760) {
        if (!rippleLayer || reducedMotion) return;
        const [ox, oy] = computeOrbXY(orbitDeg);
        const circle = el('circle', {
            cx: ox.toFixed(2),
            cy: oy.toFixed(2),
            r: '26',
            fill: 'none',
            stroke: accentColor,
            'stroke-width': String(strokeW),
            opacity: '0.82'
        });
        rippleLayer.appendChild(circle);

        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const r = 26 + (maxRadius - 26) * eased;
            circle.setAttribute('r', r.toFixed(1));
            circle.setAttribute('opacity', (0.82 * (1 - p)).toFixed(3));
            circle.setAttribute('stroke-width', Math.max(0.6, strokeW * (1 - p * 0.75)).toFixed(2));
            if (p < 1) requestAnimationFrame(step);
            else circle.remove();
        }
        requestAnimationFrame(step);
    }

    function triggerOrbitalSurge(strength = 1) {
        accentIdx = (accentIdx + 1) % ACCENTS.length;
        const accent = currentAccent();
        if (heroContainer) heroContainer.style.setProperty('--ofl-pivot-accent', accent);

        boostOmega = Math.min(300, boostOmega + 155 * strength);
        gapExtraDeg = Math.min(6, gapExtraDeg + 3.4 * strength);
        spawnRippleFromOrb(accent, 215 + strength * 35, 3, 760);

        if (typeof window.OFLPulseArcWordmark === 'function') {
            window.OFLPulseArcWordmark(accent);
        }

        if (!reducedMotion && heroContainer) {
            const icons = document.querySelectorAll('#hero-profile-container .idea-bubble i');
            icons.forEach((icon, idx) => {
                icon.animate(
                    [
                        { transform: 'scale(1)' },
                        { transform: 'scale(1.18)' },
                        { transform: 'scale(1)' }
                    ],
                    { duration: 500, delay: idx * 24, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
            triggerOrbitalSurge(0.75);
        });
    }

    // Subtle telemetry pulse when clicking any of the 9 right-arc icons
    if (heroContainer) {
        heroContainer.querySelectorAll('.idea-bubble').forEach((bubble) => {
            bubble.addEventListener('click', (e) => {
                e.stopPropagation();
                triggerOrbitalSurge(0.45);
            });
        });
    }

    // Cursor proximity gently widens magnetic repulsion gap & eases orbit pace
    if (heroContainer && heroSvg) {
        heroContainer.addEventListener('mousemove', (e) => {
            const rect = heroSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const svgX = ((e.clientX - rect.left) / rect.width) * 640;
            const svgY = ((e.clientY - rect.top) / rect.height) * 640;
            const [ox, oy] = computeOrbXY(orbitDeg);
            const dist = Math.hypot(svgX - ox, svgY - oy);
            if (dist < 145) {
                const closeness = 1 - dist / 145;
                cursorGravityBoost = closeness * 38;
                gapExtraDeg = Math.max(gapExtraDeg, closeness * 3.6);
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
            boostOmega = Math.min(300, boostOmega + 140);
        });
    }

    buildAstrolabeDetails();
    renderHeroGeometry();
    renderNavGeometry();

    if (!reducedMotion) {
        let lastTime = performance.now();
        function animateOrbit(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            const omega = BASE_OMEGA_DEG + boostOmega + cursorGravityBoost;
            const ringBoost = boostOmega * 0.09;

            orbitDeg = (orbitDeg + omega * dt) % 360;
            navOrbitDeg = (navOrbitDeg + (BASE_OMEGA_DEG * 1.15 + boostOmega * 0.55) * dt) % 360;

            // Gentle counter-rotating astrolabe telemetry rings
            innerTickAngle = (innerTickAngle + (3.2 + ringBoost) * dt) % 360;
            medallionAngle = (medallionAngle - (2.3 + ringBoost * 0.8) * dt) % 360;
            dashedAngle = (dashedAngle + (1.5 + ringBoost * 0.5) * dt) % 360;
            outerDashAngle = (outerDashAngle - (0.9 + ringBoost * 0.3) * dt) % 360;

            boostOmega *= Math.exp(-dt * 2.7);
            if (boostOmega < 0.2) boostOmega = 0;

            const targetGapExtra = cursorGravityBoost > 0 ? (cursorGravityBoost / 38) * 3.6 : 0;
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
            mode: 'astrolabe-orbital-magnetic-repulsion',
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
