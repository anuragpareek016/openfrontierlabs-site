/* ==========================================================================
   OPENFRONTIER LABS · PLANETARY ASTROLABE ORBITAL ENGINE (720x720)
   Full celestial orrery hero emblem centered on (360, 360) with zero-overlap
   concentric spacing across all 6 tracks:
   - Center open ring (r=84) + solid orb (r=24) orbiting 360° clockwise with
     dynamic negative-space magnetic repulsion gap.
   - Ring 1 (r=140): Inner radial terracotta tick ring (slow CW).
   - Ring 2 (r=182): Middle medallion track with 4 scientific badges (slow CCW).
   - Ring 3 (r=216): Dashed orbit + stippled terracotta dust arcs (slow CW).
   - Ring 4 (r=250): Calibration ring + 4 cardinal markers (slow CCW).
   - Ring 5 (r=274): Outermost framing dashed ring (slow CW).
   - Ring 6 (r=322): Outer planetary ring — "OPEN FRONTIER LABS" curved text,
     top/bottom double-arc brackets, 8 icon connectors, and 9 upright-orbiting
     monochrome capability icons moving together like a planetary system.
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
    const calibrationLayer = document.getElementById('ofl-astro-calibration');
    const outerDashLayer = document.getElementById('ofl-astro-outer-dashed');
    const bracketsLayer = document.getElementById('ofl-astro-brackets');
    const connectorsLayer = document.getElementById('ofl-astro-icon-connectors');

    const navSvg = document.getElementById('ofl-nav-mark');
    const navRotor = document.getElementById('ofl-nav-rotor');
    const navOrb = navSvg ? navSvg.querySelector('circle') : null;
    const navPill = document.querySelector('.studio-brand-pill');

    if (!heroSvg && !navSvg) return;

    // Hero Astrolabe Geometry (720x720 viewBox, collision-free concentric tracks)
    const VIEWBOX_SIZE = 720;
    const RING_CX = 360;
    const RING_CY = 360;
    const RING_R = 84;
    const ORB_R = 84;
    const OUTER_PLANET_R = 322;
    const OUTER_PLANET_PCT = (OUTER_PLANET_R / VIEWBOX_SIZE) * 100; // 44.7222%
    const ICON_BASE_ANGLES = [-76, -57, -38, -19, 0, 19, 38, 57, 76];

    const INITIAL_ANGLE_RAD = -Math.PI / 2; // 12 o'clock (-90°)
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

    const iconBubbles = heroContainer
        ? Array.from(heroContainer.querySelectorAll('.idea-bubble'))
        : [];

    let orbitDeg = 0; // 0° offset corresponds to 12 o'clock (-90°)
    let boostOmega = 0;
    let cursorGravityBoost = 0;
    let gapExtraDeg = 0;
    let navOrbitDeg = 0;

    // Planetary ring angles (all 6 concentric tracks in motion)
    let innerTickAngle = 0;
    let medallionAngle = 0;
    let dashedAngle = 0;
    let calibrationAngle = 0;
    let outerDashAngle = 0;
    let outerPlanetAngle = 0;
    let outerPlanetSpeedScale = 1;
    let isHoveringIcon = false;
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

    // Build precision astrolabe micro-details once on mount with strict clearance
    function buildAstrolabeDetails() {
        if (!heroSvg) return;

        // 1. Fine radial terracotta ticks on Ring 1 (r=140, ticks strictly in 143..151.5 -> 15.5px clear of Ring 2 badges)
        if (ticksSubLayer && !ticksSubLayer.childNodes.length) {
            for (let deg = -148; deg <= -12; deg += 3.2) {
                const isMajor = Math.abs(Math.round(deg) % 16) < 2;
                const rInner = 143;
                const rOuter = isMajor ? 151.5 : 148.5;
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

        // 2. Deterministic stippled terracotta dust arcs on Ring 3 (r=216, dust strictly in 219..227 -> 12px clear of Ring 4)
        if (stippleSubLayer && !stippleSubLayer.childNodes.length) {
            let seed = 4219;
            const rand = () => {
                seed = (seed * 1664525 + 1013904223) % 4294967296;
                return seed / 4294967296;
            };
            const bands = [
                { start: 194, end: 260, count: 145 }, // Upper-left quadrant
                { start: 14, end: 80, count: 145 }    // Lower-right quadrant
            ];
            bands.forEach(({ start, end, count }) => {
                for (let i = 0; i < count; i++) {
                    const t = i / count;
                    const angle = start + (end - start) * (t + (rand() - 0.5) * 0.04);
                    const edgeFade = Math.sin(Math.PI * Math.max(0.05, Math.min(0.95, t)));
                    const r = 223 + (rand() - 0.5) * 8 * edgeFade;
                    const [x, y] = polar(RING_CX, RING_CY, r, angle);
                    stippleSubLayer.appendChild(el('circle', {
                        class: 'ofl-astro-stipple',
                        cx: x.toFixed(2),
                        cy: y.toFixed(2),
                        r: (0.7 + rand() * 0.9).toFixed(2),
                        opacity: (0.3 + rand() * 0.55 * edgeFade).toFixed(2)
                    }));
                }
            });
        }

        // 3. Top & Bottom Double-Arc Brackets on Ring 6 (strictly in -104..-87° & +87..+104° -> 17°+ clear of text, 11° clear of icons)
        if (bracketsLayer && !bracketsLayer.childNodes.length) {
            // Top bracket (-104° to -87°)
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-ink',
                d: arcPath(RING_CX, RING_CY, 328, -104, -87, 1)
            }));
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-accent',
                d: arcPath(RING_CX, RING_CY, 314, -102, -88.5, 1)
            }));
            const [topDotX, topDotY] = polar(RING_CX, RING_CY, 314, -87);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-badge-bg ofl-astro-accent-stroke',
                cx: topDotX.toFixed(2),
                cy: topDotY.toFixed(2),
                r: '3.4'
            }));

            // Bottom bracket (+87° to +104°)
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-ink',
                d: arcPath(RING_CX, RING_CY, 328, 87, 104, 1)
            }));
            bracketsLayer.appendChild(el('path', {
                class: 'ofl-astro-bracket-accent',
                d: arcPath(RING_CX, RING_CY, 314, 88.5, 102, 1)
            }));
            const [botAccentX, botAccentY] = polar(RING_CX, RING_CY, 314, 98);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-accent-fill',
                cx: botAccentX.toFixed(2),
                cy: botAccentY.toFixed(2),
                r: '4.6'
            }));
            const [botInkX, botInkY] = polar(RING_CX, RING_CY, 328, 95);
            bracketsLayer.appendChild(el('circle', {
                class: 'ofl-astro-badge-bg ofl-astro-accent-stroke',
                cx: botInkX.toFixed(2),
                cy: botInkY.toFixed(2),
                r: '3.0'
            }));
        }

        // 4. 8 Crisp Arc Connector Segments bridging between the 9 right-side icons (-76° to +76°, step 19°)
        if (connectorsLayer && !connectorsLayer.childNodes.length) {
            const trimDeg = 6.2;
            for (let i = 0; i < ICON_BASE_ANGLES.length - 1; i++) {
                const a1 = ICON_BASE_ANGLES[i] + trimDeg;
                const a2 = ICON_BASE_ANGLES[i + 1] - trimDeg;
                connectorsLayer.appendChild(el('path', {
                    class: 'ofl-astro-icon-connector',
                    d: arcPath(RING_CX, RING_CY, OUTER_PLANET_R, a1, a2, 1)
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

        // Planetary counter-rotating concentric astrolabe rings (Rings 1..5)
        if (innerTicksLayer) {
            innerTicksLayer.setAttribute('transform', `rotate(${innerTickAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (medallionsLayer) {
            medallionsLayer.setAttribute('transform', `rotate(${medallionAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (dashedOrbitLayer) {
            dashedOrbitLayer.setAttribute('transform', `rotate(${dashedAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (calibrationLayer) {
            calibrationLayer.setAttribute('transform', `rotate(${calibrationAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }
        if (outerDashLayer) {
            outerDashLayer.setAttribute('transform', `rotate(${outerDashAngle.toFixed(2)} ${RING_CX} ${RING_CY})`);
        }

        // Ring 6: Outer Planetary Ring (Text + Brackets + Connectors + 9 Upright-Orbiting Icons)
        const planetRot = `rotate(${outerPlanetAngle.toFixed(2)} ${RING_CX} ${RING_CY})`;
        if (bracketsLayer) bracketsLayer.setAttribute('transform', planetRot);
        if (connectorsLayer) connectorsLayer.setAttribute('transform', planetRot);
        const arcWordmark = heroSvg.querySelector('#ofl-hero-arc-wordmark');
        if (arcWordmark) arcWordmark.setAttribute('transform', planetRot);

        if (iconBubbles.length) {
            for (let i = 0; i < iconBubbles.length && i < ICON_BASE_ANGLES.length; i++) {
                const aRad = degToRad(ICON_BASE_ANGLES[i] + outerPlanetAngle);
                const leftPct = 50 + OUTER_PLANET_PCT * Math.cos(aRad);
                const topPct = 50 + OUTER_PLANET_PCT * Math.sin(aRad);
                iconBubbles[i].style.left = `${leftPct.toFixed(3)}%`;
                iconBubbles[i].style.top = `${topPct.toFixed(3)}%`;
            }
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

    function spawnRippleFromOrb(accentColor, maxRadius = 265, strokeW = 3, duration = 780) {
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
        spawnRippleFromOrb(accent, 245 + strength * 40, 3, 780);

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

    // Hovering any icon smoothly slows the outer planetary ring so tooltips are easy to read & click
    iconBubbles.forEach((bubble) => {
        bubble.addEventListener('mouseenter', () => {
            isHoveringIcon = true;
        });
        bubble.addEventListener('mouseleave', () => {
            isHoveringIcon = false;
        });
        bubble.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerOrbitalSurge(0.45);
        });
    });

    // Cursor proximity gently widens magnetic repulsion gap & eases orbit pace
    if (heroContainer && heroSvg) {
        heroContainer.addEventListener('mousemove', (e) => {
            const rect = heroSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const svgX = ((e.clientX - rect.left) / rect.width) * VIEWBOX_SIZE;
            const svgY = ((e.clientY - rect.top) / rect.height) * VIEWBOX_SIZE;
            const [ox, oy] = computeOrbXY(orbitDeg);
            const dist = Math.hypot(svgX - ox, svgY - oy);
            if (dist < 155) {
                const closeness = 1 - dist / 155;
                cursorGravityBoost = closeness * 38;
                gapExtraDeg = Math.max(gapExtraDeg, closeness * 3.6);
            } else {
                cursorGravityBoost = 0;
            }
        }, { passive: true });

        heroContainer.addEventListener('mouseleave', () => {
            cursorGravityBoost = 0;
            isHoveringIcon = false;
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
            const ringBoost = boostOmega * 0.085;

            orbitDeg = (orbitDeg + omega * dt) % 360;
            navOrbitDeg = (navOrbitDeg + (BASE_OMEGA_DEG * 1.15 + boostOmega * 0.55) * dt) % 360;

            // Smooth planetary counter-rotation across all 6 concentric tracks
            innerTickAngle = (innerTickAngle + (4.8 + ringBoost) * dt) % 360;
            medallionAngle = (medallionAngle - (3.4 + ringBoost * 0.8) * dt) % 360;
            dashedAngle = (dashedAngle + (2.4 + ringBoost * 0.55) * dt) % 360;
            calibrationAngle = (calibrationAngle - (1.5 + ringBoost * 0.4) * dt) % 360;
            outerDashAngle = (outerDashAngle + (1.8 + ringBoost * 0.45) * dt) % 360;

            // Outer planetary ring (OPEN FRONTIER LABS + brackets + 9 icons) slows smoothly when hovering an icon
            const targetScale = isHoveringIcon ? 0.12 : 1;
            outerPlanetSpeedScale += (targetScale - outerPlanetSpeedScale) * Math.min(1, dt * 6);
            outerPlanetAngle = (outerPlanetAngle + (3.2 * outerPlanetSpeedScale + ringBoost * 0.35) * dt) % 360;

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
            mode: 'planetary-astrolabe-orbital-system',
            viewBox: VIEWBOX_SIZE,
            orbitDeg: Number(orbitDeg.toFixed(2)),
            outerPlanetAngle: Number(outerPlanetAngle.toFixed(2)),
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
