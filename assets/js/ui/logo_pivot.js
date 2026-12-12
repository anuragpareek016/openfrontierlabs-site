/* ==========================================================================
   OPENFRONTIER LABS — INTERACTIVE PIVOT EMBLEM ENGINE
   Revolves the orbital ring strictly around the left circle dot (68, 200)
   with spring physics, press-and-hold charge, momentum stacking, ripples,
   magnetic hinge hover, and orbit bubble shockwaves.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const heroContainer = document.getElementById('hero-profile-container');
    const heroSvg = document.getElementById('ofl-hero-mark');
    const rotor = document.getElementById('ofl-ring-rotor');
    const trailArc = document.getElementById('ofl-arc-trail');
    const pivotBtn = document.getElementById('ofl-pivot-btn');
    const pivotPin = document.getElementById('ofl-pivot-pin');
    const chargeRing = document.getElementById('ofl-pivot-charge-ring');
    const rippleLayer = document.getElementById('ofl-ripple-layer');
    const arcHit = document.getElementById('ofl-arc-hit');
    const navRotor = document.getElementById('ofl-nav-rotor');
    const navPill = document.querySelector('.studio-brand-pill');

    if (!heroContainer || !heroSvg || !rotor || !pivotBtn) return;

    const PIVOT_X = 68;
    const PIVOT_Y = 200;
    const RING_CX = 214;
    const RING_CY = 200;
    const CHARGE_CIRCUMFERENCE = 2 * Math.PI * 52; // r=52 -> ~326.73
    const ACCENTS = ['#7ae5ff', '#00ff66', '#9d7bff', '#ff5cc8'];

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let theta = 0;
    let targetAngle = 0;
    let velocity = 0;
    let navTheta = 0;
    let navTarget = 0;
    let navVel = 0;

    let isCharging = false;
    let chargeStart = 0;
    let charge = 0;
    let activePointerId = null;

    let magTargetX = 0;
    let magTargetY = 0;
    let magX = 0;
    let magY = 0;

    let accentIdx = 0;
    let rafId = null;
    let lastTime = 0;

    if (chargeRing) {
        chargeRing.style.strokeDasharray = `${CHARGE_CIRCUMFERENCE.toFixed(2)}`;
        chargeRing.style.strokeDashoffset = `${CHARGE_CIRCUMFERENCE.toFixed(2)}`;
    }

    function currentAccent() {
        return ACCENTS[accentIdx % ACCENTS.length];
    }

    function applyAccentTint(color) {
        heroContainer.style.setProperty('--ofl-pivot-accent', color);
    }

    applyAccentTint(ACCENTS[0]);

    function playChime(idx) {
        try {
            if (window.CyberSound && typeof window.CyberSound.playSymbolSound === 'function') {
                window.CyberSound.playSymbolSound(idx % 9);
            }
        } catch (_) {
            // Audio optional
        }
    }

    function spawnRipple(accentColor, maxRadius = 235, strokeW = 4.5, duration = 780) {
        if (!rippleLayer) return;
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', String(PIVOT_X));
        circle.setAttribute('cy', String(PIVOT_Y));
        circle.setAttribute('r', '43');
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', accentColor);
        circle.setAttribute('stroke-width', String(strokeW));
        circle.setAttribute('opacity', '0.88');
        rippleLayer.appendChild(circle);

        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const r = 43 + (maxRadius - 43) * eased;
            circle.setAttribute('r', r.toFixed(1));
            circle.setAttribute('opacity', (0.88 * (1 - p)).toFixed(3));
            circle.setAttribute('stroke-width', Math.max(0.8, strokeW * (1 - p * 0.72)).toFixed(2));
            if (p < 1) {
                requestAnimationFrame(step);
            } else {
                circle.remove();
            }
        }
        requestAnimationFrame(step);
    }

    function triggerBubbleShockwave(strength = 1, accentColor = '#7ae5ff') {
        if (reducedMotion) return;
        const containerRect = heroContainer.getBoundingClientRect();
        const cx = containerRect.left + containerRect.width * 0.5;
        const cy = containerRect.top + containerRect.height * 0.5;

        document.querySelectorAll('#hero-profile-container .idea-bubble').forEach((bubble, idx) => {
            const icon = bubble.querySelector('i');
            if (!icon || bubble.classList.contains('dragging')) return;
            const r = bubble.getBoundingClientRect();
            const bx = r.left + r.width * 0.5;
            const by = r.top + r.height * 0.5;
            const dx = bx - cx;
            const dy = by - cy;
            const len = Math.hypot(dx, dy) || 1;
            const push = (14 + strength * 8) / len;
            const ox = (dx * push).toFixed(1);
            const oy = (dy * push).toFixed(1);

            icon.animate(
                [
                    { transform: 'translate(0px, 0px) scale(1)', filter: 'drop-shadow(0 0 0 transparent)' },
                    {
                        transform: `translate(${ox}px, ${oy}px) scale(${1.18 + strength * 0.08})`,
                        filter: `drop-shadow(0 0 12px ${accentColor})`
                    },
                    { transform: 'translate(0px, 0px) scale(1)', filter: 'drop-shadow(0 0 0 transparent)' }
                ],
                {
                    duration: 640,
                    delay: idx * 28,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
                }
            );
        });
    }

    function pulseDotHint() {
        pivotBtn.classList.add('is-nudged');
        setTimeout(() => pivotBtn.classList.remove('is-nudged'), 520);
    }

    function triggerPivotSpin(turns = 1, velocityBoost = 980, fromCharge = 0) {
        accentIdx = (accentIdx + 1) % ACCENTS.length;
        const accent = currentAccent();
        applyAccentTint(accent);

        if (reducedMotion) {
            spawnRipple(accent, 190, 3.5, 650);
            playChime(accentIdx);
            return;
        }

        targetAngle = Math.round(targetAngle / 360) * 360 + turns * 360;
        velocity = Math.min(3600, Math.max(velocity + velocityBoost * 0.65, velocityBoost));

        navTarget = Math.round(navTarget / 360) * 360 + 360;
        navVel = Math.min(2400, navVel + 880);

        spawnRipple(accent, 230 + fromCharge * 65, 4.5 + fromCharge * 2, 760);
        if (fromCharge >= 0.45) {
            setTimeout(() => spawnRipple('#ffffff', 180, 3, 620), 95);
        }
        triggerBubbleShockwave(1 + fromCharge * 0.8, accent);
        if (typeof window.OFLPulseArcWordmark === 'function') {
            window.OFLPulseArcWordmark(accent);
        }
        playChime(accentIdx);
        ensureLoop();
    }

    function triggerRingKnock() {
        const accent = currentAccent();
        if (!reducedMotion) {
            velocity += 430;
            ensureLoop();
        }
        pulseDotHint();
        spawnRipple(accent, 130, 3, 520);
        playChime(accentIdx + 2);
    }

    function ensureLoop() {
        if (rafId !== null) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
        const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        // 1. Charge wind-up while pivot circle is held
        if (isCharging) {
            charge = Math.min(1, (now - chargeStart) / 680);
            const windTarget = Math.round(targetAngle / 360) * 360 - charge * 36;
            const jitter = charge > 0.25 ? Math.sin(now * 0.045) * charge * 1.4 : 0;
            theta += (windTarget + jitter - theta) * Math.min(1, dt * 14);
            velocity = 0;

            heroContainer.classList.add('is-pivot-charging');
            heroContainer.style.setProperty('--ofl-charge', charge.toFixed(3));
            if (chargeRing) {
                chargeRing.style.strokeDashoffset = `${(CHARGE_CIRCUMFERENCE * (1 - charge)).toFixed(2)}`;
                chargeRing.style.opacity = `${Math.min(1, 0.25 + charge * 0.75).toFixed(2)}`;
            }
            if (pivotPin) {
                const s = 1 + charge * 0.14;
                pivotPin.setAttribute(
                    'transform',
                    `translate(${magX.toFixed(2)} ${magY.toFixed(2)}) translate(${PIVOT_X} ${PIVOT_Y}) scale(${s.toFixed(3)}) translate(${-PIVOT_X} ${-PIVOT_Y})`
                );
            }
        } else {
            // Reset charge visual smoothly
            if (charge > 0) {
                charge = Math.max(0, charge - dt * 5);
                heroContainer.style.setProperty('--ofl-charge', charge.toFixed(3));
                if (chargeRing) {
                    chargeRing.style.strokeDashoffset = `${(CHARGE_CIRCUMFERENCE * (1 - charge)).toFixed(2)}`;
                    chargeRing.style.opacity = `${(charge * 0.85).toFixed(2)}`;
                }
            } else {
                heroContainer.classList.remove('is-pivot-charging');
                if (chargeRing) chargeRing.style.opacity = '0';
            }

            // Damped underdamped spring physics for snappy overshoot + crisp magnetic lock
            const stiffness = 74;
            const damping = 10.2;
            const disp = targetAngle - theta;
            const accel = disp * stiffness - velocity * damping;
            velocity += accel * dt;
            theta += velocity * dt;
        }

        // Navbar mini mark spring
        const navDisp = navTarget - navTheta;
        const navAccel = navDisp * 82 - navVel * 12;
        navVel += navAccel * dt;
        navTheta += navVel * dt;

        // Magnetic pivot dot smooth lerp
        magX += (magTargetX - magX) * Math.min(1, dt * 14);
        magY += (magTargetY - magY) * Math.min(1, dt * 14);

        // Apply SVG pivot transforms strictly around (PIVOT_X, PIVOT_Y) = (68, 200)
        rotor.setAttribute('transform', `rotate(${theta.toFixed(3)} ${PIVOT_X} ${PIVOT_Y})`);
        if (navRotor) {
            navRotor.setAttribute('transform', `rotate(${navTheta.toFixed(3)} ${PIVOT_X} ${PIVOT_Y})`);
        }
        if (pivotPin && !isCharging) {
            pivotPin.setAttribute('transform', `translate(${magX.toFixed(2)} ${magY.toFixed(2)})`);
        }

        // Velocity spectral trail opacity + glow
        if (trailArc) {
            const speedNorm = Math.min(1, Math.abs(velocity) / 720);
            trailArc.style.opacity = speedNorm.toFixed(3);
            trailArc.setAttribute('stroke-width', (24 + speedNorm * 13).toFixed(1));
        }

        const heroSettled = !isCharging &&
            Math.abs(targetAngle - theta) < 0.08 &&
            Math.abs(velocity) < 0.6 &&
            charge <= 0;
        const navSettled = Math.abs(navTarget - navTheta) < 0.1 && Math.abs(navVel) < 0.8;
        const magSettled = Math.abs(magTargetX - magX) < 0.05 && Math.abs(magTargetY - magY) < 0.05;

        if (heroSettled && navSettled && magSettled) {
            theta = 0;
            targetAngle = 0;
            velocity = 0;
            navTheta = 0;
            navTarget = 0;
            navVel = 0;
            magX = magTargetX;
            magY = magTargetY;
            rotor.setAttribute('transform', `rotate(0 ${PIVOT_X} ${PIVOT_Y})`);
            if (navRotor) navRotor.setAttribute('transform', `rotate(0 ${PIVOT_X} ${PIVOT_Y})`);
            if (trailArc) trailArc.style.opacity = '0';
            if (pivotPin) pivotPin.setAttribute('transform', `translate(${magX.toFixed(2)} ${magY.toFixed(2)})`);
            rafId = null;
            return;
        }

        rafId = requestAnimationFrame(tick);
    }

    // Pivot dot pointer lifecycle (Click + Charge-and-Release)
    pivotBtn.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.stopPropagation();
        activePointerId = e.pointerId;
        try {
            pivotBtn.setPointerCapture(e.pointerId);
        } catch (_) {}
        isCharging = true;
        chargeStart = performance.now();
        charge = 0;
        ensureLoop();
    });

    function finishCharge(e, cancelled = false) {
        if (!isCharging) return;
        if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
        isCharging = false;
        activePointerId = null;
        if (cancelled) {
            ensureLoop();
            return;
        }
        const heldMs = performance.now() - chargeStart;
        const chargeLevel = Math.min(1, heldMs / 680);
        if (heldMs < 185) {
            triggerPivotSpin(1, 980, 0);
        } else {
            const turns = chargeLevel > 0.65 ? 3 : 2;
            const speed = 1350 + chargeLevel * 1450;
            triggerPivotSpin(turns, speed, chargeLevel);
        }
    }

    pivotBtn.addEventListener('pointerup', (e) => {
        e.stopPropagation();
        finishCharge(e, false);
    });
    pivotBtn.addEventListener('pointercancel', (e) => finishCharge(e, true));

    // Keyboard accessibility on pivot circle (Enter / Space)
    pivotBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerPivotSpin(1, 980, 0);
        }
    });

    // Clicking the outer ring arc nudges/rocks it around the left pivot dot to reveal the hinge mechanic
    if (arcHit) {
        arcHit.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerRingKnock();
        });
    }

    // Subtle magnetic hinge follow when hovering near the left circle dot
    heroContainer.addEventListener('mousemove', (e) => {
        const rect = heroSvg.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const svgX = ((e.clientX - rect.left) / rect.width) * 400;
        const svgY = ((e.clientY - rect.top) / rect.height) * 400;
        const dx = svgX - PIVOT_X;
        const dy = svgY - PIVOT_Y;
        const dist = Math.hypot(dx, dy);
        if (dist < 185) {
            const pull = (1 - dist / 185) * 3.8;
            magTargetX = (dx / (dist || 1)) * pull;
            magTargetY = (dy / (dist || 1)) * pull;
        } else {
            magTargetX = 0;
            magTargetY = 0;
        }
        ensureLoop();
    });

    heroContainer.addEventListener('mouseleave', () => {
        magTargetX = 0;
        magTargetY = 0;
        ensureLoop();
    });

    // Sync navbar emblem mini-spin on click
    if (navPill && navRotor) {
        navPill.addEventListener('click', () => {
            if (reducedMotion) return;
            navTarget = Math.round(navTarget / 360) * 360 + 360;
            navVel = Math.min(2400, navVel + 920);
            ensureLoop();
        });
    }

    // Keep reactive_grid centered closely around optical emblem center (RING_CX/CY)
    if (typeof window.__oflPivotDebug === 'undefined') {
        window.__oflPivotDebug = () => ({
            theta: Number(theta.toFixed(2)),
            targetAngle,
            velocity: Number(velocity.toFixed(1)),
            pivot: [PIVOT_X, PIVOT_Y],
            ringCenter: [RING_CX, RING_CY]
        });
    }
});
