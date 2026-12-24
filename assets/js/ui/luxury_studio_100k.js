/* ==========================================================================
   OPENFRONTIER LABS — $100K LUXURY STUDIO INTERACTIVE ENGINE
   1. Hero Option 02: Dynamic ceiling pendant alignment (exact breathing room
      above the dial bezel), spring-damped subtle sway, golden volumetric pool
      aiming, bezel specular sheen, 3D dial shadow, & ray-projected cursor shadow.
   2. Measured Results (#benchmarks): Giant monumental champagne numerals,
      bracketed specimen headers, 4 brass corner screws, & wide oscilloscopes.
   3. Shipped Systems (#projects): Custom architectural telemetry wireframes
      inside all 4 smoked-obsidian system cards (Fintura, Vinayak, Vision, RAG).
   4. Engagement Tiers (#engagements): Clean right-aligned pricing headers.
   ========================================================================== */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       PART 1: HERO OPTION 02 HANGING PENDANT & INTERACTIVE LIGHTING / SHADOW
       ---------------------------------------------------------------------- */
    function initHeroPendantStage() {
        const hero = document.getElementById('home');
        const dial = document.getElementById('hero-profile-container');
        const rig = document.getElementById('ofl-pendant-rig');
        const wallPool = document.getElementById('ofl-pendant-wall-pool');
        const cone = document.getElementById('ofl-pendant-cone');
        const bezelSheen = document.getElementById('ofl-pendant-bezel-sheen');
        const cursorShadow = document.getElementById('ofl-pendant-cursor-shadow');
        const dialShadowFilter = document.querySelector('#ofl-dial-case-shadow feDropShadow');

        if (!hero || !dial || !rig) return;

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

        let emitterX = 0;
        let emitterY = 180;
        let dialCx = 0;
        let dialCy = 0;
        let dialR = 260;

        function syncPendantGeometry() {
            const heroRect = hero.getBoundingClientRect();
            const dialRect = dial.getBoundingClientRect();
            if (heroRect.width < 10 || dialRect.width < 10) return;

            dialCx = (dialRect.left - heroRect.left) + dialRect.width * 0.5;
            dialCy = (dialRect.top - heroRect.top) + dialRect.height * 0.5;
            dialR = dialRect.width * 0.49;

            const dialTopInHero = dialRect.top - heroRect.top;
            // Keep generous 44px..68px open architectural breathing room above the 12 o'clock bezel!
            const clearance = Math.max(38, Math.min(68, Math.round(dialRect.width * 0.105)));
            const pendantBottomY = Math.max(118, Math.round(dialTopInHero - clearance));
            const pendantWidth = Math.max(114, Math.min(156, Math.round(dialRect.width * 0.255)));

            rig.style.left = `${dialCx.toFixed(1)}px`;
            rig.style.width = `${pendantWidth}px`;
            rig.style.height = `${pendantBottomY}px`;

            emitterX = dialCx;
            emitterY = pendantBottomY - 6;

            if (wallPool) {
                wallPool.style.left = `${dialCx.toFixed(1)}px`;
                wallPool.style.top = `${Math.max(-40, pendantBottomY - 170).toFixed(1)}px`;
            }
            if (cone) {
                cone.style.left = `${dialCx.toFixed(1)}px`;
                cone.style.top = `${Math.max(40, pendantBottomY - 10).toFixed(1)}px`;
            }
        }

        // Spring-damped physics state
        let targetSway = 0;
        let currentSway = 0;
        let swayVel = 0;

        let targetAimNorm = 0;
        let currentAimNorm = 0;

        let targetGlintDeg = 0;
        let currentGlintDeg = 0;

        let targetShadowDx = -4;
        let currentShadowDx = -4;
        let targetShadowDy = 18;
        let currentShadowDy = 18;

        let targetIntensity = 0.94;
        let currentIntensity = 0.94;

        let cursorActive = false;
        let targetCSX = 0;
        let targetCSY = 0;
        let currentCSX = 0;
        let currentCSY = 0;
        let targetCSOpacity = 0;
        let currentCSOpacity = 0;
        let targetCSBlur = 3.5;
        let currentCSBlur = 3.5;
        let targetCSRot = 0;
        let currentCSRot = 0;
        let targetCSScale = 1;
        let currentCSScale = 1;

        let isVisible = true;
        let rafId = null;
        let lastTime = performance.now();
        let elapsed = 0;

        function clamp(v, lo, hi) {
            return v < lo ? lo : (v > hi ? hi : v);
        }

        function onPointerMove(e) {
            if (reducedMotion || coarsePointer) return;
            const heroRect = hero.getBoundingClientRect();
            const mx = e.clientX - heroRect.left;
            const my = e.clientY - heroRect.top;

            const dx = mx - emitterX;
            const dy = Math.max(56, my - emitterY);
            const rayAngDeg = Math.atan2(dx, dy) * (180 / Math.PI);

            // Subtle architectural pendant sway (-2.4deg .. +2.4deg)
            targetSway = clamp(-rayAngDeg * 0.055, -2.4, 2.4);
            targetAimNorm = clamp((mx - dialCx) / Math.max(180, dialR * 1.4), -1.0, 1.0);
            targetGlintDeg = clamp(targetAimNorm * 58, -62, 62);

            // Sculptural 3D dial wall shadow shifts opposite the active light/cursor vector
            targetShadowDx = clamp(-targetAimNorm * 14, -15, 15);
            const normY = clamp((my - dialCy) / Math.max(180, dialR * 1.4), -1.0, 1.0);
            targetShadowDy = clamp(18 + (1 - normY) * 5, 13, 25);

            const distToDial = Math.hypot(mx - dialCx, my - dialCy);
            const prox = clamp(1 - distToDial / (dialR * 2.4), 0, 1);
            targetIntensity = 0.90 + prox * 0.16;

            // Physically projected cursor shadow inside the golden gallery cone
            const inConeZone = (
                mx > dialCx - dialR * 1.45 &&
                mx < dialCx + dialR * 1.45 &&
                my > emitterY + 14 &&
                my < dialCy + dialR * 1.25
            );

            if (inConeZone) {
                const rayLen = Math.hypot(dx, dy);
                const depthRatio = clamp(0.10 + (rayLen / 1150) * 0.10, 0.10, 0.21);
                const projX = mx + dx * depthRatio;
                const projY = my + dy * depthRatio + 12;

                if (!cursorActive) {
                    currentCSX = projX;
                    currentCSY = projY;
                }
                cursorActive = true;
                targetCSX = projX;
                targetCSY = projY;

                const coneFalloff = clamp(1 - Math.abs(rayAngDeg) / 56, 0.18, 1);
                const distFalloff = clamp(1 - rayLen / 780, 0.22, 1);
                targetCSOpacity = clamp(0.68 * coneFalloff * distFalloff, 0.16, 0.64);
                targetCSBlur = 2.0 + (1 - coneFalloff * distFalloff) * 4.2;
                targetCSRot = clamp(rayAngDeg * 0.34, -22, 22);
                targetCSScale = 0.96 + (rayLen / 900) * 0.24;
            } else {
                cursorActive = false;
                targetCSOpacity = 0;
            }
        }

        function onPointerLeave() {
            cursorActive = false;
            targetSway = 0;
            targetAimNorm = 0;
            targetGlintDeg = 0;
            targetShadowDx = -4;
            targetShadowDy = 18;
            targetIntensity = 0.94;
            targetCSOpacity = 0;
        }

        function tick(now) {
            if (!isVisible) {
                rafId = null;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            elapsed += dt;

            const idleSway = cursorActive ? 0 : Math.sin(elapsed * 0.75) * 0.35;
            const stiffness = 62;
            const damping = 11.5;
            const acc = ((targetSway + idleSway) - currentSway) * stiffness - swayVel * damping;
            swayVel += acc * dt;
            currentSway += swayVel * dt;

            const kSlow = 1 - Math.exp(-8.5 * dt);
            const kFast = 1 - Math.exp(-18 * dt);

            currentAimNorm += (targetAimNorm - currentAimNorm) * kSlow;
            currentGlintDeg += (targetGlintDeg - currentGlintDeg) * kSlow;
            currentShadowDx += (targetShadowDx - currentShadowDx) * kSlow;
            currentShadowDy += (targetShadowDy - currentShadowDy) * kSlow;
            currentIntensity += (targetIntensity - currentIntensity) * kSlow;

            currentCSX += (targetCSX - currentCSX) * kFast;
            currentCSY += (targetCSY - currentCSY) * kFast;
            currentCSOpacity += (targetCSOpacity - currentCSOpacity) * kSlow;
            currentCSBlur += (targetCSBlur - currentCSBlur) * kSlow;
            currentCSRot += (targetCSRot - currentCSRot) * kSlow;
            currentCSScale += (targetCSScale - currentCSScale) * kSlow;

            rig.style.transform = `translateX(-50%) rotate(${currentSway.toFixed(2)}deg)`;

            if (wallPool) {
                const shiftX = (currentAimNorm * 34).toFixed(1);
                wallPool.style.transform = `translate3d(calc(-50% + ${shiftX}px), 0, 0)`;
                wallPool.style.opacity = currentIntensity.toFixed(3);
            }

            if (cone) {
                const coneRot = (-currentAimNorm * 11).toFixed(2);
                cone.style.transform = `translateX(-50%) rotate(${coneRot}deg)`;
                cone.style.opacity = currentIntensity.toFixed(3);
            }

            if (bezelSheen) {
                bezelSheen.style.transform = `rotate(${currentGlintDeg.toFixed(2)}deg)`;
                bezelSheen.style.opacity = clamp(0.75 + (currentIntensity - 0.90) * 1.4, 0.65, 1).toFixed(3);
            }

            if (dialShadowFilter) {
                dialShadowFilter.setAttribute('dx', currentShadowDx.toFixed(2));
                dialShadowFilter.setAttribute('dy', currentShadowDy.toFixed(2));
                dialShadowFilter.setAttribute('flood-opacity', '0.68');
            }

            if (cursorShadow) {
                if (currentCSOpacity > 0.01) {
                    cursorShadow.style.opacity = currentCSOpacity.toFixed(3);
                    cursorShadow.style.transform = `translate3d(${currentCSX.toFixed(1)}px, ${currentCSY.toFixed(1)}px, 0) rotate(${currentCSRot.toFixed(1)}deg) scale(${currentCSScale.toFixed(3)})`;
                    cursorShadow.style.filter = `blur(${currentCSBlur.toFixed(1)}px)`;
                } else {
                    cursorShadow.style.opacity = '0';
                }
            }

            rafId = window.requestAnimationFrame(tick);
        }

        function startLoop() {
            if (rafId !== null || !isVisible || reducedMotion) return;
            syncPendantGeometry();
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
        }

        function stopLoop() {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        syncPendantGeometry();
        window.addEventListener('resize', syncPendantGeometry, { passive: true });
        window.addEventListener('load', syncPendantGeometry, { once: true });
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(syncPendantGeometry);
            ro.observe(hero);
            ro.observe(dial);
        }

        hero.addEventListener('pointermove', onPointerMove, { passive: true });
        hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                isVisible = false;
                stopLoop();
            } else {
                isVisible = true;
                startLoop();
            }
        });

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(function (entries) {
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
            io.observe(hero);
        }

        startLoop();
    }

    /* ----------------------------------------------------------------------
       PART 2: MEASURED RESULTS (#benchmarks) — GIANT NUMERALS & OSCILLOSCOPES
       ---------------------------------------------------------------------- */
    const BENCH_CARDS_100K = [
        {
            code: '[ BENCH_01 // PDF EXTRACTION ]',
            figure: '400x',
            title: 'Faster PDF Processing',
            meta: '44.1 kHz · SIG_01',
            svg: '<svg class="ofl-b100-wave-svg" viewBox="0 0 220 36" fill="none"><line x1="0" y1="18" x2="220" y2="18" stroke="rgba(214,196,162,0.14)" stroke-width="0.8"/><path d="M2,19 L14,15 L22,25 L34,9 L44,27 L58,13 L68,24 L82,6 L94,29 L108,11 L120,23 L134,8 L146,26 L160,12 L172,22 L188,10 L200,24 L218,16" stroke="#d97757" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><circle cx="134" cy="8" r="2.2" fill="#f3d49b"/></svg>'
        },
        {
            code: '[ BENCH_02 // SEMANTIC SEARCH ]',
            figure: '<30ms',
            title: 'Local AI Search',
            meta: 'TELEM_02 // LOCAL THRESHOLD',
            svg: '<svg class="ofl-b100-wave-svg" viewBox="0 0 220 36" fill="none"><line x1="0" y1="18" x2="220" y2="18" stroke="rgba(214,196,162,0.14)" stroke-width="0.8"/><g stroke="rgba(214,196,162,0.52)" stroke-width="1.15" stroke-linecap="round"><line x1="12" y1="14" x2="12" y2="22"/><line x1="22" y1="10" x2="22" y2="26"/><line x1="32" y1="13" x2="32" y2="23"/><line x1="42" y1="8" x2="42" y2="28"/><line x1="52" y1="14" x2="52" y2="22"/><line x1="62" y1="6" x2="62" y2="30" stroke="#d97757"/><line x1="72" y1="11" x2="72" y2="25"/><line x1="82" y1="4" x2="82" y2="32" stroke="#f3d49b"/><line x1="92" y1="12" x2="92" y2="24"/><line x1="102" y1="7" x2="102" y2="29" stroke="#d97757"/><line x1="112" y1="14" x2="112" y2="22"/><line x1="122" y1="9" x2="122" y2="27"/><line x1="132" y1="13" x2="132" y2="23"/><line x1="142" y1="6" x2="142" y2="30" stroke="#d97757"/><line x1="152" y1="12" x2="152" y2="24"/><line x1="162" y1="10" x2="162" y2="26"/><line x1="172" y1="15" x2="172" y2="21"/><line x1="182" y1="11" x2="182" y2="25"/><line x1="192" y1="14" x2="192" y2="22"/><line x1="202" y1="16" x2="202" y2="20"/></g></svg>'
        },
        {
            code: '[ BENCH_03 // ROUTE LOGISTICS ]',
            figure: '+25%',
            title: 'Fleet Utilization',
            meta: 'SIG_03 // 50K+ SHIPMENTS',
            svg: '<svg class="ofl-b100-wave-svg" viewBox="0 0 220 36" fill="none"><line x1="0" y1="30" x2="220" y2="30" stroke="rgba(214,196,162,0.14)" stroke-width="0.8"/><path d="M4,29 C38,29 66,27 98,21 C132,14 162,9 214,6" stroke="#e8c88e" stroke-width="1.35" stroke-linecap="round"/><path d="M4,29 C38,29 66,27 98,21 C132,14 162,9 214,6 L214,30 L4,30 Z" fill="rgba(232,200,142,0.08)"/><circle cx="214" cy="6" r="2.4" fill="#d97757"/></svg>'
        },
        {
            code: '[ BENCH_04 // COMPUTER VISION ]',
            figure: '-40%',
            title: 'Counting Error',
            meta: 'TELEM_04 // VARIANCE -40%',
            svg: '<svg class="ofl-b100-wave-svg" viewBox="0 0 220 36" fill="none"><line x1="0" y1="22" x2="220" y2="22" stroke="rgba(214,196,162,0.14)" stroke-width="0.8"/><path d="M4,14 C24,4 44,24 68,18 C92,12 114,28 142,16 C168,8 192,24 216,18" stroke="#d97757" stroke-width="1.25" stroke-linecap="round"/><circle cx="142" cy="16" r="2.2" fill="#f3d49b"/></svg>'
        }
    ];

    function upgradeBenchmarks() {
        const section = document.getElementById('benchmarks');
        if (!section) return;
        const cards = section.querySelectorAll('.about-grid .about-card');
        cards.forEach((card, idx) => {
            if (card.dataset.ofl100kBench) return;
            card.dataset.ofl100kBench = '1';
            const spec = BENCH_CARDS_100K[idx % BENCH_CARDS_100K.length];

            // 4 brass corner micro-screws
            ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
                const s = document.createElement('span');
                s.className = `ofl-hw-screw ofl-hw-screw--${pos}`;
                s.setAttribute('aria-hidden', 'true');
                card.appendChild(s);
            });

            const h3 = card.querySelector('h3');
            if (h3) {
                const codeEl = document.createElement('span');
                codeEl.className = 'ofl-b100-code';
                codeEl.textContent = spec.code;

                const figEl = document.createElement('div');
                figEl.className = 'ofl-b100-figure';
                figEl.textContent = spec.figure;

                h3.textContent = spec.title;
                card.insertBefore(codeEl, h3);
                card.insertBefore(figEl, h3);
            }

            const waveWrap = document.createElement('div');
            waveWrap.className = 'ofl-b100-wave-wrap';
            waveWrap.setAttribute('aria-hidden', 'true');
            waveWrap.innerHTML = `${spec.svg}<div class="ofl-b100-wave-meta">${spec.meta}</div>`;
            card.appendChild(waveWrap);
        });
    }

    /* ----------------------------------------------------------------------
       PART 3: SHIPPED SYSTEMS (#projects) — ARCHITECTURAL WIREFRAME DIAGRAMS
       ---------------------------------------------------------------------- */
    const SYSTEM_WIREFRAMES = [
        // 01: Fintura PDF Pipeline + 45ms Latency Curve
        '<svg class="ofl-sys-wireframe-svg" viewBox="0 0 180 112" fill="none">' +
        '<rect x="10" y="10" width="32" height="22" rx="3" stroke="rgba(232,200,142,0.6)" stroke-width="1"/>' +
        '<line x1="16" y1="18" x2="36" y2="18" stroke="rgba(232,200,142,0.4)" stroke-width="1"/>' +
        '<line x1="16" y1="24" x2="30" y2="24" stroke="rgba(232,200,142,0.4)" stroke-width="1"/>' +
        '<path d="M42 21 H72" stroke="#d97757" stroke-width="1.1" stroke-dasharray="2.5 2"/>' +
        '<rect x="72" y="8" width="36" height="26" rx="4" stroke="#e8c88e" stroke-width="1.15"/>' +
        '<circle cx="90" cy="21" r="6" stroke="#d97757" stroke-width="1.1"/>' +
        '<path d="M108 21 H134" stroke="rgba(232,200,142,0.6)" stroke-width="1.1"/>' +
        '<rect x="134" y="10" width="34" height="22" rx="3" stroke="rgba(232,200,142,0.6)" stroke-width="1"/>' +
        '<line x1="14" y1="96" x2="168" y2="96" stroke="rgba(214,196,162,0.22)" stroke-width="0.8"/>' +
        '<path d="M16 94 C48 92 66 84 86 64 C104 46 122 50 166 48" stroke="#d97757" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M16 94 C48 92 66 84 86 64 C104 46 122 50 166 48 L166 96 L16 96 Z" fill="rgba(217,119,87,0.12)"/>' +
        '<text x="112" y="79" fill="#f3d49b" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700">45ms</text>' +
        '<text x="112" y="90" fill="rgba(232,200,142,0.55)" font-family="JetBrains Mono,monospace" font-size="7">LOCAL API</text>' +
        '</svg>',

        // 02: Vinayak Fleet Route Graph + +25% Accuracy
        '<svg class="ofl-sys-wireframe-svg" viewBox="0 0 180 112" fill="none">' +
        '<path d="M18 32 L54 18 L92 38 L128 16 L162 28" stroke="rgba(232,200,142,0.45)" stroke-width="1" stroke-dasharray="2.5 2"/>' +
        '<path d="M26 52 L68 42 L106 54 L154 36" stroke="#d97757" stroke-width="1.15"/>' +
        '<circle cx="18" cy="32" r="3" fill="#e8c88e"/><circle cx="54" cy="18" r="3" fill="#d97757"/>' +
        '<circle cx="92" cy="38" r="3.5" fill="#f3d49b"/><circle cx="128" cy="16" r="3" fill="#d97757"/>' +
        '<circle cx="162" cy="28" r="3" fill="#e8c88e"/>' +
        '<line x1="14" y1="96" x2="168" y2="96" stroke="rgba(214,196,162,0.22)" stroke-width="0.8"/>' +
        '<path d="M16 92 L42 84 L62 88 L88 74 L112 78" stroke="#e8c88e" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<text x="118" y="79" fill="#f3d49b" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700">+25%</text>' +
        '<text x="118" y="90" fill="rgba(232,200,142,0.55)" font-family="JetBrains Mono,monospace" font-size="7">ACCURACY</text>' +
        '</svg>',

        // 03: Logistics Vision AI 3D Isometric Carton Bounding Box
        '<svg class="ofl-sys-wireframe-svg" viewBox="0 0 180 112" fill="none">' +
        '<path d="M36 22 H48 M36 22 V34 M144 22 H132 M144 22 V34 M36 92 H48 M36 92 V80 M144 92 H132 M144 92 V80" stroke="#d97757" stroke-width="1.3"/>' +
        '<polygon points="90,22 128,40 128,76 90,94 52,76 52,40" stroke="#e8c88e" stroke-width="1.2" fill="rgba(232,200,142,0.06)"/>' +
        '<line x1="90" y1="22" x2="90" y2="58" stroke="rgba(232,200,142,0.5)" stroke-width="1"/>' +
        '<line x1="52" y1="40" x2="90" y2="58" stroke="#e8c88e" stroke-width="1.1"/>' +
        '<line x1="128" y1="40" x2="90" y2="58" stroke="#e8c88e" stroke-width="1.1"/>' +
        '<line x1="90" y1="58" x2="90" y2="94" stroke="#e8c88e" stroke-width="1.1"/>' +
        '<circle cx="90" cy="58" r="3" fill="#d97757"/>' +
        '<text x="116" y="106" fill="rgba(232,200,142,0.6)" font-family="JetBrains Mono,monospace" font-size="7">EDGE CV -40%</text>' +
        '</svg>',

        // 04: Cited Semantic Retrieval 3D Vector Embedding Cube
        '<svg class="ofl-sys-wireframe-svg" viewBox="0 0 180 112" fill="none">' +
        '<polygon points="90,14 134,34 134,74 90,94 46,74 46,34" stroke="rgba(232,200,142,0.55)" stroke-width="1.1" fill="rgba(232,200,142,0.04)"/>' +
        '<line x1="90" y1="14" x2="90" y2="94" stroke="rgba(232,200,142,0.22)" stroke-width="0.9" stroke-dasharray="2 2"/>' +
        '<line x1="46" y1="54" x2="134" y2="54" stroke="rgba(232,200,142,0.22)" stroke-width="0.9" stroke-dasharray="2 2"/>' +
        '<line x1="66" y1="46" x2="112" y2="38" stroke="#d97757" stroke-width="1.2"/>' +
        '<line x1="112" y1="38" x2="98" y2="68" stroke="#e8c88e" stroke-width="1.1"/>' +
        '<circle cx="66" cy="46" r="2.8" fill="#e8c88e"/><circle cx="112" cy="38" r="3.2" fill="#d97757"/><circle cx="98" cy="68" r="2.8" fill="#f3d49b"/>' +
        '<text x="112" y="106" fill="rgba(232,200,142,0.62)" font-family="JetBrains Mono,monospace" font-size="7">SUB-30MS KNN</text>' +
        '</svg>'
    ];

    function upgradeShippedSystems() {
        const grid = document.getElementById('projects-container');
        if (!grid) return;
        const cards = Array.from(grid.querySelectorAll(':scope > .about-card'));
        cards.forEach((card, idx) => {
            if (card.dataset.ofl100kSys) return;
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            if (!h3 || !p) return;
            card.dataset.ofl100kSys = '1';

            // Wrap main text + new architectural wireframe preview side-by-side
            const split = document.createElement('div');
            split.className = 'ofl-sys-card-split';

            const copyCol = document.createElement('div');
            copyCol.className = 'ofl-sys-copy-col';

            const pill = card.querySelector('.ofl-proj-kind-pill');
            if (pill) copyCol.appendChild(pill);
            copyCol.appendChild(h3);
            copyCol.appendChild(p);

            const wireBox = document.createElement('div');
            wireBox.className = 'ofl-sys-wireframe-box';
            wireBox.setAttribute('aria-hidden', 'true');
            wireBox.innerHTML = SYSTEM_WIREFRAMES[idx % SYSTEM_WIREFRAMES.length];

            split.appendChild(copyCol);
            split.appendChild(wireBox);

            const bottom = card.querySelector('.project-card-bottom');
            if (bottom) {
                card.insertBefore(split, bottom);
            } else {
                card.appendChild(split);
            }
        });
    }

    /* ----------------------------------------------------------------------
       PART 4: ENGAGEMENT TIERS (#engagements) — RIGHT-ALIGNED PRICING HEADER
       ---------------------------------------------------------------------- */
    const TIER_PRICES = ['FREE', '$750–$1,800', '$2,500–$6,000'];

    function upgradeEngagementTiers() {
        const section = document.getElementById('engagements');
        if (!section) return;
        const cards = Array.from(section.querySelectorAll('.about-grid .about-card'));
        cards.forEach((card, idx) => {
            if (card.dataset.ofl100kTier) return;
            const h3 = card.querySelector('h3');
            if (!h3) return;
            card.dataset.ofl100kTier = '1';

            const row = document.createElement('div');
            row.className = 'ofl-tier-price-row';
            const price = document.createElement('span');
            price.className = 'ofl-tier-price-tag';
            price.textContent = TIER_PRICES[idx] || '';

            h3.parentNode.insertBefore(row, h3);
            row.appendChild(h3);
            row.appendChild(price);
        });
    }

    function runAllUpgrades() {
        initHeroPendantStage();
        upgradeBenchmarks();
        upgradeShippedSystems();
        upgradeEngagementTiers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(runAllUpgrades, 40);
        });
    } else {
        setTimeout(runAllUpgrades, 40);
    }
})();
