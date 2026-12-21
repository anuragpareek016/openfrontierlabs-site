/* ==========================================================================
   OPENFRONTIER LABS · MONOLITH CERAMIC & SMOKED GLASS DIAL ENGINE (720x720)
   Option 4 Hardware-Craft Hero Dial with:
   - Sculpted chamfered matte ceramic monolith outer ring + top-rim wordmark
   - Recessed smoked glass inner chamber with glowing terracotta 12 o'clock notch
   - 72-tick precision chapter scale + 9 tactile circular icon medallions
   - Official OpenFrontier Labs emblem (open ring + flat ends + 9 o'clock orb)
   - GPU translate3d orbiting (zero jitter) + 1:1 VSync-locked bezel detent clicks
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

    const dashedOrbitLayer = document.getElementById('ofl-astro-dashed-orbit');
    const stippleSubLayer = document.getElementById('ofl-astro-stipple-layer');

    const navSvg = document.getElementById('ofl-nav-mark');
    const navRotor = document.getElementById('ofl-nav-rotor');
    const navOrb = navSvg ? navSvg.querySelector('circle') : null;
    const navPill = document.querySelector('.studio-brand-pill');

    if (!heroSvg && !navSvg) return;

    // =========================================================================
    // MECHANICAL CHRONOMETER SOUND SYNTHESIZER (Web Audio API, zero dependencies)
    // Reliable cross-browser unlock + 1:1 VSync-locked bezel detent ticks
    // =========================================================================
    const ChronoAudio = (() => {
        let ctx = null;
        let clickBuf = null;
        let masterGain = null;
        let lastTickMs = 0;
        let unlocked = false;

        function buildClickBuffer(audio) {
            const len = Math.floor(audio.sampleRate * 0.013);
            const buf = audio.createBuffer(1, len, audio.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) {
                const env = Math.exp(-i / (len * 0.13));
                const snap = i < 4 ? (1 - i * 0.22) : 0;
                data[i] = Math.max(-1, Math.min(1, ((Math.random() * 2 - 1) * 0.82 + snap) * env));
            }
            return buf;
        }

        function ensureContext() {
            if (!ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx) return null;
                try {
                    ctx = new AudioCtx({ latencyHint: 'interactive' });
                } catch (_) {
                    try {
                        ctx = new AudioCtx();
                    } catch (__) {
                        return null;
                    }
                }
                masterGain = ctx.createGain();
                masterGain.gain.setValueAtTime(1.0, ctx.currentTime);
                masterGain.connect(ctx.destination);
                clickBuf = buildClickBuffer(ctx);
            }

            if (ctx.state === 'suspended') {
                ctx.resume().catch(() => {});
            }

            if (!unlocked && ctx.state === 'running') {
                try {
                    const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
                    const s = ctx.createBufferSource();
                    s.buffer = silent;
                    s.connect(masterGain);
                    s.start(0);
                    unlocked = true;
                } catch (_) {}
            }
            return ctx;
        }

        const unlockGesture = () => {
            const audio = ensureContext();
            if (audio && audio.state === 'running') {
                unlocked = true;
            }
        };

        window.addEventListener('pointerdown', unlockGesture, { capture: true, passive: true });
        window.addEventListener('touchstart', unlockGesture, { capture: true, passive: true });
        window.addEventListener('keydown', unlockGesture, { capture: true, passive: true });

        function scheduleClickNow(audio, intensity, delaySec = 0) {
            const t = audio.currentTime + Math.max(0, delaySec);
            const gainScale = Math.max(0.35, Math.min(1.0, intensity));
            const jitter = 0.97 + Math.random() * 0.06;

            if (clickBuf) {
                const src = audio.createBufferSource();
                src.buffer = clickBuf;
                const bp = audio.createBiquadFilter();
                bp.type = 'bandpass';
                bp.frequency.setValueAtTime(2200 * jitter, t);
                bp.Q.setValueAtTime(2.5, t);
                const gClick = audio.createGain();
                gClick.gain.setValueAtTime(0.28 * gainScale, t);
                gClick.gain.exponentialRampToValueAtTime(0.0008, t + 0.012);
                src.connect(bp);
                bp.connect(gClick);
                gClick.connect(masterGain || audio.destination);
                src.start(t);
                src.stop(t + 0.014);
            }

            const thump = audio.createOscillator();
            thump.type = 'sine';
            thump.frequency.setValueAtTime(170 * jitter, t);
            thump.frequency.exponentialRampToValueAtTime(64, t + 0.011);
            const gThump = audio.createGain();
            gThump.gain.setValueAtTime(0.11 * gainScale, t);
            gThump.gain.exponentialRampToValueAtTime(0.0008, t + 0.012);
            thump.connect(gThump);
            gThump.connect(masterGain || audio.destination);
            thump.start(t);
            thump.stop(t + 0.014);
        }

        function playDetentTick(intensity = 0.72) {
            const nowMs = performance.now();
            if (nowMs - lastTickMs < 24) return;
            lastTickMs = nowMs;

            const audio = ensureContext();
            if (!audio) return;

            if (audio.state === 'running') {
                scheduleClickNow(audio, intensity, 0);
            } else if (audio.state === 'suspended') {
                const firedAt = nowMs;
                audio.resume().then(() => {
                    if (audio.state === 'running' && performance.now() - firedAt < 60) {
                        unlocked = true;
                        scheduleClickNow(audio, intensity, 0);
                    }
                }).catch(() => {});
            }
        }

        function playMechanicalChime() {
            const audio = ensureContext();
            if (!audio) return;
            const fire = () => {
                scheduleClickNow(audio, 0.95, 0);
                scheduleClickNow(audio, 0.62, 0.034);
            };
            if (audio.state === 'running') {
                fire();
            } else {
                audio.resume().then(() => {
                    if (audio.state === 'running') fire();
                }).catch(() => {});
            }
        }

        return { ensureContext, playDetentTick, playMechanicalChime };
    })();

    window.CyberSound = {
        playSymbolSound: () => ChronoAudio.playMechanicalChime(),
        playDetentTick: (intensity) => ChronoAudio.playDetentTick(intensity)
    };

    // =========================================================================
    // MONOLITH DIAL GEOMETRY (Option 4 — 720x720 viewBox)
    // =========================================================================
    const VIEWBOX_SIZE = 720;
    const RING_CX = 360;
    const RING_CY = 360;
    const RING_R = 62;
    const ORB_R = 62;
    const OUTER_PLANET_R = 188; // Medallion orbital track inside smoked glass chamber
    const OUTER_PLANET_RATIO = OUTER_PLANET_R / VIEWBOX_SIZE; // 0.261111...

    // 9 Evenly Distributed Circular Medallions (40° spacing starting at 12 o'clock = Brain)
    const ICON_BASE_ANGLES = [-90, -50, -10, 30, 70, 110, 150, 190, 230];

    // Official OpenFrontier Labs Logo rests with the single solid orb at 9 o'clock (180° = Math.PI)
    const INITIAL_ANGLE_RAD = Math.PI;
    const INITIAL_ORB_X = RING_CX + ORB_R * Math.cos(INITIAL_ANGLE_RAD); // 298
    const INITIAL_ORB_Y = RING_CY + ORB_R * Math.sin(INITIAL_ANGLE_RAD); // 360

    // Navbar Mark Geometry (400x400 viewBox)
    const NAV_CX = 214;
    const NAV_CY = 200;
    const NAV_ORB_R = 146;

    const BASE_GAP_DEG = 27.5; // Crisp negative-space gap matching official openfrontier-mark.png
    const BASE_OMEGA_DEG = 14; // Calm clockwise sweep
    const DETENT_STEP_DEG = 5; // 72 mechanical detents matching 72-tick smoked glass scale
    const ACCENTS = ['#c25937', '#d97757', '#b84a27', '#e08564'];

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const iconBubbles = heroContainer
        ? Array.from(heroContainer.querySelectorAll('.idea-bubble'))
        : [];

    let stageWidth = heroContainer ? heroContainer.clientWidth : 500;
    let stageHeight = heroContainer ? heroContainer.clientHeight : 500;

    function measureStage() {
        if (!heroContainer) return;
        const w = heroContainer.clientWidth;
        const h = heroContainer.clientHeight;
        if (w > 0 && h > 0) {
            stageWidth = w;
            stageHeight = h;
        }
    }

    if (heroContainer && typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => {
            measureStage();
            renderHeroGeometry();
        });
        ro.observe(heroContainer);
    } else {
        window.addEventListener('resize', () => {
            measureStage();
            renderHeroGeometry();
        }, { passive: true });
    }

    // Continuous (unwrapped) angles eliminate 360° discontinuities & detent glitches
    let orbitDeg = 0;
    let boostOmega = 0;
    let cursorGravityBoost = 0;
    let gapExtraDeg = 0;
    let navOrbitDeg = 0;

    let dashedAngle = 0;
    let outerPlanetAngle = 0;
    let outerPlanetSpeedScale = 1;
    let isHoveringIcon = false;
    let accentIdx = 0;

    // Interactive Mouse/Touch Dial Drag & Flywheel Inertia (strictly VSync-coalesced)
    let isDragging = false;
    let dragPointerId = null;
    let prevPointerAngle = 0;
    let pendingDragDelta = 0;
    let pendingSpeedIntensity = 0.65;
    let dragVelocity = 0;
    let lastDragTime = 0;
    let totalDragDeg = 0;
    let suppressNextClick = false;
    let lastDetentBucket = 0;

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

    function el(tag, attrs = {}) {
        const node = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        return node;
    }

    function normalizeDeltaDeg(delta) {
        let d = delta;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        return d;
    }

    // Build Option 4 Smoked Glass 72-Tick Precision Chamber Scale once on mount
    function buildMonolithDetails() {
        if (!heroSvg || !stippleSubLayer || stippleSubLayer.childNodes.length) return;

        for (let i = 0; i < 72; i++) {
            const deg = i * 5 - 90;
            const isMajor = i % 6 === 0;
            const rOuter = 247;
            const rInner = isMajor ? 231 : 237.5;
            const [x1, y1] = polar(RING_CX, RING_CY, rInner, deg);
            const [x2, y2] = polar(RING_CX, RING_CY, rOuter, deg);
            stippleSubLayer.appendChild(el('line', {
                class: isMajor ? 'ofl-mono-tick--major' : 'ofl-mono-tick',
                x1: x1.toFixed(2),
                y1: y1.toFixed(2),
                x2: x2.toFixed(2),
                y2: y2.toFixed(2),
                'stroke-width': isMajor ? '1.8' : '1.05',
                opacity: isMajor ? '0.78' : '0.46'
            }));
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

    function applyDialDelta(deltaDeg, withSound = false, speedScale = 0.7) {
        outerPlanetAngle += deltaDeg;
        // Counter-geared precision tick ring + center orb coupling
        dashedAngle -= deltaDeg * 0.5;
        orbitDeg += deltaDeg * 1.25;

        const bucket = Math.floor(outerPlanetAngle / DETENT_STEP_DEG);
        if (withSound && bucket !== lastDetentBucket) {
            ChronoAudio.playDetentTick(speedScale);
        }
        lastDetentBucket = bucket;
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
            const trailNorm = Math.min(0.85, (Math.abs(boostOmega) + Math.abs(dragVelocity) * 0.6) / 240);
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

        if (dashedOrbitLayer) {
            dashedOrbitLayer.setAttribute('transform', `rotate(${dashedAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }

        // GPU-composited subpixel translate3d positioning for the 9 circular medallions (zero jitter)
        if (iconBubbles.length && stageWidth > 0 && stageHeight > 0) {
            const halfW = stageWidth * 0.5;
            const halfH = stageHeight * 0.5;
            const orbitRx = stageWidth * OUTER_PLANET_RATIO;
            const orbitRy = stageHeight * OUTER_PLANET_RATIO;
            for (let i = 0; i < iconBubbles.length && i < ICON_BASE_ANGLES.length; i++) {
                const aRad = degToRad(ICON_BASE_ANGLES[i] + outerPlanetAngle);
                const xPx = halfW + orbitRx * Math.cos(aRad);
                const yPx = halfH + orbitRy * Math.sin(aRad);
                iconBubbles[i].style.transform = `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0)`;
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

    function spawnRippleFromOrb(accentColor, maxRadius = 240, strokeW = 2.6, duration = 760) {
        if (!rippleLayer || reducedMotion) return;
        const [ox, oy] = computeOrbXY(orbitDeg);
        const circle = el('circle', {
            cx: ox.toFixed(2),
            cy: oy.toFixed(2),
            r: '20',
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
            const r = 20 + (maxRadius - 20) * eased;
            circle.setAttribute('r', r.toFixed(1));
            circle.setAttribute('opacity', (0.82 * (1 - p)).toFixed(3));
            circle.setAttribute('stroke-width', Math.max(0.6, strokeW * (1 - p * 0.75)).toFixed(2));
            if (p < 1) requestAnimationFrame(step);
            else circle.remove();
        }
        requestAnimationFrame(step);
    }

    function triggerOrbitalSurge(strength = 1, chimeIdx = null) {
        accentIdx = (accentIdx + 1) % ACCENTS.length;
        const accent = currentAccent();
        if (heroContainer) heroContainer.style.setProperty('--ofl-pivot-accent', accent);

        boostOmega = Math.min(260, boostOmega + 135 * strength);
        gapExtraDeg = Math.min(6, gapExtraDeg + 3.2 * strength);
        spawnRippleFromOrb(accent, 220 + strength * 36, 2.6, 760);

        if (typeof window.OFLPulseArcWordmark === 'function') {
            window.OFLPulseArcWordmark(accent);
        }

        if (!reducedMotion && heroContainer) {
            const icons = document.querySelectorAll('#hero-profile-container .idea-bubble i');
            icons.forEach((icon, idx) => {
                icon.animate(
                    [
                        { transform: 'scale(1)' },
                        { transform: 'scale(1.16)' },
                        { transform: 'scale(1)' }
                    ],
                    { duration: 460, delay: idx * 20, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });
        }

        ChronoAudio.playMechanicalChime(chimeIdx !== null ? chimeIdx : accentIdx);
    }

    function getPointerAngleDeg(clientX, clientY) {
        const rect = heroSvg.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
    }

    if (heroContainer && heroSvg) {
        heroContainer.addEventListener('pointerdown', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            ChronoAudio.ensureContext();
            isDragging = true;
            dragPointerId = e.pointerId;
            prevPointerAngle = getPointerAngleDeg(e.clientX, e.clientY);
            pendingDragDelta = 0;
            lastDragTime = performance.now();
            dragVelocity = 0;
            totalDragDeg = 0;
            suppressNextClick = false;
            lastDetentBucket = Math.floor(outerPlanetAngle / DETENT_STEP_DEG);

            heroContainer.classList.add('is-dragging');
            try {
                heroContainer.setPointerCapture(e.pointerId);
            } catch (_) {}
        });

        heroContainer.addEventListener('pointermove', (e) => {
            if (!isDragging || e.pointerId !== dragPointerId) return;
            const now = performance.now();
            const dt = Math.max(0.004, (now - lastDragTime) * 0.001);
            lastDragTime = now;

            const currAngle = getPointerAngleDeg(e.clientX, e.clientY);
            const delta = normalizeDeltaDeg(currAngle - prevPointerAngle);
            prevPointerAngle = currAngle;

            totalDragDeg += Math.abs(delta);
            if (totalDragDeg >= 3.5) {
                suppressNextClick = true;
            }

            const instVelocity = delta / dt;
            dragVelocity = dragVelocity * 0.55 + Math.max(-720, Math.min(720, instVelocity)) * 0.45;
            pendingSpeedIntensity = Math.min(1, 0.48 + Math.abs(instVelocity) / 380);
            pendingDragDelta += delta;

            if (reducedMotion && pendingDragDelta !== 0) {
                applyDialDelta(pendingDragDelta, true, pendingSpeedIntensity);
                pendingDragDelta = 0;
                renderHeroGeometry();
            }
        });

        const endDrag = (e) => {
            if (!isDragging || (e.pointerId !== undefined && e.pointerId !== dragPointerId)) return;
            if (pendingDragDelta !== 0) {
                applyDialDelta(pendingDragDelta, true, pendingSpeedIntensity);
                pendingDragDelta = 0;
            }
            isDragging = false;
            dragPointerId = null;
            heroContainer.classList.remove('is-dragging');
            if (performance.now() - lastDragTime > 85) {
                dragVelocity = 0;
            }
            try {
                if (e.pointerId !== undefined) heroContainer.releasePointerCapture(e.pointerId);
            } catch (_) {}
            if (suppressNextClick) {
                setTimeout(() => { suppressNextClick = false; }, 120);
            }
        };

        heroContainer.addEventListener('pointerup', endDrag);
        heroContainer.addEventListener('pointercancel', endDrag);

        heroContainer.addEventListener('mousemove', (e) => {
            if (isDragging) return;
            const rect = heroSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const svgX = ((e.clientX - rect.left) / rect.width) * VIEWBOX_SIZE;
            const svgY = ((e.clientY - rect.top) / rect.height) * VIEWBOX_SIZE;
            const [ox, oy] = computeOrbXY(orbitDeg);
            const dist = Math.hypot(svgX - ox, svgY - oy);
            if (dist < 140) {
                const closeness = 1 - dist / 140;
                cursorGravityBoost = closeness * 30;
                gapExtraDeg = Math.max(gapExtraDeg, closeness * 3.4);
            } else {
                cursorGravityBoost = 0;
            }
        }, { passive: true });

        heroContainer.addEventListener('mouseleave', () => {
            cursorGravityBoost = 0;
            isHoveringIcon = false;
        });
    }

    if (pivotBtn) {
        pivotBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (suppressNextClick) return;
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
            if (suppressNextClick) return;
            triggerOrbitalSurge(0.75);
        });
    }

    iconBubbles.forEach((bubble, idx) => {
        bubble.addEventListener('mouseenter', () => {
            isHoveringIcon = true;
        });
        bubble.addEventListener('mouseleave', () => {
            isHoveringIcon = false;
        });
        bubble.addEventListener('click', (e) => {
            e.stopPropagation();
            if (suppressNextClick) return;
            triggerOrbitalSurge(0.45, idx);
        });
    });

    if (navPill) {
        navPill.addEventListener('click', () => {
            boostOmega = Math.min(260, boostOmega + 135);
        });
    }

    measureStage();
    buildMonolithDetails();
    renderHeroGeometry();
    renderNavGeometry();

    if (!reducedMotion) {
        let lastTime = performance.now();
        function animateOrbit(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            navOrbitDeg += (BASE_OMEGA_DEG * 1.15 + boostOmega * 0.55) * dt;

            if (isDragging) {
                if (pendingDragDelta !== 0) {
                    applyDialDelta(pendingDragDelta, true, pendingSpeedIntensity);
                    pendingDragDelta = 0;
                }
            } else if (Math.abs(dragVelocity) > 2.5) {
                const stepDeg = dragVelocity * dt;
                const speedIntensity = Math.min(0.95, 0.38 + Math.abs(dragVelocity) / 420);
                applyDialDelta(stepDeg, true, speedIntensity);
                dragVelocity *= Math.exp(-dt * 2.8);
            } else {
                dragVelocity = 0;
                const omega = BASE_OMEGA_DEG + boostOmega + cursorGravityBoost;
                const ringBoost = boostOmega * 0.08;

                orbitDeg += omega * dt;
                dashedAngle -= (1.8 + ringBoost * 0.5) * dt;

                const targetScale = isHoveringIcon ? 0.14 : 1;
                outerPlanetSpeedScale += (targetScale - outerPlanetSpeedScale) * Math.min(1, dt * 6);
                outerPlanetAngle += (2.4 * outerPlanetSpeedScale + ringBoost * 0.35) * dt;
                lastDetentBucket = Math.floor(outerPlanetAngle / DETENT_STEP_DEG);
            }

            boostOmega *= Math.exp(-dt * 2.7);
            if (boostOmega < 0.2) boostOmega = 0;

            const targetGapExtra = cursorGravityBoost > 0 ? (cursorGravityBoost / 30) * 3.4 : 0;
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
            mode: 'monolith-ceramic-option-4',
            viewBox: VIEWBOX_SIZE,
            orbitDeg: Number(orbitDeg.toFixed(2)),
            outerPlanetAngle: Number(outerPlanetAngle.toFixed(2)),
            dragVelocity: Number(dragVelocity.toFixed(2)),
            isDragging,
            orb: [Number(ox.toFixed(2)), Number(oy.toFixed(2))],
            ringCenter: [RING_CX, RING_CY],
            ringRadius: RING_R
        };
    };
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOrbitalEmblem);
} else {
    initOrbitalEmblem();
}
