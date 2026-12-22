/* ==========================================================================
   OPENFRONTIER LABS · SWISS CHRONOMETER DIAL ENGINE (720x720)
   Option 1 Luxury Horological Dial with:
   - Brushed champagne-gold outer & inner bezels + recessed obsidian/alabaster dial
   - 120-tick outer chapter ring, concentric engine-turned guilloché grooves,
     60-minute inner chronometer scale with 05–60 numerals & terracotta quadrants
   - 9 upright-orbiting metallic capability icons (GPU translate3d, zero jitter)
   - Sample-accurate Web Audio mechanical bezel detent clicks (1:1 RAF synced)
   - 1:1 mouse/touch radial dial dragging with counter-geared rings & flywheel inertia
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

    const outerTicksSubLayer = document.getElementById('ofl-chrono-outer-ticks');
    const guillocheSubLayer = document.getElementById('ofl-chrono-guilloche');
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
            // 13ms dry machined-steel pawl impulse (crisp snap + fast exponential decay)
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

            // Safari / WebKit silent 1-sample primer ensures the hardware output unlocks immediately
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

        // Keep lightweight gesture unlock listeners so resuming after browser tab sleep always works
        window.addEventListener('pointerdown', unlockGesture, { capture: true, passive: true });
        window.addEventListener('touchstart', unlockGesture, { capture: true, passive: true });
        window.addEventListener('keydown', unlockGesture, { capture: true, passive: true });

        function scheduleClickNow(audio, intensity, delaySec = 0) {
            const t = audio.currentTime + Math.max(0, delaySec);
            const gainScale = Math.max(0.35, Math.min(1.0, intensity));
            const jitter = 0.97 + Math.random() * 0.06;

            // 1. Crisp steel pawl click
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

            // 2. Subtle physical bezel case body thump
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

        // Single, zero-lag tactile watch bezel detent click (strictly synced to rendered frame)
        function playDetentTick(intensity = 0.72) {
            const nowMs = performance.now();
            // 24ms minimum ratchet spacing prevents audio smearing on fast spins without dropping steady turns
            if (nowMs - lastTickMs < 24) return;
            lastTickMs = nowMs;

            const audio = ensureContext();
            if (!audio) return;

            if (audio.state === 'running') {
                scheduleClickNow(audio, intensity, 0);
            } else if (audio.state === 'suspended') {
                const firedAt = nowMs;
                audio.resume().then(() => {
                    // Only fire if resume completed almost immediately (never burst stale clicks)
                    if (audio.state === 'running' && performance.now() - firedAt < 60) {
                        unlocked = true;
                        scheduleClickNow(audio, intensity, 0);
                    }
                }).catch(() => {});
            }
        }

        // Crisp mechanical crown double-click on center orb or capability icon tap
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

    // Expose cleanly for any external hook
    window.CyberSound = {
        playSymbolSound: () => ChronoAudio.playMechanicalChime(),
        playDetentTick: (intensity) => ChronoAudio.playDetentTick(intensity)
    };

    // =========================================================================
    // SWISS CHRONOMETER GEOMETRY (720x720 viewBox)
    // =========================================================================
    const VIEWBOX_SIZE = 720;
    const RING_CX = 360;
    const RING_CY = 360;
    const RING_R = 82;
    const ORB_R = 82;
    const OUTER_PLANET_R = 296;
    const OUTER_PLANET_RATIO = OUTER_PLANET_R / VIEWBOX_SIZE; // 0.411111...

    // Option 1 Left-to-Top Arc Order: Brain (7 o'clock, 124°) -> Code </> (12 o'clock, 270°)
    const ICON_BASE_ANGLES = [124, 142.25, 160.5, 178.75, 197, 215.25, 233.5, 251.75, 270];

    const INITIAL_ANGLE_RAD = -Math.PI / 2; // 12 o'clock (-90°)
    const INITIAL_ORB_X = RING_CX + ORB_R * Math.cos(INITIAL_ANGLE_RAD);
    const INITIAL_ORB_Y = RING_CY + ORB_R * Math.sin(INITIAL_ANGLE_RAD);

    // Navbar Mark Geometry (400x400 viewBox)
    const NAV_CX = 214;
    const NAV_CY = 200;
    const NAV_ORB_R = 146;

    const BASE_GAP_DEG = 26.5;
    const BASE_OMEGA_DEG = 16; // Calm clockwise sweep
    const DETENT_STEP_DEG = 6; // 60 mechanical detents per 360° turn
    const ACCENTS = ['#c25937', '#d97757', '#b84a27', '#e08564'];

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const iconBubbles = heroContainer
        ? Array.from(heroContainer.querySelectorAll('.idea-bubble'))
        : [];

    // Cached container pixel dimensions for jitter-free GPU translate3d icon orbiting
    let stageWidth = heroContainer ? heroContainer.clientWidth : 500;
    let stageHeight = heroContainer ? heroContainer.clientHeight : 500;
    let cachedArcWordmark = null;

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

    // Continuous (unwrapped) angles eliminate 360° modulo discontinuities & detent glitches
    let orbitDeg = 0;
    let boostOmega = 0;
    let cursorGravityBoost = 0;
    let gapExtraDeg = 0;
    let navOrbitDeg = 0;

    // Concentric chronometer ring angles
    let innerTickAngle = 0;
    let medallionAngle = 0;
    let dashedAngle = 0;
    let calibrationAngle = 0;
    let outerDashAngle = 0;
    let outerPlanetAngle = 0;
    let outerPlanetSpeedScale = 1;
    let isHoveringIcon = false;
    let accentIdx = 0;

    // Interactive Mouse/Touch Dial Drag & Flywheel Inertia State (strictly VSync-coalesced)
    let isDragging = false;
    let dragPointerId = null;
    let prevPointerAngle = 0;
    let pendingDragDelta = 0;
    let pendingSpeedIntensity = 0.65;
    let dragVelocity = 0; // deg/sec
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

    function normalizeDeltaDeg(delta) {
        let d = delta;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        return d;
    }

    // Build Swiss Chronometer precision SVG details once on mount
    function buildChronometerDetails() {
        if (!heroSvg) return;

        // 1. Outer 120-Tick Bezel Chapter Ring (r=324..337, 12 major cardinal/5-min batons)
        if (outerTicksSubLayer && !outerTicksSubLayer.childNodes.length) {
            for (let i = 0; i < 120; i++) {
                const deg = i * 3 - 90;
                const isCardinal = i % 30 === 0;
                const isFiveMin = i % 10 === 0;
                const rOuter = 337;
                const rInner = isCardinal ? 319 : (isFiveMin ? 323 : 329.5);
                const [x1, y1] = polar(RING_CX, RING_CY, rInner, deg);
                const [x2, y2] = polar(RING_CX, RING_CY, rOuter, deg);
                outerTicksSubLayer.appendChild(el('line', {
                    class: isFiveMin ? 'ofl-chrono-outer-tick--major' : 'ofl-chrono-outer-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    'stroke-width': isCardinal ? '2.8' : (isFiveMin ? '1.9' : '0.95'),
                    opacity: isCardinal ? '0.95' : (isFiveMin ? '0.86' : '0.58')
                }));
            }
        }

        // 2. Engine-Turned Concentric Guilloché Grooves inside recessed sub-dial (r=150..236)
        if (guillocheSubLayer && !guillocheSubLayer.childNodes.length) {
            for (let r = 152; r <= 236; r += 3.5) {
                guillocheSubLayer.appendChild(el('circle', {
                    class: 'ofl-chrono-guilloche-ring',
                    cx: RING_CX,
                    cy: RING_CY,
                    r: r.toFixed(1)
                }));
            }
        }

        // 3. Inner 60-Minute Chronometer Chapter Scale + Numerals (60, 05 .. 55) + Terracotta Quadrants
        if (stippleSubLayer && !stippleSubLayer.childNodes.length) {
            stippleSubLayer.appendChild(el('circle', {
                class: 'ofl-astro-ring',
                cx: RING_CX,
                cy: RING_CY,
                r: '226',
                'stroke-width': '0.9',
                opacity: '0.42'
            }));

            for (let i = 0; i < 180; i++) {
                const deg = i * 2 - 90;
                const minVal = (i / 3) % 60;
                const isFiveMin = i % 15 === 0;
                const isMinute = i % 3 === 0;
                const isAccentBand = (minVal >= 48 && minVal <= 59.5) || (minVal >= 15.5 && minVal <= 23.5);
                const rOuter = 226;
                const rInner = isFiveMin ? 215 : (isMinute ? 218.5 : 221.5);
                const [x1, y1] = polar(RING_CX, RING_CY, rInner, deg);
                const [x2, y2] = polar(RING_CX, RING_CY, rOuter, deg);
                stippleSubLayer.appendChild(el('line', {
                    class: isAccentBand ? 'ofl-chrono-scale-tick--accent' : 'ofl-chrono-scale-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    'stroke-width': isFiveMin ? '1.5' : (isMinute ? '1.0' : '0.7'),
                    opacity: isAccentBand ? '0.92' : (isFiveMin ? '0.88' : '0.6')
                }));
            }

            const LABELS = ['60', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
            LABELS.forEach((label, idx) => {
                const deg = idx * 30 - 90;
                const [tx, ty] = polar(RING_CX, RING_CY, 203, deg);
                const rot = deg + 90;
                const g = el('g', {
                    transform: `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${rot.toFixed(1)})`
                });
                const txt = el('text', {
                    class: 'ofl-chrono-num',
                    x: '0',
                    y: '0',
                    'text-anchor': 'middle',
                    'dominant-baseline': 'central'
                });
                txt.textContent = label;
                g.appendChild(txt);
                stippleSubLayer.appendChild(g);
            });
        }

        // 4. Inner Radial Tick Ring (r=134..145) with Terracotta Upper-Left Quadrant
        if (ticksSubLayer && !ticksSubLayer.childNodes.length) {
            for (let i = 0; i < 90; i++) {
                const deg = i * 4 - 90;
                const isMajor = i % 15 === 0;
                const isAccent = deg >= -160 && deg <= -70;
                const rInner = 136;
                const rOuter = isMajor ? 148 : 143;
                const [x1, y1] = polar(RING_CX, RING_CY, rInner, deg);
                const [x2, y2] = polar(RING_CX, RING_CY, rOuter, deg);
                ticksSubLayer.appendChild(el('line', {
                    class: isAccent ? 'ofl-astro-tick--accent' : 'ofl-astro-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    'stroke-width': isMajor ? '1.45' : '0.9',
                    opacity: isMajor ? '0.92' : '0.68'
                }));
            }
        }

        // 5. Option 2: Micro-Caliber Index ("CAL. 01" + Terracotta Index Pips) & CHRONOMETER | PRECISION
        if (bracketsLayer && !bracketsLayer.childNodes.length) {
            const appendTrianglePip = (deg, rBase = 286, rTip = 292.5, halfSpanDeg = 0.68) => {
                const [tx, ty] = polar(RING_CX, RING_CY, rTip, deg);
                const [b1x, b1y] = polar(RING_CX, RING_CY, rBase, deg - halfSpanDeg);
                const [b2x, b2y] = polar(RING_CX, RING_CY, rBase, deg + halfSpanDeg);
                bracketsLayer.appendChild(el('polygon', {
                    class: 'ofl-chrono-caliber-pip',
                    points: `${tx.toFixed(2)},${ty.toFixed(2)} ${b1x.toFixed(2)},${b1y.toFixed(2)} ${b2x.toFixed(2)},${b2y.toFixed(2)}`
                }));
            };

            // Upper-left gap (-69°): Terracotta triangular index pip + flanking radial micro-notches
            appendTrianglePip(-69);
            [-73.5, -64.5].forEach((tDeg) => {
                const [x1, y1] = polar(RING_CX, RING_CY, 288, tDeg);
                const [x2, y2] = polar(RING_CX, RING_CY, 296, tDeg);
                bracketsLayer.appendChild(el('line', {
                    class: 'ofl-astro-icon-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    'stroke-width': '1.15',
                    opacity: '0.62'
                }));
            });

            // Bottom-right gap beside PRECISION: Terracotta index pip (57°) + engraved "CAL. 01" (67°)
            appendTrianglePip(57);
            const [calX, calY] = polar(RING_CX, RING_CY, 307, 67);
            const calTxt = el('text', {
                class: 'ofl-chrono-caliber-text',
                x: calX.toFixed(2),
                y: calY.toFixed(2),
                'text-anchor': 'middle',
                'dominant-baseline': 'central',
                transform: `rotate(-23 ${calX.toFixed(2)} ${calY.toFixed(2)})`
            });
            calTxt.textContent = 'CAL. 01';
            bracketsLayer.appendChild(calTxt);

            // Bottom-left gap after CHRONOMETER (112°): Symmetrical terracotta index pip
            appendTrianglePip(112);

            const [d1x, d1y] = polar(RING_CX, RING_CY, 282, 90);
            const [d2x, d2y] = polar(RING_CX, RING_CY, 314, 90);
            bracketsLayer.appendChild(el('line', {
                class: 'ofl-astro-bracket-ink',
                x1: d1x.toFixed(2),
                y1: d1y.toFixed(2),
                x2: d2x.toFixed(2),
                y2: d2y.toFixed(2)
            }));

            const [cLx, cLy] = polar(RING_CX, RING_CY, 308, 99);
            const microL = el('text', {
                class: 'ofl-chrono-micro',
                x: cLx.toFixed(2),
                y: cLy.toFixed(2),
                'text-anchor': 'middle',
                'dominant-baseline': 'central',
                transform: `rotate(9 ${cLx.toFixed(2)} ${cLy.toFixed(2)})`
            });
            microL.textContent = 'CHRONOMETER';
            bracketsLayer.appendChild(microL);

            const [cRx, cRy] = polar(RING_CX, RING_CY, 308, 82);
            const microR = el('text', {
                class: 'ofl-chrono-micro',
                x: cRx.toFixed(2),
                y: cRy.toFixed(2),
                'text-anchor': 'middle',
                'dominant-baseline': 'central',
                transform: `rotate(-8 ${cRx.toFixed(2)} ${cRy.toFixed(2)})`
            });
            microR.textContent = 'PRECISION';
            bracketsLayer.appendChild(microR);
        }

        // 6. Option 2: 8 Crisp Radial Tick-Mark Notches between the 9 capability icons
        if (connectorsLayer && !connectorsLayer.childNodes.length) {
            for (let i = 0; i < ICON_BASE_ANGLES.length - 1; i++) {
                const midDeg = (ICON_BASE_ANGLES[i] + ICON_BASE_ANGLES[i + 1]) * 0.5;
                const [x1, y1] = polar(RING_CX, RING_CY, 287, midDeg);
                const [x2, y2] = polar(RING_CX, RING_CY, 304, midDeg);
                connectorsLayer.appendChild(el('line', {
                    class: 'ofl-astro-icon-tick',
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2)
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

    function applyDialDelta(deltaDeg, withSound = false, speedScale = 0.7) {
        outerPlanetAngle += deltaDeg;
        // Keep outer 120-tick chapter bezel stationary so every 6° click aligns 1:1 with every 2nd outer tick
        outerDashAngle = 0;
        // Counter-geared horological coupling across inner concentric watch rings
        calibrationAngle -= deltaDeg * 0.45;
        dashedAngle += deltaDeg * 0.72;
        medallionAngle -= deltaDeg * 0.85;
        innerTickAngle += deltaDeg * 1.2;
        orbitDeg += deltaDeg * 1.45;

        const bucket = Math.floor(outerPlanetAngle / DETENT_STEP_DEG);
        if (withSound && bucket !== lastDetentBucket) {
            // Fire exactly one crisp click synced to this rendered frame's detent crossing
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

        // Concentric chronometer rings
        if (innerTicksLayer) {
            innerTicksLayer.setAttribute('transform', `rotate(${innerTickAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }
        if (medallionsLayer) {
            medallionsLayer.setAttribute('transform', `rotate(${medallionAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }
        if (dashedOrbitLayer) {
            dashedOrbitLayer.setAttribute('transform', `rotate(${dashedAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }
        if (calibrationLayer) {
            calibrationLayer.setAttribute('transform', `rotate(${calibrationAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }
        if (outerDashLayer) {
            outerDashLayer.setAttribute('transform', `rotate(${outerDashAngle.toFixed(3)} ${RING_CX} ${RING_CY})`);
        }

        // Ring 6: Outer Planetary Channel (Wordmark + Brackets + Connectors + 9 Upright-Orbiting Icons)
        const planetRot = `rotate(${outerPlanetAngle.toFixed(3)} ${RING_CX} ${RING_CY})`;
        if (bracketsLayer) bracketsLayer.setAttribute('transform', planetRot);
        if (connectorsLayer) connectorsLayer.setAttribute('transform', planetRot);
        if (!cachedArcWordmark || !cachedArcWordmark.isConnected) {
            cachedArcWordmark = heroSvg.querySelector('#ofl-hero-arc-wordmark');
        }
        if (cachedArcWordmark) cachedArcWordmark.setAttribute('transform', planetRot);

        // GPU-composited subpixel translate3d positioning (zero layout thrash or vibration)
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

    function spawnRippleFromOrb(accentColor, maxRadius = 255, strokeW = 3, duration = 780) {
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

    function triggerOrbitalSurge(strength = 1, chimeIdx = null) {
        accentIdx = (accentIdx + 1) % ACCENTS.length;
        const accent = currentAccent();
        if (heroContainer) heroContainer.style.setProperty('--ofl-pivot-accent', accent);

        boostOmega = Math.min(280, boostOmega + 145 * strength);
        gapExtraDeg = Math.min(6, gapExtraDeg + 3.4 * strength);
        spawnRippleFromOrb(accent, 235 + strength * 40, 3, 780);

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
                    { duration: 480, delay: idx * 22, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });
        }

        ChronoAudio.playMechanicalChime(chimeIdx !== null ? chimeIdx : accentIdx);
    }

    // =========================================================================
    // INTERACTIVE MOUSE & TOUCH DIAL DRAGGING (VSync-Coalesced 1:1 Rotation)
    // =========================================================================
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
            // Coalesce drag deltas for the next single RAF frame (eliminates double-render stutter)
            pendingDragDelta += delta;

            // If reduced motion disables RAF, still render directly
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
                dragVelocity = 0; // Stopped moving before release -> no unintended fling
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

        // Cursor proximity gently widens magnetic repulsion gap when not dragging
        heroContainer.addEventListener('mousemove', (e) => {
            if (isDragging) return;
            const rect = heroSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const svgX = ((e.clientX - rect.left) / rect.width) * VIEWBOX_SIZE;
            const svgY = ((e.clientY - rect.top) / rect.height) * VIEWBOX_SIZE;
            const [ox, oy] = computeOrbXY(orbitDeg);
            const dist = Math.hypot(svgX - ox, svgY - oy);
            if (dist < 155) {
                const closeness = 1 - dist / 155;
                cursorGravityBoost = closeness * 34;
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
            boostOmega = Math.min(280, boostOmega + 140);
        });
    }

    measureStage();
    buildChronometerDetails();
    renderHeroGeometry();
    renderNavGeometry();

    if (!reducedMotion) {
        let lastTime = performance.now();
        function animateOrbit(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            navOrbitDeg += (BASE_OMEGA_DEG * 1.15 + boostOmega * 0.55) * dt;

            if (isDragging) {
                // Apply coalesced drag delta strictly once per VSync frame with 1:1 detent audio
                if (pendingDragDelta !== 0) {
                    applyDialDelta(pendingDragDelta, true, pendingSpeedIntensity);
                    pendingDragDelta = 0;
                }
            } else if (Math.abs(dragVelocity) > 2.5) {
                // Flywheel inertia after user spins & releases the dial
                const stepDeg = dragVelocity * dt;
                const speedIntensity = Math.min(0.95, 0.38 + Math.abs(dragVelocity) / 420);
                applyDialDelta(stepDeg, true, speedIntensity);
                dragVelocity *= Math.exp(-dt * 2.8);
            } else {
                dragVelocity = 0;
                const omega = BASE_OMEGA_DEG + boostOmega + cursorGravityBoost;
                const ringBoost = boostOmega * 0.085;

                orbitDeg += omega * dt;
                innerTickAngle += (4.2 + ringBoost) * dt;
                medallionAngle -= (3.0 + ringBoost * 0.8) * dt;
                dashedAngle += (2.0 + ringBoost * 0.55) * dt;
                calibrationAngle -= (1.4 + ringBoost * 0.4) * dt;
                outerDashAngle = 0;

                const targetScale = isHoveringIcon ? 0.12 : 1;
                outerPlanetSpeedScale += (targetScale - outerPlanetSpeedScale) * Math.min(1, dt * 6);
                outerPlanetAngle += (2.6 * outerPlanetSpeedScale + ringBoost * 0.35) * dt;
                lastDetentBucket = Math.floor(outerPlanetAngle / DETENT_STEP_DEG);
            }

            boostOmega *= Math.exp(-dt * 2.7);
            if (boostOmega < 0.2) boostOmega = 0;

            const targetGapExtra = cursorGravityBoost > 0 ? (cursorGravityBoost / 34) * 3.6 : 0;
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
            mode: 'swiss-chronometer-interactive-dial',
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
