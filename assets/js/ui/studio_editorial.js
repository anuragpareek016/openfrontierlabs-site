/* ==========================================================================
   OPENFRONTIER LABS — EDITORIAL STUDIO CONTROLLER (ANTHROPIC × WISPR)
   Orchestrates Serif + Italic hero & section typography, [Cream | Obsidian]
   navbar switcher, Principles Manifesto, Interactive Workflow Bento, Field
   Notes & System Card Reading Modal, Spec Matrix, and Editorial Colophon Footer.
   ========================================================================== */

(function () {
    const KEY = 'studio-theme-preference';
    const saved = localStorage.getItem(KEY) || 'dark';
    if (saved === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const KEY = 'studio-theme-preference';
    const data = window.OFLEditorialData || {};

    // 1. Replace typing-text / identity block with Anthropic × Wispr Editorial Serif header
    const identityEl = document.getElementById('hero-identity') || document.getElementById('typing-text');
    if (identityEl) {
        const editorialHeader = document.createElement('div');
        editorialHeader.className = 'editorial-hero-header';
        editorialHeader.innerHTML = `
            <span class="editorial-eyebrow"><span class="editorial-eyebrow-dot" aria-hidden="true"></span> OPENFRONTIER LABS · APPLIED AI &amp; DATA STUDIO</span>
            <h1 class="editorial-hero-title">
                Manual Work Ends<br><em>In 7 Days.</em>
            </h1>
        `;
        identityEl.parentNode.replaceChild(editorialHeader, identityEl);
    }

    // 2. Apply punchy pattern-interrupt titles to sections
    const sectionTitles = {
        '#benchmarks .section-title': 'Proof, <em>Not Claims</em>',
        '#pillars .section-title': 'How We <em>Fix It</em>',
        '#projects .section-title': 'Shipped <em>Systems</em>',
        '#engagements .section-title': 'Start <em>Risk-Free</em>',
        '#skills .section-title': 'Core <em>Stack</em>',
        '#founder .section-title': 'Engineering <em>Lead</em>',
        '#contact .section-title': 'Book <em>Audit</em>'
    };
    Object.entries(sectionTitles).forEach(([sel, html]) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = html;
    });

    // 3. Inject Wispr-style [Cream | Obsidian] navbar mode pill synced with #theme-toggle-btn
    const logoContainer = document.querySelector('.navbar .logo-container');
    if (logoContainer) {
        const switcher = document.createElement('div');
        switcher.className = 'studio-ed-switcher';
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Color theme switcher');
        switcher.innerHTML = `
            <button type="button" class="studio-ed-tab" data-mode="light">Chalk</button>
            <button type="button" class="studio-ed-tab" data-mode="dark">Obsidian</button>
        `;
        logoContainer.appendChild(switcher);

        const syncTabs = () => {
            const isLight = document.body.classList.contains('light-mode');
            switcher.querySelectorAll('.studio-ed-tab').forEach((btn) => {
                const match = (btn.dataset.mode === 'light' && isLight) || (btn.dataset.mode === 'dark' && !isLight);
                btn.classList.toggle('is-active', match);
            });
            localStorage.setItem(KEY, isLight ? 'light' : 'dark');
            if (window.updateGridTheme) window.updateGridTheme();
        };

        switcher.addEventListener('click', (e) => {
            const btn = e.target.closest('.studio-ed-tab');
            if (!btn) return;
            const wantLight = btn.dataset.mode === 'light';
            if (wantLight) {
                document.body.classList.add('light-mode');
            } else {
                document.body.classList.remove('light-mode');
            }
            syncTabs();
        });

        const obs = new MutationObserver(syncTabs);
        obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        syncTabs();
    }

    // 4. Shared Anthropic Reading Drawer Modal for Field Notes & Shipped System Cards
    const modal = document.createElement('div');
    modal.id = 'ofl-editorial-modal';
    modal.className = 'ofl-ed-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
        <div class="ofl-ed-modal-backdrop" data-close="1"></div>
        <article class="ofl-ed-modal-sheet">
            <header class="ofl-ed-modal-top">
                <span class="ofl-ed-modal-kicker" id="ofl-m-kicker"></span>
                <button type="button" class="ofl-ed-modal-close" aria-label="Close case study" data-close="1">&times;</button>
            </header>
            <h2 class="ofl-ed-modal-title" id="ofl-m-title"></h2>
            <p class="ofl-ed-modal-lead" id="ofl-m-lead"></p>
            <div class="ofl-ed-modal-metrics" id="ofl-m-metrics"></div>
            <div class="ofl-ed-modal-body" id="ofl-m-body"></div>
            <div class="ofl-ed-modal-actions" id="ofl-m-actions"></div>
        </article>
    `;
    document.body.appendChild(modal);

    function openEditorialModal(cfg) {
        document.getElementById('ofl-m-kicker').textContent = cfg.kicker || '';
        document.getElementById('ofl-m-title').textContent = cfg.title || '';
        document.getElementById('ofl-m-lead').textContent = cfg.lead || '';

        const metricsEl = document.getElementById('ofl-m-metrics');
        metricsEl.innerHTML = (cfg.metrics || [])
            .map((m) => `<span class="ofl-ed-metric-pill">${m}</span>`)
            .join('');

        const bodyEl = document.getElementById('ofl-m-body');
        bodyEl.innerHTML = `
            ${cfg.problem ? `<div class="ofl-ed-modal-block"><h4>Bottleneck</h4><p>${cfg.problem}</p></div>` : ''}
            ${cfg.points && cfg.points.length ? `<div class="ofl-ed-modal-block"><h4>Architecture &amp; Execution</h4><ul>${cfg.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>` : ''}
        `;

        const actionsEl = document.getElementById('ofl-m-actions');
        const links = [];
        if (cfg.track) {
            links.push(`<button type="button" class="ofl-ed-btn ofl-ed-btn-primary ofl-ed-scope-btn" data-track="${cfg.track}">Build Something Similar →</button>`);
        }
        if (cfg.repo) {
            links.push(`<a href="${cfg.repo}" target="_blank" rel="noopener noreferrer" class="ofl-ed-btn ofl-ed-btn-secondary"><i class="fa-brands fa-github"></i> View Repository</a>`);
        }
        if (cfg.demo) {
            links.push(`<a href="${cfg.demo}" target="_blank" rel="noopener noreferrer" class="ofl-ed-btn ofl-ed-btn-secondary">Live System ↗</a>`);
        }
        actionsEl.innerHTML = links.join('');

        const scopeBtn = actionsEl.querySelector('.ofl-ed-scope-btn');
        if (scopeBtn) {
            scopeBtn.addEventListener('click', () => {
                closeEditorialModal();
                if (cfg.scopeUrl && !document.getElementById('contact')) {
                    window.location.href = cfg.scopeUrl;
                    return;
                }
                const sel = document.getElementById('track');
                if (sel && cfg.track) sel.value = cfg.track;
                const contact = document.getElementById('contact');
                if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    window.OFLOpenModal = openEditorialModal;

    function closeEditorialModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close="1"]')) closeEditorialModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeEditorialModal();
    });

    // 5. Inject Anthropic "Engineering Principles" section + Spot Illustration after #benchmarks
    const benchmarksSec = document.getElementById('benchmarks');
    if (benchmarksSec && data.PRINCIPLES && data.SPOT_ART) {
        const principlesSec = document.createElement('section');
        principlesSec.id = 'principles';
        principlesSec.className = 'section ofl-editorial-section';
        principlesSec.innerHTML = `
            <div class="container">
                <div class="pinned-section-wrapper">
                    <div class="pinned-heading ofl-principles-aside">
                        <h2 class="section-title">Our <em>Principles</em></h2>
                        <div class="ofl-spot-wrap">${data.SPOT_ART.principles}</div>
                    </div>
                    <div class="section-content">
                        <div class="ofl-principles-list">
                            ${data.PRINCIPLES.map((p) => `
                                <div class="ofl-principle-row">
                                    <span class="ofl-principle-num">${p.num}</span>
                                    <div class="ofl-principle-copy">
                                        <h3>${p.title}</h3>
                                        <p>${p.desc}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        benchmarksSec.parentNode.insertBefore(principlesSec, benchmarksSec.nextSibling);
    }

    // 6. Inject Interactive "Before <-> After X-Ray Drag Slider" + "Field Notes" after #pillars
    const pillarsSec = document.getElementById('pillars');
    if (pillarsSec && data.FIELD_NOTES && data.SPOT_ART) {
        const workflowSec = document.createElement('section');
        workflowSec.id = 'workflow';
        workflowSec.className = 'section ofl-editorial-section';
        const xrayCases = {
            fintura: {
                kicker: 'DRAG TO X-RAY · FINTURA ENGINE',
                title: 'Chaos in. <em>45ms ledger out.</em>',
                beforeTag: 'BEFORE · FRAGILE OCR',
                beforeStat: '11.4s / page · Sign flips',
                beforeLines: [
                    '• Vision LLM hallucinated -$420.50 debit as +$420.50',
                    '• Unindexed regex breaks on 3rd bank PDF format',
                    '• App-level WHERE org_id = ? risk of tenant bleed'
                ],
                afterTag: 'AFTER · OPENFRONTIER',
                afterStat: '45ms P95 · 400x faster',
                afterLines: [
                    '• Vectorized Pandas column coordinates + clean OCR fallback',
                    '• assert round(debits, 2) == round(credits, 2)',
                    '• PostgreSQL RLS tenant isolation enforced inside DB'
                ]
            },
            sql: {
                kicker: 'DRAG TO X-RAY · VINAYAK 50K+ ROWS',
                title: 'From Friday CSVs <em>to live KPI telemetry.</em>',
                beforeTag: 'BEFORE · SEQ SCAN & SHEETS',
                beforeStat: '1,840 ms · Manual merges',
                beforeLines: [
                    '• Seq Scan over 50,400 unindexed dispatch rows',
                    '• Manual VLOOKUP across 6 regional sheets every week',
                    '• Route fuel projections off by ±25%'
                ],
                afterTag: 'AFTER · OPENFRONTIER',
                afterStat: '18 ms CTE · +25% accuracy',
                afterLines: [
                    '• Indexed PostgreSQL materialized CTE star schema',
                    '• Statsmodels ARIMA/SARIMA forecast (-15% fuel est.)',
                    '• Zero-refresh Power BI DAX & Tableau LOD scorecards'
                ]
            }
        };

        let activeXray = 'fintura';
        let xrayPos = 50;

        workflowSec.innerHTML = `
            <div class="container">
                <div class="ofl-bento-card ofl-xray-card">
                    <div class="ofl-xray-header">
                        <div>
                            <span class="ofl-bento-kicker" id="ofl-xray-kicker">${xrayCases.fintura.kicker}</span>
                            <h2 class="ofl-bento-title" id="ofl-xray-title">${xrayCases.fintura.title}</h2>
                        </div>
                        <div class="ofl-bento-tabs" role="tablist" aria-label="Choose X-Ray benchmark">
                            <button type="button" class="ofl-bento-tab is-active" data-xray="fintura">Fintura · PDF</button>
                            <button type="button" class="ofl-bento-tab" data-xray="sql">Vinayak · 50K SQL</button>
                        </div>
                    </div>
                    <div class="ofl-xray-stage" id="ofl-xray-stage" style="--xray-pos: 50%; --before-vis: 0.87; --after-vis: 0.90;">
                        <div class="ofl-xray-curtain" aria-hidden="true"></div>
                        <div class="ofl-xray-grid">
                            <div class="ofl-xray-layer ofl-xray-layer--before" aria-label="Before state">
                                <div class="ofl-xray-layer-top">
                                    <span class="ofl-xray-pill ofl-xray-pill--before">${xrayCases.fintura.beforeTag}</span>
                                    <span class="ofl-xray-stat ofl-xray-stat--before">${xrayCases.fintura.beforeStat}</span>
                                </div>
                                <ul class="ofl-xray-list">${xrayCases.fintura.beforeLines.map((l) => `<li>${l}</li>`).join('')}</ul>
                            </div>
                            <div class="ofl-xray-layer ofl-xray-layer--after" aria-label="Shipped state">
                                <div class="ofl-xray-layer-top">
                                    <span class="ofl-xray-pill ofl-xray-pill--after">${xrayCases.fintura.afterTag}</span>
                                    <span class="ofl-xray-stat">${xrayCases.fintura.afterStat}</span>
                                </div>
                                <ul class="ofl-xray-list">${xrayCases.fintura.afterLines.map((l) => `<li>${l}</li>`).join('')}</ul>
                            </div>
                        </div>
                        <div class="ofl-xray-track" aria-hidden="true"></div>
                        <div class="ofl-xray-divider" aria-hidden="true">
                            <span class="ofl-xray-handle">↔ X-RAY</span>
                        </div>
                        <input type="range" id="ofl-xray-range" class="ofl-xray-range" min="14" max="86" value="50" aria-label="Slide to compare before and after engineering output">
                    </div>
                </div>
            </div>
        `;
        pillarsSec.parentNode.insertBefore(workflowSec, pillarsSec.nextSibling);

        function updateXrayContent(key) {
            const c = xrayCases[key];
            if (!c) return;
            activeXray = key;
            const kickerEl = workflowSec.querySelector('#ofl-xray-kicker');
            const titleEl = workflowSec.querySelector('#ofl-xray-title');
            const afterEl = workflowSec.querySelector('.ofl-xray-layer--after');
            const beforeEl = workflowSec.querySelector('.ofl-xray-layer--before');
            if (kickerEl) kickerEl.textContent = c.kicker;
            if (titleEl) titleEl.innerHTML = c.title;
            if (afterEl) {
                afterEl.innerHTML = `
                    <div class="ofl-xray-layer-top">
                        <span class="ofl-xray-pill ofl-xray-pill--after">${c.afterTag}</span>
                        <span class="ofl-xray-stat">${c.afterStat}</span>
                    </div>
                    <ul class="ofl-xray-list">${c.afterLines.map((l) => `<li>${l}</li>`).join('')}</ul>
                `;
            }
            if (beforeEl) {
                beforeEl.innerHTML = `
                    <div class="ofl-xray-layer-top">
                        <span class="ofl-xray-pill ofl-xray-pill--before">${c.beforeTag}</span>
                        <span class="ofl-xray-stat ofl-xray-stat--before">${c.beforeStat}</span>
                    </div>
                    <ul class="ofl-xray-list">${c.beforeLines.map((l) => `<li>${l}</li>`).join('')}</ul>
                `;
            }
        }

        const xrayRange = workflowSec.querySelector('#ofl-xray-range');
        const xrayStage = workflowSec.querySelector('#ofl-xray-stage');
        if (xrayRange && xrayStage) {
            const setPos = (v) => {
                xrayPos = Math.max(14, Math.min(86, Number(v) || 50));
                const beforeVis = Math.max(0.45, Math.min(1, 0.56 + (xrayPos - 14) / 115));
                const afterVis = Math.max(0.45, Math.min(1, 0.56 + (86 - xrayPos) / 115));
                xrayStage.style.setProperty('--xray-pos', `${xrayPos}%`);
                xrayStage.style.setProperty('--before-vis', beforeVis.toFixed(2));
                xrayStage.style.setProperty('--after-vis', afterVis.toFixed(2));
            };
            xrayRange.addEventListener('input', (e) => setPos(e.target.value));
        }

        workflowSec.querySelectorAll('.ofl-bento-tab').forEach((tab) => {
            tab.addEventListener('click', () => {
                workflowSec.querySelectorAll('.ofl-bento-tab').forEach((t) => t.classList.remove('is-active'));
                tab.classList.add('is-active');
                updateXrayContent(tab.dataset.xray);
            });
        });

        const notesSec = document.createElement('section');
        notesSec.id = 'notes';
        notesSec.className = 'section ofl-editorial-section';
        notesSec.innerHTML = `
            <div class="container">
                <div class="pinned-section-wrapper">
                    <div class="pinned-heading">
                        <h2 class="section-title">Field <em>Notes</em></h2>
                    </div>
                    <div class="section-content">
                        <div class="ofl-notes-list">
                            ${data.FIELD_NOTES.map((n, idx) => `
                                <article class="ofl-note-row" role="button" tabindex="0" data-note-idx="${idx}">
                                    <div class="ofl-note-head">
                                        <span class="ofl-note-code">${n.code}</span>
                                        <span class="ofl-note-meta">${n.meta}</span>
                                    </div>
                                    <h3 class="ofl-note-title">${n.title}</h3>
                                    <p class="ofl-note-summary">${n.summary}</p>
                                    <span class="ofl-note-read">Read Dispatch →</span>
                                </article>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        workflowSec.parentNode.insertBefore(notesSec, workflowSec.nextSibling);

        notesSec.querySelectorAll('.ofl-note-row').forEach((row) => {
            const openNote = () => {
                const note = data.FIELD_NOTES[Number(row.dataset.noteIdx)];
                if (!note) return;
                openEditorialModal({
                    kicker: note.code,
                    title: note.title,
                    lead: note.summary,
                    metrics: note.metrics,
                    problem: note.problem,
                    points: note.architecture,
                    track: note.track,
                    repo: note.repo,
                    demo: note.demo
                });
            };
            row.addEventListener('click', openNote);
            row.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openNote();
                }
            });
        });
    }

    // 7. Pastel asymmetric cards + clickable System Card drawer + scroll glide on #projects
    const PALETTE_CLASSES = [
        'wispr-apricot',
        'wispr-coral',
        'wispr-lavender',
        'wispr-mint',
        'wispr-sand',
        'wispr-sky'
    ];
    const cards = Array.from(document.querySelectorAll('#projects-container > div'));
    const sysData = typeof projectsData !== 'undefined' ? projectsData : [];
    cards.forEach((card, i) => {
        card.classList.add(PALETTE_CLASSES[i % PALETTE_CLASSES.length], 'ofl-system-card');
        const bottom = card.querySelector('.project-card-bottom');
        if (bottom) {
            const inspectCue = document.createElement('span');
            inspectCue.className = 'ofl-system-cue';
            inspectCue.textContent = 'System Card ↗';
            bottom.appendChild(inspectCue);
        }
        const proj = sysData[i];
        if (proj) {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            const openProject = (e) => {
                if (e.target.closest('a.project-corner-repo')) return;
                openEditorialModal({
                    kicker: `SYSTEM CARD // ${(proj.stack || []).slice(0, 2).join(' · ').toUpperCase()}`,
                    title: proj.title,
                    lead: proj.desc,
                    metrics: (proj.stack || []).map((t) => `#${t}`),
                    points: [
                        `Engineered & tested by OpenFrontier Labs for reproducible production deployment.`,
                        `Primary stack: ${(proj.stack || []).join(', ')}.`
                    ],
                    track: i === 2 ? 'Edge CV / Full-Stack Build' : 'AI Automation / FastAPI Sprint',
                    repo: proj.repo,
                    demo: proj.demo
                });
            };
            card.addEventListener('click', openProject);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(e);
                }
            });
        }
    });

    const projectGrid = document.getElementById('projects-container');
    const projectsBand = document.getElementById('projects');
    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (projectGrid && projectsBand && !reducedMotion) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking || window.innerWidth < 900) return;
            ticking = true;
            requestAnimationFrame(() => {
                const rect = projectsBand.getBoundingClientRect();
                const vh = window.innerHeight || 900;
                if (rect.bottom > 0 && rect.top < vh) {
                    const progress = ((vh - rect.top) / (vh + rect.height)) - 0.5;
                    cards.forEach((card, idx) => {
                        const row = Math.floor(idx / 2);
                        const dir = row % 2 === 0 ? -1 : 1;
                        const shiftX = (progress * 26 * dir).toFixed(1);
                        card.style.setProperty('--ed-glide', `${shiftX}px`);
                        if (!card.matches(':hover')) {
                            card.style.transform = `translateX(${shiftX}px)`;
                        }
                    });
                }
                ticking = false;
            });
        }, { passive: true });
    }

    // 8. Upgrade #skills-container into Anthropic Editorial Specification Matrix
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer && data.STACK_MATRIX) {
        skillsContainer.classList.remove('scroll-reveal');
        skillsContainer.classList.add('ofl-spec-matrix', 'visible');
        skillsContainer.innerHTML = data.STACK_MATRIX.map((row) => `
            <div class="ofl-spec-row">
                <div class="ofl-spec-meta">
                    <span class="ofl-spec-code">${row.code}</span>
                    <span class="ofl-spec-sla">${row.sla}</span>
                </div>
                <div class="ofl-spec-tags">
                    ${row.tags.map((t) => `<span class="skill-tag">${t}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    // 9. Upgrade <footer> with Wispr Availability Ticker + Anthropic 3-Column Colophon
    const anchorPrefix = document.getElementById('principles') ? '' : 'index.html';
    const footerEl = document.querySelector('footer');
    if (footerEl) {
        footerEl.classList.add('ofl-editorial-footer');
        footerEl.innerHTML = `
            <div class="ofl-footer-ticker">
                <span class="ofl-ticker-dot" aria-hidden="true"></span>
                <span>OPEN FOR 48-HR SYSTEM AUDITS &amp; MVP SPRINTS · 4+ HRS DAILY US EST / UK / EU OVERLAP</span>
            </div>
            <div class="ofl-footer-grid container">
                <div class="ofl-footer-brand">
                    <div class="ofl-footer-mark-row">
                        <svg class="studio-brand-svg" viewBox="0 0 400 400" overflow="visible" aria-hidden="true">
                            <path d="M 75.42 257.40 A 150 150 0 1 0 75.42 142.60" fill="none" stroke="currentColor" stroke-width="26" stroke-linecap="butt"></path>
                            <circle cx="68" cy="200" r="45" fill="currentColor"></circle>
                        </svg>
                        <span class="ofl-footer-name">OpenFrontier Labs</span>
                    </div>
                    <p class="ofl-footer-thesis">
                        Applied AI engineering, financial document intelligence, and SQL/BI systems engineered for deterministic scale.
                    </p>
                </div>
                <div class="ofl-footer-col">
                    <h4>Index</h4>
                    <a href="services.html">Services Catalog (12)</a>
                    <a href="systems.html">Shipped Systems (7)</a>
                    <a href="process.html">Sprint Workflow &amp; SLA</a>
                    <a href="${anchorPrefix}#principles">Our Principles</a>
                    <a href="${anchorPrefix}#pillars">Core Pillars</a>
                    <a href="${anchorPrefix}#notes">Field Notes</a>
                </div>
                <div class="ofl-footer-col">
                    <h4>Direct Channels</h4>
                    <a href="mailto:anuragpareek@openfrontierlabs.tech">anuragpareek@openfrontierlabs.tech</a>
                    <a href="https://www.linkedin.com/company/openfrontier-labs/" target="_blank" rel="noopener noreferrer">Studio LinkedIn ↗</a>
                    <a href="https://github.com/anuragpareek016" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <a href="${anchorPrefix}#contact">Book 48-Hr Audit →</a>
                </div>
            </div>
            <div class="ofl-footer-bottom container">
                <span>&copy; 2026 OpenFrontier Labs · Built by Anurag Pareek. All rights reserved.</span>
            </div>
        `;
    }

    // 10. Pre-select #contact #track & brief hint when arriving via ?track=...&service=...
    const params = new URLSearchParams(window.location.search);
    const paramTrack = params.get('track');
    const paramService = params.get('service');
    const trackSelect = document.getElementById('track');
    if (trackSelect && (paramTrack || paramService)) {
        if (paramService) {
            const optVal = `${paramTrack || 'Custom Scope'} — ${paramService}`;
            const opt = document.createElement('option');
            opt.value = optVal;
            opt.textContent = `${paramService} (${paramTrack || 'Scoped Build'})`;
            trackSelect.insertBefore(opt, trackSelect.firstChild);
            trackSelect.value = optVal;
        } else if (paramTrack) {
            trackSelect.value = paramTrack;
        }
        const msgEl = document.getElementById('message');
        if (msgEl && paramService && !msgEl.value) {
            msgEl.placeholder = `Share your bottleneck, data volume, or target timeline for: ${paramService}...`;
        }
        if (window.location.hash === '#contact') {
            setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'instant', block: 'start' });
            }, 80);
        }
    }

    // 11. Inject 2-Click Custom Scope Configurator (Endowment Effect) + Risk-Reversal Guarantee inside #contact
    const auditCard = document.querySelector('#contact .audit-card');
    const auditForm = document.getElementById('whatsapp-form');
    if (auditCard && auditForm && !document.getElementById('ofl-scope-builder')) {
        const tracks = {
            pdf: {
                label: 'PDFs / Invoices',
                trackOption: 'AI Automation / FastAPI Sprint',
                artifact: 'Vectorized Pandas extractor + double-entry invariant + Postgres RLS'
            },
            ai: {
                label: 'Slow AI / RAG',
                trackOption: 'AI Automation / FastAPI Sprint',
                artifact: 'Sub-300ms FastAPI retrieval API + LLM token cut (50–80%) + Pytest evals'
            },
            sql: {
                label: 'SQL / Power BI',
                trackOption: 'Power BI / SQL Analytics Suite',
                artifact: 'Indexed SQL CTE star schema + ARIMA model + Power BI DAX dashboard'
            },
            cv: {
                label: 'Edge CV / App',
                trackOption: 'Edge CV / Full-Stack Build',
                artifact: 'Quantized YOLOv8 ONNX pipeline + Flutter/Compose offline-first build'
            }
        };

        const paces = {
            audit: {
                label: '48-Hr Audit ($30/hr)',
                deliverable: 'Teardown scorecard, schema/SQL fix plan & 60s Loom inside 48h'
            },
            sprint: {
                label: '3–7 Day Sprint',
                deliverable: 'Containerized FastAPI/SQL repo + Pytest suite delivered in 3–7 days'
            },
            full: {
                label: 'Full Production',
                deliverable: 'Milestone RLS DB, API & UI client + CI/CD with 4+ hr live overlap'
            }
        };

        let selTrack = 'pdf';
        let selPace = 'audit';

        const builder = document.createElement('div');
        builder.id = 'ofl-scope-builder';
        builder.className = 'ofl-scope-builder';
        auditCard.insertBefore(builder, auditForm);

        const msgEl = document.getElementById('message');
        if (msgEl) {
            msgEl.addEventListener('input', () => {
                msgEl.dataset.userTyped = '1';
            });
        }

        function renderScopeBuilder(shouldSyncInputs) {
            const t = tracks[selTrack];
            const p = paces[selPace];
            builder.innerHTML = `
                <div class="ofl-scope-grid">
                    <div>
                        <span class="ofl-scope-label">1 · What are we fixing?</span>
                        <div class="ofl-scope-pills">
                            ${Object.entries(tracks).map(([k, v]) => `
                                <button type="button" class="ofl-scope-pill${k === selTrack ? ' is-active' : ''}" data-scope-track="${k}">${v.label}</button>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <span class="ofl-scope-label">2 · Pick starting pace</span>
                        <div class="ofl-scope-pills">
                            ${Object.entries(paces).map(([k, v]) => `
                                <button type="button" class="ofl-scope-pill${k === selPace ? ' is-active' : ''}" data-scope-pace="${k}">${v.label}</button>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="ofl-scope-preview">
                    <span class="ofl-scope-preview-tag">YOUR CUSTOM SCOPE · READY TO SEND</span>
                    <p class="ofl-scope-preview-text"><strong>${p.label}</strong> for <strong>${t.label}</strong> — ${t.artifact} · <em>${p.deliverable}.</em></p>
                </div>
            `;

            if (shouldSyncInputs) {
                const trackEl = document.getElementById('track');
                if (trackEl && selPace === 'audit') {
                    trackEl.value = '48-Hr System Audit';
                } else if (trackEl) {
                    trackEl.value = t.trackOption;
                }
                if (msgEl && !msgEl.dataset.userTyped && !paramService) {
                    msgEl.value = `Custom Scope: ${p.label} focused on ${t.label} (${t.artifact}).`;
                }
            }
        }

        renderScopeBuilder(false);

        builder.addEventListener('click', (e) => {
            const tb = e.target.closest('[data-scope-track]');
            const pb = e.target.closest('[data-scope-pace]');
            if (!tb && !pb) return;
            if (tb && tracks[tb.dataset.scopeTrack]) selTrack = tb.dataset.scopeTrack;
            if (pb && paces[pb.dataset.scopePace]) selPace = pb.dataset.scopePace;
            renderScopeBuilder(true);
            if (window.CyberSound) window.CyberSound.playBlip();
        });

        const footerBar = auditForm.querySelector('.audit-footer-bar');
        if (footerBar && !auditForm.querySelector('.ofl-risk-guarantee')) {
            const guarantee = document.createElement('p');
            guarantee.className = 'ofl-risk-guarantee';
            guarantee.innerHTML = '<span>✓ Zero-risk audit guarantee:</span> Keep the SQL/architecture spec &amp; 60-sec Loom plan even if you don’t hire us for the build.';
            footerBar.parentNode.insertBefore(guarantee, footerBar.nextSibling);
        }
    }
});
