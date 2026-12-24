/* ==========================================================================
   OPENFRONTIER LABS — GALLERY CEILING SCONCE & INTERACTIVE SHADOW ENGINE
   Concept 05: Brushed-brass architectural gallery lamp above the hero dial.
   - Smooth spring-damped lamp head pivoting toward cursor
   - Volumetric tungsten light cone aiming + intensity modulation
   - Bezel specular champagne-gold rim glint tracking light angle
   - Dynamic 3D dial case drop-shadow (#ofl-dial-case-shadow feDropShadow)
   - Physically projected cursor shadow along the lamp-to-cursor ray
   - Pauses automatically when tab is hidden or hero is scrolled out of view
   ========================================================================== */
(function () {
    'use strict';

    function initHeroSconceLight() {
        const hero = document.getElementById('home');
        const stage = document.querySelector('.ofl-hero-drafting-stage');
        const dialContainer = document.getElementById('hero-profile-container');
        const sconceRoot = document.getElementById('ofl-gallery-sconce');
        const lampHead = document.getElementById('ofl-sconce-head');
        const beamCone = document.getElementById('ofl-sconce-beam-cone');
        const beamHalo = document.getElementById('ofl-sconce-beam-halo');
        const bezelGlint = document.getElementById('ofl-sconce-bezel-glint');
        const cursorShadow = document.getElementById('ofl-cursor-shadow');
        const dialShadowFilter = document.querySelector('#ofl-dial-case-shadow feDropShadow');

        if (!hero || !stage || !dialContainer || !sconceRoot) return;

        const reducedMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
        const coarsePointerQuery = window.matchMedia && window.matchMedia('(pointer: coarse)');
        if ((reducedMotionQuery && reducedMotionQuery.matches) || (coarsePointerQuery && coarsePointerQuery.matches)) {
            sconceRoot.classList.add('is-static');
            return;
        }

        // Spring state
        let targetAngle = 0;         // Sconce head rotation in degrees (-16..+16)
        let currentAngle = 0;
        let angleVel = 0;

        let targetBeamShiftX = 0;    // Normalized horizontal aim (-1..+1)
        let currentBeamShiftX = 0;

        let targetIntensity = 0.78;  // Warm glow intensity (0.72 idle -> 1.0 active)
        let currentIntensity = 0.78;

        let targetShadowDx = 0;      // Dial 3D drop shadow X offset
        let currentShadowDx = 0;
        let targetShadowDy = 15;     // Dial 3D drop shadow Y offset
        let currentShadowDy = 15;

        let targetGlintDeg = 0;      // Specular rim angle around bezel (0deg = 12 o'clock)
        let currentGlintDeg = 0;

        // Cursor shadow state (relative to stage top-left)
        let cursorActive = false;
        let targetCursorShadowX = 0;
        let targetCursorShadowY = 0;
        let currentCursorShadowX = 0;
        let currentCursorShadowY = 0;
        let targetCursorShadowOpacity = 0;
        let currentCursorShadowOpacity = 0;
        let targetCursorShadowBlur = 5;
        let currentCursorShadowBlur = 5;
        let targetCursorShadowScale = 1;
        let currentCursorShadowScale = 1;
        let targetCursorShadowRot = 0;
        let currentCursorShadowRot = 0;

        let isVisible = true;
        let rafId = null;
        let lastTime = performance.now();
        let idlePhase = 0;

        function clamp(val, min, max) {
            return val < min ? min : (val > max ? max : val);
        }

        function getLampOriginInStage() {
            const stageRect = stage.getBoundingClientRect();
            const sconceRect = sconceRoot.getBoundingClientRect();
            // Emitter lens sits near bottom-center of the sconce fixture
            const emitterX = (sconceRect.left + sconceRect.width * 0.5) - stageRect.left;
            const emitterY = (sconceRect.top + sconceRect.height * 0.72) - stageRect.top;
            return { emitterX, emitterY, stageRect };
        }

        function onPointerMove(e) {
            const { emitterX, emitterY, stageRect } = getLampOriginInStage();
            if (stageRect.width < 10 || stageRect.height < 10) return;

            const dialRect = dialContainer.getBoundingClientRect();
            const dialCx = (dialRect.left + dialRect.width * 0.5) - stageRect.left;
            const dialCy = (dialRect.top + dialRect.height * 0.5) - stageRect.top;

            const localX = e.clientX - stageRect.left;
            const localY = e.clientY - stageRect.top;

            // Vector from lamp emitter to cursor
            const dxFromLamp = localX - emitterX;
            const dyFromLamp = Math.max(48, localY - emitterY);

            // Lamp aiming angle: positive dx (cursor right) -> pivot lamp CCW (negative deg) so bottom lens points right
            const rawAngleRad = Math.atan2(dxFromLamp, dyFromLamp);
            const rawAngleDeg = rawAngleRad * (180 / Math.PI);
            targetAngle = clamp(-rawAngleDeg * 0.42, -16, 16);

            // Normalized horizontal aim relative to dial width
            const normX = clamp((localX - dialCx) / (dialRect.width * 0.65), -1.15, 1.15);
            const normY = clamp((localY - dialCy) / (dialRect.height * 0.65), -1.15, 1.15);
            targetBeamShiftX = clamp(normX, -1, 1);

            // Specular rim glint angle around top hemisphere of bezel (-68deg to +68deg)
            targetGlintDeg = clamp(normX * 56, -64, 64);

            // Dynamic 3D dial relief shadow shifts opposite the light/cursor vector
            targetShadowDx = clamp(-normX * 13, -14, 14);
            targetShadowDy = clamp(15 + (1 - clamp(normY, -1, 1)) * 4.5, 11, 22);

            // Warm intensity rises subtly as cursor approaches the dial stage
            const distToDial = Math.hypot(localX - dialCx, localY - dialCy);
            const dialRadius = dialRect.width * 0.52;
            const proximity = clamp(1 - (distToDial / (dialRadius * 2.1)), 0, 1);
            targetIntensity = 0.80 + proximity * 0.24;

            // Physically projected cursor shadow onto the dial / wall plane
            // Show shadow smoothly when cursor is within the hero visual cone zone
            const inShadowZone = (
                localX >= -stageRect.width * 0.22 &&
                localX <= stageRect.width * 1.22 &&
                localY >= emitterY + 12 &&
                localY <= stageRect.height * 1.18
            );

            if (inShadowZone) {
                // Ray projection from overhead lamp through floating cursor onto surface below
                const rayLen = Math.hypot(dxFromLamp, dyFromLamp);
                const depthRatio = clamp(0.11 + (rayLen / (stageRect.height * 2.4)) * 0.08, 0.11, 0.20);
                const projX = localX + dxFromLamp * depthRatio;
                const projY = localY + dyFromLamp * depthRatio + 10;

                if (!cursorActive) {
                    // Snap shadow position on first entry so it doesn't streak across screen
                    currentCursorShadowX = projX;
                    currentCursorShadowY = projY;
                }
                cursorActive = true;
                targetCursorShadowX = projX;
                targetCursorShadowY = projY;

                // Stronger & crisper directly inside the light cone, softer near edges
                const coneFalloff = clamp(1 - Math.abs(rawAngleDeg) / 52, 0.15, 1);
                const distFalloff = clamp(1 - (rayLen / (stageRect.height * 1.38)), 0.18, 1);
                targetCursorShadowOpacity = clamp(0.62 * coneFalloff * distFalloff, 0.12, 0.58);
                targetCursorShadowBlur = 2.4 + (1 - coneFalloff * distFalloff) * 4.2;
                targetCursorShadowScale = 0.96 + (rayLen / (stageRect.height * 2.2)) * 0.22;
                targetCursorShadowRot = clamp(rawAngleDeg * 0.35, -24, 24);
            } else {
                cursorActive = false;
                targetCursorShadowOpacity = 0;
            }
        }

        function onPointerLeave() {
            cursorActive = false;
            targetAngle = 0;
            targetBeamShiftX = 0;
            targetGlintDeg = 0;
            targetShadowDx = 0;
            targetShadowDy = 15;
            targetIntensity = 0.78;
            targetCursorShadowOpacity = 0;
        }

        function tick(now) {
            if (!isVisible) {
                rafId = null;
                return;
            }

            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;

            // Gentle idle architectural lamp breathing when pointer is away
            idlePhase += dt * 0.85;
            const idleAngleOffset = cursorActive ? 0 : Math.sin(idlePhase) * 1.4;
            const idleIntensityOffset = cursorActive ? 0 : Math.sin(idlePhase * 1.3) * 0.035;

            // Critically damped spring for lamp head pivot
            const stiffness = 110;
            const damping = 16;
            const force = ((targetAngle + idleAngleOffset) - currentAngle) * stiffness;
            angleVel += (force - angleVel * damping) * dt;
            currentAngle += angleVel * dt;

            // Smooth exponential lerp for optical lighting layers
            const lerpRate = 1 - Math.exp(-9.5 * dt);
            const fastLerp = 1 - Math.exp(-16 * dt);

            currentBeamShiftX += (targetBeamShiftX - currentBeamShiftX) * lerpRate;
            currentIntensity += ((targetIntensity + idleIntensityOffset) - currentIntensity) * lerpRate;
            currentGlintDeg += (targetGlintDeg - currentGlintDeg) * lerpRate;
            currentShadowDx += (targetShadowDx - currentShadowDx) * lerpRate;
            currentShadowDy += (targetShadowDy - currentShadowDy) * lerpRate;

            currentCursorShadowX += (targetCursorShadowX - currentCursorShadowX) * fastLerp;
            currentCursorShadowY += (targetCursorShadowY - currentCursorShadowY) * fastLerp;
            currentCursorShadowOpacity += (targetCursorShadowOpacity - currentCursorShadowOpacity) * lerpRate;
            currentCursorShadowBlur += (targetCursorShadowBlur - currentCursorShadowBlur) * lerpRate;
            currentCursorShadowScale += (targetCursorShadowScale - currentCursorShadowScale) * lerpRate;
            currentCursorShadowRot += (targetCursorShadowRot - currentCursorShadowRot) * lerpRate;

            // 1. Pivot physical sconce head
            if (lampHead) {
                lampHead.style.transform = `rotate(${currentAngle.toFixed(2)}deg)`;
            }

            // 2. Aim volumetric light cone & ambient wall halo
            if (beamCone) {
                const beamSkew = (-currentAngle * 0.85).toFixed(2);
                const beamRot = (currentAngle * 0.92).toFixed(2);
                beamCone.style.transform = `translateX(-50%) rotate(${beamRot}deg) skewX(${beamSkew}deg)`;
                beamCone.style.opacity = currentIntensity.toFixed(3);
            }

            if (beamHalo) {
                const haloShift = (currentBeamShiftX * 26).toFixed(1);
                beamHalo.style.transform = `translate3d(calc(-50% + ${haloShift}px), 0, 0)`;
                beamHalo.style.opacity = (currentIntensity * 0.92).toFixed(3);
            }

            // 3. Sweep champagne-gold specular highlight along the top bezel rim
            if (bezelGlint) {
                bezelGlint.style.transform = `rotate(${currentGlintDeg.toFixed(2)}deg)`;
                bezelGlint.style.opacity = clamp(0.55 + (currentIntensity - 0.72) * 1.4, 0.5, 1).toFixed(3);
            }

            // 4. Shift 3D Swiss Chronometer case drop shadow dynamically
            if (dialShadowFilter) {
                dialShadowFilter.setAttribute('dx', currentShadowDx.toFixed(2));
                dialShadowFilter.setAttribute('dy', currentShadowDy.toFixed(2));
            }

            // 5. Render physically projected cursor shadow
            if (cursorShadow) {
                if (currentCursorShadowOpacity > 0.01) {
                    cursorShadow.style.opacity = currentCursorShadowOpacity.toFixed(3);
                    cursorShadow.style.transform = `translate3d(${currentCursorShadowX.toFixed(1)}px, ${currentCursorShadowY.toFixed(1)}px, 0) rotate(${currentCursorShadowRot.toFixed(1)}deg) scale(${currentCursorShadowScale.toFixed(3)})`;
                    cursorShadow.style.filter = `blur(${currentCursorShadowBlur.toFixed(1)}px)`;
                } else {
                    cursorShadow.style.opacity = '0';
                }
            }

            rafId = window.requestAnimationFrame(tick);
        }

        function startLoop() {
            if (rafId !== null || !isVisible) return;
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
        }

        function stopLoop() {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        // Bind pointer tracking across the entire hero header
        hero.addEventListener('pointermove', onPointerMove, { passive: true });
        hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

        // Pause RAF when tab is hidden
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                isVisible = false;
                stopLoop();
            } else {
                isVisible = true;
                startLoop();
            }
        });

        // Pause RAF when hero is scrolled out of viewport
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                const entry = entries[0];
                if (!entry) return;
                if (entry.isIntersecting && !document.hidden) {
                    isVisible = true;
                    startLoop();
                } else {
                    isVisible = false;
                    stopLoop();
                }
            }, { threshold: 0.02 });
            observer.observe(hero);
        }

        startLoop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroSconceLight);
    } else {
        initHeroSconceLight();
    }
})();
