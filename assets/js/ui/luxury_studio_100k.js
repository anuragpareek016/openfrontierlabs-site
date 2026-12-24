/* ==========================================================================
   OPENFRONTIER LABS — 100K LUXURY STUDIO RUNTIME ENGINE
   1) Option 02 Hanging Pendant Lamp geometry sync, volumetric light pool,
      subtle physics sway, brass bezel specular sheen, and ray-projected
      cursor shadow over the Swiss chronometer dial.
   2) Section 01 / Measured Results (4-col machined obsidian + live SVG scopes).
   3) Section 02 / Core Pillars (anodized rack modules + live SVG scopes).
   4) Shipped Systems (smoked-obsidian glass + bespoke wireframe SVGs).
   5) Engagement Tiers (monochrome obsidian + Popular top spotlight rim).
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function makeScrewsHTML() {
        return `
            <div class="ofl-100k-screws" aria-hidden="true">
                <span class="ofl-100k-screw ofl-100k-screw--tl"></span>
                <span class="ofl-100k-screw ofl-100k-screw--tr"></span>
                <span class="ofl-100k-screw ofl-100k-screw--bl"></span>
                <span class="ofl-100k-screw ofl-100k-screw--br"></span>
            </div>
        `;
    }

    function buildOscilloscopeSVG(kind, caption) {
        let inner = '';
        if (kind === 'burst') {
            inner = `
                <path class="ofl-100k-scope-line" d="M 4 28 L 22 28 L 28 24 L 33 34 L 38 14 L 44 40 L 50 18 L 56 32 L 62 27 L 78 27 L 84 19 L 90 36 L 96 10 L 102 42 L 108 16 L 114 34 L 120 27 L 138 27 L 144 21 L 150 34 L 156 15 L 162 37 L 168 24 L 174 30 L 196 28"></path>
                <path class="ofl-100k-scope-line ofl-100k-scope-line--copper ofl-100k-pulse-dash" d="M 90 36 L 96 10 L 102 42 L 108 16"></path>
                <circle class="ofl-100k-scope-dot" cx="96" cy="10" r="2.2"></circle>
            `;
        } else if (kind === 'bars') {
            const heights = [6, 10, 14, 9, 18, 28, 16, 12, 22, 34, 40, 26, 18, 12, 24, 32, 16, 10, 14, 20, 12, 8, 15, 10, 6];
            const bars = heights.map((h, i) => {
                const x = 8 + i * 7.6;
                const y1 = 27 - h * 0.5;
                const y2 = 27 + h * 0.5;
                const peak = h >= 30 ? ' ofl-100k-scope-bar--peak' : '';
                return `<line class="ofl-100k-scope-bar${peak}" x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y2.toFixed(1)}"></line>`;
            }).join('');
            inner = `
                ${bars}
                <line class="ofl-100k-scope-grid" x1="4" y1="27" x2="196" y2="27"></line>
            `;
        } else if (kind === 'curve') {
            inner = `
                <path class="ofl-100k-scope-line" d="M 6 42 C 42 42, 68 38, 98 26 C 128 14, 154 10, 192 10"></path>
                <path class="ofl-100k-scope-line ofl-100k-scope-line--copper ofl-100k-pulse-dash" d="M 98 26 C 128 14, 154 10, 192 10"></path>
                <circle class="ofl-100k-scope-dot" cx="192" cy="10" r="2.4"></circle>
            `;
        } else {
            inner = `
                <path class="ofl-100k-scope-line ofl-100k-scope-line--copper" d="M 6 24 C 24 10, 44 12, 62 26 C 80 40, 102 38, 122 24 C 142 12, 162 16, 194 34"></path>
                <path class="ofl-100k-scope-line" opacity="0.45" d="M 6 28 C 30 36, 56 18, 86 22 C 116 26, 152 38, 194 26"></path>
                <circle class="ofl-100k-scope-dot" cx="122" cy="24" r="2.2"></circle>
            `;
        }

        return `
            <div class="ofl-100k-scope-box" aria-hidden="true">
                <svg class="ofl-100k-scope-svg" viewBox="0 0 200 54" preserveAspectRatio="none">
                    <line class="ofl-100k-scope-grid" x1="0" y1="14" x2="200" y2="14"></line>
                    <line class="ofl-100k-scope-grid" x1="0" y1="27" x2="200" y2="27"></line>
                    <line class="ofl-100k-scope-grid" x1="0" y1="40" x2="200" y2="40"></line>
                    <line class="ofl-100k-scope-grid" x1="50" y1="4" x2="50" y2="50"></line>
                    <line class="ofl-100k-scope-grid" x1="100" y1="4" x2="100" y2="50"></line>
                    <line class="ofl-100k-scope-grid" x1="150" y1="4" x2="150" y2="50"></line>
                    ${inner}
                </svg>
                ${caption ? `<span class="ofl-100k-scope-meta">${caption}</span>` : ''}
            </div>
        `;
    }

    function buildSystemWireframeSVG(idx) {
        if (idx === 0) {
            // Fintura: DB -> PDF -> Ledger + 45ms latency curve
            return `
                <svg viewBox="0 0 220 154" fill="none" aria-hidden="true">
                    <g stroke="rgba(240,211,162,0.52)" stroke-width="1.15">
                        <ellipse cx="32" cy="24" rx="16" ry="5.5"></ellipse>
                        <path d="M16 24v26c0 3 7.2 5.5 16 5.5s16-2.5 16-5.5V24"></path>
                        <path d="M16 37c0 3 7.2 5.5 16 5.5s16-2.5 16-5.5"></path>
                        <rect x="82" y="18" width="38" height="44" rx="4" fill="rgba(240,211,162,0.04)"></rect>
                        <line x1="90" y1="30" x2="112" y2="30"></line>
                        <line x1="90" y1="39" x2="112" y2="39"></line>
                        <line x1="90" y1="48" x2="106" y2="48"></line>
                        <rect x="154" y="18" width="44" height="44" rx="4" fill="rgba(217,119,87,0.06)"></rect>
                        <line x1="162" y1="29" x2="190" y2="29"></line>
                        <line x1="162" y1="39" x2="190" y2="39"></line>
                        <line x1="162" y1="49" x2="190" y2="49"></line>
                    </g>
                    <path class="ofl-100k-pulse-dash" d="M48 39h32M120 39h32" stroke="#df825f" stroke-width="1.25"></path>
                    <path d="M16 132 C 50 130, 82 118, 126 84" stroke="#df825f" stroke-width="1.8" stroke-linecap="round"></path>
                    <path d="M16 132 L 126 132" stroke="rgba(240,211,162,0.22)" stroke-width="0.9"></path>
                    <circle cx="126" cy="84" r="3" fill="#fae2b8"></circle>
                    <text x="142" y="114" fill="#e6926c" font-family="DM Sans, sans-serif" font-size="22" font-weight="600">45ms</text>
                    <text x="142" y="129" fill="rgba(245,241,232,0.52)" font-family="JetBrains Mono, monospace" font-size="8.5">parsing latency</text>
                </svg>
            `;
        }
        if (idx === 1) {
            // Vinayak: Route network graph + +25% accuracy curve
            return `
                <svg viewBox="0 0 220 154" fill="none" aria-hidden="true">
                    <g stroke="rgba(240,211,162,0.28)" stroke-width="0.9">
                        <line x1="22" y1="26" x2="72" y2="54"></line>
                        <line x1="72" y1="54" x2="128" y2="24"></line>
                        <line x1="128" y1="24" x2="188" y2="44"></line>
                        <line x1="22" y1="68" x2="72" y2="54"></line>
                        <line x1="72" y1="54" x2="146" y2="66"></line>
                        <line x1="146" y1="66" x2="188" y2="44"></line>
                    </g>
                    <path class="ofl-100k-pulse-dash" d="M22 26 L72 54 L128 24 L188 44" stroke="#df825f" stroke-width="1.3"></path>
                    <circle cx="22" cy="26" r="3.2" fill="#df825f"></circle>
                    <circle cx="72" cy="54" r="3.5" fill="#fae2b8"></circle>
                    <circle cx="128" cy="24" r="3.2" fill="#df825f"></circle>
                    <circle cx="188" cy="44" r="3.5" fill="#fae2b8"></circle>
                    <circle cx="22" cy="68" r="2.4" fill="rgba(240,211,162,0.5)"></circle>
                    <circle cx="146" cy="66" r="2.4" fill="rgba(240,211,162,0.5)"></circle>
                    <path d="M18 134 L46 118 L72 126 L104 106 L128 112" stroke="#df825f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M18 140 L46 128 L72 134 L104 118 L128 122" stroke="rgba(240,211,162,0.45)" stroke-width="1.1"></path>
                    <text x="140" y="118" fill="#e6926c" font-family="DM Sans, sans-serif" font-size="22" font-weight="600">+25%</text>
                    <text x="140" y="133" fill="rgba(245,241,232,0.52)" font-family="JetBrains Mono, monospace" font-size="8.5">Accuracy</text>
                </svg>
            `;
        }
        if (idx === 2) {
            // Logistics Vision AI: Isometric 3D wireframe carton + neural bounding frame
            return `
                <svg viewBox="0 0 220 154" fill="none" aria-hidden="true">
                    <g stroke="rgba(240,211,162,0.68)" stroke-width="1.15" stroke-linejoin="round">
                        <polygon points="108,24 160,48 108,72 56,48" fill="rgba(240,211,162,0.05)"></polygon>
                        <polygon points="56,48 108,72 108,124 56,100" fill="rgba(240,211,162,0.03)"></polygon>
                        <polygon points="160,48 108,72 108,124 160,100" fill="rgba(217,119,87,0.05)"></polygon>
                        <line x1="82" y1="36" x2="134" y2="60" stroke-dasharray="3 3" stroke="#df825f"></line>
                        <line x1="82" y1="60" x2="82" y2="112" stroke-opacity="0.45"></line>
                        <line x1="134" y1="60" x2="134" y2="112" stroke-opacity="0.45"></line>
                    </g>
                    <path d="M44 36V22h14M172 36V22h-14M44 114v14h14M172 114v14h-14" stroke="#df825f" stroke-width="1.35"></path>
                    <circle cx="108" cy="72" r="3" fill="#fae2b8"></circle>
                    <text x="148" y="138" fill="rgba(245,241,232,0.56)" font-family="JetBrains Mono, monospace" font-size="8.2">Neural Inference</text>
                </svg>
            `;
        }
        // Cited Semantic Retrieval: 3D Vector Embedding Cube + Sub-30ms Curve
        return `
            <svg viewBox="0 0 220 154" fill="none" aria-hidden="true">
                <g stroke="rgba(240,211,162,0.52)" stroke-width="1.05">
                    <polygon points="116,18 164,40 116,62 68,40" fill="rgba(240,211,162,0.04)"></polygon>
                    <polygon points="68,40 116,62 116,106 68,84"></polygon>
                    <polygon points="164,40 116,62 116,106 164,84"></polygon>
                    <line x1="116" y1="18" x2="116" y2="106" stroke-dasharray="2.5 2.5" stroke-opacity="0.4"></line>
                </g>
                <path class="ofl-100k-pulse-dash" d="M88 54 L116 42 L140 68 L112 82 Z" stroke="#df825f" stroke-width="1.3"></path>
                <circle cx="116" cy="42" r="2.8" fill="#fae2b8"></circle>
                <circle cx="140" cy="68" r="2.8" fill="#df825f"></circle>
                <path d="M18 134 C 58 132, 92 114, 134 128 C 162 136, 184 118, 204 102" stroke="#df825f" stroke-width="1.5" stroke-linecap="round"></path>
                <text x="14" y="24" fill="rgba(245,241,232,0.52)" font-family="JetBrains Mono, monospace" font-size="8">Vector Space</text>
                <text x="146" y="24" fill="#fae2b8" font-family="JetBrains Mono, monospace" font-size="8">Sub-30ms</text>
            </svg>
        `;
    }

    function mountHeroPendant() {
        const hero = document.querySelector('header#home.hero');
        const dial = document.getElementById('hero-profile-container');
        if (!hero || !dial || hero.dataset.ofl100kHero === '1') return;
        hero.dataset.ofl100kHero = '1';

        const lightLayer = document.createElement('div');
        lightLayer.className = 'ofl-pendant-light-layer';
        lightLayer.setAttribute('aria-hidden', 'true');
        lightLayer.innerHTML = `
            <div class="ofl-pendant-wall-pool"></div>
            <div class="ofl-pendant-cone"></div>
            <div class="ofl-pendant-bulb-glow"></div>
        `;
        hero.insertBefore(lightLayer, hero.firstChild);

        const rig = document.createElement('div');
        rig.id = 'ofl-pendant-rig';
        rig.className = 'ofl-pendant-rig';
        rig.setAttribute('aria-hidden', 'true');
        rig.innerHTML = `<img src="assets/images/hero-pendant-lamp.webp" alt="" class="ofl-pendant-img" width="360" height="644" decoding="async" fetchpriority="high">`;
        hero.insertBefore(rig, lightLayer.nextSibling);

        const cursorShadow = document.createElement('div');
        cursorShadow.id = 'ofl-pendant-cursor-shadow';
        cursorShadow.className = 'ofl-pendant-cursor-shadow';
        cursorShadow.setAttribute('aria-hidden', 'true');
        hero.appendChild(cursorShadow);

        const bezelSheen = document.createElement('div');
        bezelSheen.id = 'ofl-pendant-bezel-sheen';
        bezelSheen.className = 'ofl-pendant-bezel-sheen';
        bezelSheen.setAttribute('aria-hidden', 'true');
        dial.appendChild(bezelSheen);

        const telemetryBar = document.createElement('div');
        telemetryBar.className = 'ofl-hero-telemetry-bar';
        telemetryBar.setAttribute('aria-label', 'Studio delivery specifications');
        telemetryBar.innerHTML = `
            <span>4+ HRS US ET OVERLAP</span>
            <span class="ofl-ht-dot" aria-hidden="true"></span>
            <span>400X PDF ENGINE</span>
            <span class="ofl-ht-dot" aria-hidden="true"></span>
            <span>&lt;30MS LOCAL AI</span>
            <span class="ofl-ht-dot" aria-hidden="true"></span>
            <span>100% IP HANDOFF</span>
        `;
        hero.appendChild(telemetryBar);

        let lampX = 0;
        let lampBulbY = 220;

        function syncPendantGeometry() {
            const heroRect = hero.getBoundingClientRect();
            const dialRect = dial.getBoundingClientRect();
            if (!heroRect.width || !dialRect.width) return;

            const dialCenterX = (dialRect.left - heroRect.left) + dialRect.width * 0.5;
            const dialTopY = dialRect.top - heroRect.top;
            const clearance = Math.max(38, Math.min(62, dialRect.height * 0.11));
            const rigH = Math.max(115, Math.min(275, dialTopY - clearance));

            lampX = dialCenterX;
            lampBulbY = rigH - 10;

            hero.style.setProperty('--pendant-x', `${dialCenterX.toFixed(1)}px`);
            hero.style.setProperty('--pendant-rig-h', `${rigH.toFixed(1)}px`);
            hero.style.setProperty('--pendant-bulb-y', `${lampBulbY.toFixed(1)}px`);
            hero.style.setProperty('--pendant-pool-w', `${(dialRect.width * 1.65).toFixed(0)}px`);
            hero.style.setProperty('--pendant-pool-h', `${(dialRect.height * 1.48).toFixed(0)}px`);
            hero.style.setProperty('--pendant-cone-w', `${(dialRect.width * 1.44).toFixed(0)}px`);
            hero.style.setProperty('--pendant-cone-h', `${(dialRect.height * 1.24).toFixed(0)}px`);
        }

        syncPendantGeometry();
        window.addEventListener('resize', syncPendantGeometry, { passive: true });
        setTimeout(syncPendantGeometry, 240);
        setTimeout(syncPendantGeometry, 800);

        if (!prefersReducedMotion) {
            let swayTarget = 0;
            let swayCur = 0;
            let rafRunning = false;

            function stepSway() {
                swayCur += (swayTarget - swayCur) * 0.10;
                hero.style.setProperty('--pendant-sway', `${swayCur.toFixed(2)}deg`);
                if (Math.abs(swayTarget - swayCur) > 0.015) {
                    requestAnimationFrame(stepSway);
                } else {
                    rafRunning = false;
                }
            }

            hero.addEventListener('pointermove', (e) => {
                if (e.pointerType === 'touch') return;
                const heroRect = hero.getBoundingClientRect();
                const px = e.clientX - heroRect.left;
                const py = e.clientY - heroRect.top;

                const dx = px - lampX;
                const dy = Math.max(40, py - lampBulbY);
                const normX = Math.max(-1, Math.min(1, dx / Math.max(240, heroRect.width * 0.42)));
                swayTarget = -normX * 2.2;
                if (!rafRunning) {
                    rafRunning = true;
                    requestAnimationFrame(stepSway);
                }

                // Project cursor shadow along the ray from the hanging pendant bulb
                const rayLen = Math.hypot(dx, dy) || 1;
                const shadowOffset = Math.min(82, Math.max(22, rayLen * 0.16));
                const sx = px + (dx / rayLen) * shadowOffset;
                const sy = py + (dy / rayLen) * shadowOffset;
                const stretch = Math.min(1.85, 1.08 + rayLen / 620);
                const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

                cursorShadow.style.opacity = '0.85';
                cursorShadow.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg) scale(${stretch.toFixed(2)}, 0.84)`;

                // Subtle brass bezel highlight tracking + 3D dial shadow shift
                const sheenDeg = -18 + normX * 26;
                dial.style.setProperty('--bezel-sheen-angle', `${sheenDeg.toFixed(1)}deg`);
                dial.style.setProperty('--dial-shadow-x', `${(22 - normX * 14).toFixed(1)}px`);
                dial.style.setProperty('--dial-shadow-y', `${(38 + Math.min(10, dy / 90)).toFixed(1)}px`);
            }, { passive: true });

            hero.addEventListener('pointerleave', () => {
                cursorShadow.style.opacity = '0';
                swayTarget = 0;
                dial.style.setProperty('--bezel-sheen-angle', '-18deg');
                dial.style.setProperty('--dial-shadow-x', '22px');
                dial.style.setProperty('--dial-shadow-y', '38px');
                if (!rafRunning) {
                    rafRunning = true;
                    requestAnimationFrame(stepSway);
                }
            }, { passive: true });
        }
    }

    function upgradeBenchmarks() {
        const sec = document.getElementById('benchmarks');
        if (!sec || sec.dataset.ofl100kBench === '1') return;
        sec.dataset.ofl100kBench = '1';

        const heading = sec.querySelector('.pinned-heading');
        if (heading) {
            heading.innerHTML = `
                <h2 class="ofl-100k-sec-title">01 / MEASURED RESULTS</h2>
                <span class="ofl-100k-sec-sub">PRODUCTION BENCHMARKS &amp; AUDITED PERFORMANCE</span>
            `;
        }

        const specs = [
            { code: '[ BENCH_01 // PDF EXTRACTION ]', stat: '400x', title: 'Faster PDF Processing', kind: 'burst', meta: '44.1 kHz · SIG_01' },
            { code: '[ BENCH_02 // SEMANTIC SEARCH ]', stat: '&lt;30ms', title: 'Local AI Search', kind: 'bars', meta: 'TELEM_02 // LOCAL THRESHOLD' },
            { code: '[ BENCH_03 // ROUTE LOGISTICS ]', stat: '+25%', title: 'Fleet Utilization', kind: 'curve', meta: 'SIG_03 // 50K+ SHIPMENTS' },
            { code: '[ BENCH_04 // COMPUTER VISION ]', stat: '-40%', title: 'Counting Error', kind: 'sine', meta: 'TELEM_04 // VARIANCE -40%' }
        ];

        const cards = sec.querySelectorAll('.about-card');
        cards.forEach((card, i) => {
            const spec = specs[i];
            if (!spec) return;
            const p = card.querySelector('p');
            const descText = p ? p.innerHTML : '';
            card.innerHTML = `
                ${makeScrewsHTML()}
                <div>
                    <span class="ofl-100k-bench-code">${spec.code}</span>
                    <span class="ofl-100k-bench-stat">${spec.stat}</span>
                    <h3>${spec.title}</h3>
                    <p>${descText}</p>
                </div>
                ${buildOscilloscopeSVG(spec.kind, spec.meta)}
            `;
        });
    }

    function upgradeCorePillars() {
        const sec = document.getElementById('pillars');
        if (!sec || sec.dataset.ofl100kPillars === '1') return;
        sec.dataset.ofl100kPillars = '1';

        const heading = sec.querySelector('.pinned-heading');
        if (heading) {
            heading.innerHTML = `
                <h2 class="ofl-100k-sec-title">02 / CORE PILLARS</h2>
                <span class="ofl-100k-sec-sub">DETERMINISTIC SYSTEMS BUILT FOR ENTERPRISE SCALE</span>
            `;
        }

        const scopeKinds = [
            { kind: 'burst', meta: '44.1 kHz · SIG_01' },
            { kind: 'bars', meta: '240MS · TELEM_02' },
            { kind: 'curve', meta: '98.2% · SIG_03' },
            { kind: 'sine', meta: '0.012S · TELEM_04' }
        ];

        const cards = sec.querySelectorAll('.timeline-content.exec-card');
        cards.forEach((card, i) => {
            const idxEl = card.querySelector('.ofl-split-idx');
            const lblEl = card.querySelector('.ofl-split-lbl');
            const titleEl = card.querySelector('.exec-company');
            const yearEl = card.querySelector('.exec-year');
            const descEl = card.querySelector('.exec-desc');
            const tagsEl = card.querySelector('.exec-tags');

            const idxTxt = idxEl ? idxEl.textContent.trim() : `0${i + 1}`;
            const lblTxt = lblEl ? lblEl.textContent.trim() : 'CORE ENGINEERING';
            const titleTxt = titleEl ? titleEl.textContent.trim() : '';
            const metricTxt = yearEl ? yearEl.textContent.trim() : '';
            const descTxt = descEl ? descEl.textContent.trim() : '';
            const tagsHTML = tagsEl ? tagsEl.innerHTML : '';
            const sc = scopeKinds[i % scopeKinds.length];

            card.innerHTML = `
                ${makeScrewsHTML()}
                <div class="ofl-100k-pillar-left">
                    <div class="ofl-100k-pillar-meta">
                        <span>[ ${idxTxt} // ${lblTxt} ]</span>
                        <span aria-hidden="true">·</span>
                        <span class="ofl-100k-pillar-metric">${metricTxt}</span>
                    </div>
                    <div class="ofl-100k-pillar-body">
                        <h3 class="exec-company">${titleTxt}</h3>
                        <p class="exec-desc">${descTxt}</p>
                    </div>
                    <div class="exec-tags">${tagsHTML}</div>
                </div>
                <div class="ofl-100k-pillar-scope">
                    ${buildOscilloscopeSVG(sc.kind, sc.meta)}
                </div>
            `;
        });
    }

    function upgradeShippedSystems() {
        const sec = document.getElementById('projects');
        if (!sec || sec.dataset.ofl100kSys === '1') return;
        sec.dataset.ofl100kSys = '1';

        const heading = sec.querySelector('.pinned-heading');
        if (heading && !heading.querySelector('.ofl-pinned-sub')) {
            const sub = document.createElement('p');
            sub.className = 'ofl-pinned-sub';
            sub.textContent = '// PRODUCTION ARCHITECTURE LEDGER · 04 SYSTEMS';
            heading.appendChild(sub);
        }

        const cards = sec.querySelectorAll('#projects-container > .about-card');
        cards.forEach((card, i) => {
            const top = card.querySelector('.project-card-top');
            if (!top || top.querySelector('.ofl-100k-sys-split')) return;

            const split = document.createElement('div');
            split.className = 'ofl-100k-sys-split';

            const copyCol = document.createElement('div');
            while (top.firstChild) {
                copyCol.appendChild(top.firstChild);
            }

            const diagCol = document.createElement('div');
            diagCol.className = 'ofl-100k-sys-diagram';
            diagCol.innerHTML = buildSystemWireframeSVG(i % 4);

            split.appendChild(copyCol);
            split.appendChild(diagCol);
            top.appendChild(split);
        });
    }

    function upgradeEngagementTiers() {
        const sec = document.getElementById('engagements');
        if (!sec || sec.dataset.ofl100kTiers === '1') return;
        sec.dataset.ofl100kTiers = '1';

        const heading = sec.querySelector('.pinned-heading');
        if (heading && !heading.querySelector('.ofl-pinned-sub')) {
            const sub = document.createElement('p');
            sub.className = 'ofl-pinned-sub';
            sub.textContent = '// ENGAGEMENT FRAMEWORKS · 03 TIERS';
            heading.appendChild(sub);
        }

        const tierSpecs = [
            { code: 'TIER_01 · DISCOVERY', right: '01', name: '20-Min Fit Call', price: 'FREE', popular: false, btn: 'Book 20-Min Fit Call ↗' },
            { code: 'TIER_02 · POPULAR', right: '', name: '3–7 Day Fixed Sprint', price: '$750–$1,800', popular: true, btn: 'Scope a 3–7 Day Sprint ↗' },
            { code: 'TIER_03 · FULL BUILD', right: '03', name: '2–4 Week Production Build', price: '$2,500–$6,000', popular: false, btn: 'Discuss Production Build ↗' }
        ];

        const cards = sec.querySelectorAll('.about-card');
        cards.forEach((card, i) => {
            const spec = tierSpecs[i];
            if (!spec) return;
            if (spec.popular) card.classList.add('ofl-100k-tier--popular');

            const p = card.querySelector('p');
            const descHTML = p ? p.innerHTML : '';
            const btn = card.querySelector('a.btn');
            const btnHref = btn ? btn.getAttribute('href') : '#contact';
            const btnCls = spec.popular ? 'btn primary' : 'btn secondary';

            card.innerHTML = `
                <div>
                    <div class="ofl-100k-tier-top">
                        <span>${spec.code}</span>
                        ${spec.popular ? '<span class="ofl-100k-tier-dot" aria-hidden="true"></span>' : `<span>${spec.right}</span>`}
                    </div>
                    <div class="ofl-100k-tier-head">
                        <h3 class="ofl-100k-tier-name">${spec.name}</h3>
                        <span class="ofl-100k-tier-price">${spec.price}</span>
                    </div>
                    <p>${descHTML}</p>
                </div>
                <a href="${btnHref}" class="${btnCls}">${spec.btn}</a>
            `;
        });
    }

    function boot() {
        mountHeroPendant();
        upgradeBenchmarks();
        upgradeCorePillars();
        upgradeShippedSystems();
        upgradeEngagementTiers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 50));
    } else {
        setTimeout(boot, 50);
    }
})();
