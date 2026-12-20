/* ==========================================================================
   OPENFRONTIER LABS · EDITORIAL STUDIO CONTROLLER (ANTHROPIC × WISPR)
   Orchestrates Serif + Italic hero & section typography, [Cream | Obsidian]
   navbar switcher, Principles Manifesto, Interactive Workflow Bento, Field
   Notes & System Card Reading Modal, Spec Matrix, and Editorial Colophon Footer.
   ========================================================================== */

(function () {
    const KEY = 'studio-theme-preference';
    const saved = localStorage.getItem(KEY) || 'light';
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
            <span class="editorial-eyebrow"><span class="editorial-eyebrow-dot" aria-hidden="true"></span> OPENFRONTIER LABS · AI &amp; DATA STUDIO</span>
            <h1 class="editorial-hero-title">
                Deterministic systems,<br><em>engineered to scale.</em>
            </h1>
        `;
        identityEl.parentNode.replaceChild(editorialHeader, identityEl);
    }

    // 2. Apply editorial serif + italic rhythm to existing section headings
    const sectionTitles = {
        '#benchmarks .section-title': 'Measured <em>Results</em>',
        '#pillars .section-title': 'Core <em>Pillars</em>',
        '#projects .section-title': 'Shipped <em>Systems</em>',
        '#engagements .section-title': 'Engagement <em>Tiers</em>',
        '#skills .section-title': 'Core <em>Stack</em>',
        '#team .section-title': 'Engineering <em>Team</em>',
        '#contact .section-title': 'Book <em>Fit Call</em>'
    };
    Object.entries(sectionTitles).forEach(([sel, html]) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = html;
    });

    // 3. Theme switcher remains handled cleanly outside navbar via #theme-toggle-btn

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

    let lastFocusedBeforeModal = null;

    function getModalFocusable() {
        return Array.from(modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    }

    function openEditorialModal(cfg) {
        lastFocusedBeforeModal = document.activeElement;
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
            links.push(`<button type="button" class="ofl-ed-btn ofl-ed-btn-primary ofl-ed-scope-btn" data-track="${cfg.track}">Book 20-Min Fit Call →</button>`);
        }
        if (cfg.repo) {
            links.push(`<a href="${cfg.repo}" target="_blank" rel="noopener noreferrer" class="ofl-ed-btn ofl-ed-btn-secondary"><i class="fa-brands fa-github"></i> View Repository</a>`);
        }
        if (cfg.extraLink) {
            const isExt = /^https?:\/\//i.test(cfg.extraLink.href || '');
            links.push(`<a href="${cfg.extraLink.href}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''} class="ofl-ed-btn ofl-ed-btn-secondary">${cfg.extraLink.label}</a>`);
        }
        if (cfg.demo) {
            links.push(`<a href="${cfg.demo}" target="_blank" rel="noopener noreferrer" class="ofl-ed-btn ofl-ed-btn-secondary">Live Demo ↗</a>`);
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
                if (sel && cfg.track) {
                    sel.value = cfg.track;
                    if (typeof window.OFLSyncTrackDropdown === 'function') {
                        window.OFLSyncTrackDropdown();
                    }
                }
                const contact = document.getElementById('contact');
                if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('.ofl-ed-modal-close');
        if (closeBtn) closeBtn.focus();
    }

    window.OFLOpenModal = openEditorialModal;

    function closeEditorialModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
        lastFocusedBeforeModal = null;
    }

    modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close="1"]')) closeEditorialModal();
    });
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('is-open')) return;
        if (e.key === 'Escape') {
            closeEditorialModal();
            return;
        }
        if (e.key === 'Tab') {
            const focusable = getModalFocusable();
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    // 5. Inject Anthropic "Engineering Principles" section + Full Right-Side Risograph Art Plate after #benchmarks
    const benchmarksSec = document.getElementById('benchmarks');
    if (benchmarksSec && data.PRINCIPLES && data.SPOT_ART) {
        const principlesArt = data.renderArtPlate
            ? data.renderArtPlate(
                'principles',
                'Editorial ink illustration of a drafting compass over a precision balance scale',
                'ofl-art-plate--principles'
            )
            : `<div class="ofl-spot-wrap">${data.SPOT_ART.principles}</div>`;

        const principlesSec = document.createElement('section');
        principlesSec.id = 'principles';
        principlesSec.className = 'section ofl-editorial-section';
        principlesSec.innerHTML = `
            <div class="container">
                <div class="pinned-section-wrapper">
                    <div class="pinned-heading ofl-principles-aside">
                        <h2 class="section-title">Our <em>Principles</em></h2>
                        <p class="ofl-pinned-sub">Four deterministic engineering rules enforced on every sprint.</p>
                    </div>
                    <div class="section-content">
                        <div class="ofl-editorial-split ofl-principles-split">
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
                            <div class="ofl-art-pane ofl-principles-art-pane ofl-art-pane--floating" aria-label="Engineering principles studio illustration">
                                ${principlesArt}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        benchmarksSec.parentNode.insertBefore(principlesSec, benchmarksSec.nextSibling);
    }

    // 6. Inject Interactive "Before -> Pipeline -> After" Bento + "Field Notes" section after #pillars
    const pillarsSec = document.getElementById('pillars');
    if (pillarsSec && data.FIELD_NOTES && data.SPOT_ART) {
        const workflowSec = document.createElement('section');
        workflowSec.id = 'workflow';
        workflowSec.className = 'section ofl-editorial-section';
        const bentoSteps = {
            before: {
                kicker: '01 · MANUAL & FRAGILE INPUT',
                title: 'Manual PDFs & brittle prompt chains',
                copy: 'Teams burn engineering and ops hours cleaning malformed CSVs, fighting slow SQL reports, or debugging fragile LLM wrappers.',
                svg: data.renderArtPlate ? data.renderArtPlate('relay', 'Editorial pen-and-ink illustration of an astrolabe metronome feeding punch cards into balanced ledger sheets', 'ofl-bento-plate') : data.SPOT_ART.bento.before
            },
            pipeline: {
                kicker: '02 · DETERMINISTIC CORE',
                title: 'Python + PostgreSQL RLS enforcement',
                copy: 'LLMs reason on unstructured input; deterministic Pandas slicing, Cosine/KNN search, and engine-level PostgreSQL RLS enforce math and security.',
                svg: data.renderArtPlate ? data.renderArtPlate('engine', 'Editorial pen-and-ink illustration of an engineer hand slotting a gear key into a mechanical pipeline track', 'ofl-bento-plate') : data.SPOT_ART.bento.pipeline
            },
            after: {
                kicker: '03 · VERIFIED OUTPUT',
                title: 'Tested FastAPI endpoints & BI scorecards',
                copy: 'Balance-checked QBO/JSON feeds, grounded RAG citations, and Power BI DAX scorecards backed by Pytest invariants.',
                svg: data.renderArtPlate ? data.renderArtPlate('assembly', 'Editorial pen-and-ink illustration of an exploded three-tier isometric crystal prism and gear engine assembly', 'ofl-bento-plate') : data.SPOT_ART.bento.after
            }
        };

        workflowSec.innerHTML = `
            <div class="container">
                <div class="ofl-bento-card">
                    <div class="ofl-bento-left">
                        <span class="ofl-bento-kicker" id="ofl-bento-kicker">${bentoSteps.before.kicker}</span>
                        <h2 class="ofl-bento-title">Fits your workflow.<br><em>Upgrades the engine.</em></h2>
                        <p class="ofl-bento-copy" id="ofl-bento-copy">${bentoSteps.before.copy}</p>
                        <div class="ofl-bento-tabs" role="tablist" aria-label="Pipeline architecture stages">
                            <button type="button" class="ofl-bento-tab is-active" data-step="before">01 Manual Input</button>
                            <button type="button" class="ofl-bento-tab" data-step="pipeline">02 Vector Pipeline</button>
                            <button type="button" class="ofl-bento-tab" data-step="after">03 Verified Output</button>
                        </div>
                    </div>
                    <div class="ofl-bento-visual" id="ofl-bento-visual">${bentoSteps.before.svg}</div>
                </div>
            </div>
        `;
        pillarsSec.parentNode.insertBefore(workflowSec, pillarsSec.nextSibling);

        const tabs = workflowSec.querySelectorAll('.ofl-bento-tab');
        const bKicker = workflowSec.querySelector('#ofl-bento-kicker');
        const bCopy = workflowSec.querySelector('#ofl-bento-copy');
        const bVis = workflowSec.querySelector('#ofl-bento-visual');
        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                tabs.forEach((t) => t.classList.remove('is-active'));
                tab.classList.add('is-active');
                const step = bentoSteps[tab.dataset.step];
                if (!step) return;
                bKicker.textContent = step.kicker;
                bCopy.textContent = step.copy;
                bVis.innerHTML = step.svg;
            });
        });

        const notesArt = data.renderArtPlate
            ? data.renderArtPlate(
                'journal',
                'Editorial ink illustration of a technical field notebook and magnifying glass over semantic graph nodes',
                'ofl-art-plate--journal'
            )
            : '';

        const notesSec = document.createElement('section');
        notesSec.id = 'notes';
        notesSec.className = 'section ofl-editorial-section';
        notesSec.innerHTML = `
            <div class="container">
                <div class="pinned-section-wrapper">
                    <div class="pinned-heading">
                        <h2 class="section-title">Field <em>Notes</em></h2>
                        <p class="ofl-pinned-sub">Architecture teardowns documented straight from production.</p>
                    </div>
                    <div class="section-content">
                        <div class="ofl-editorial-split ofl-notes-split">
                            <div class="ofl-notes-main">
                                <div class="ofl-notes-list">
                                    ${data.FIELD_NOTES.map((n, idx) => `
                                        <article class="ofl-note-row" role="button" tabindex="0" data-note-idx="${idx}">
                                            <div class="ofl-note-head">
                                                <span class="ofl-note-code">${n.code}</span>
                                                <span class="ofl-note-meta">${n.meta}</span>
                                            </div>
                                            <h3 class="ofl-note-title">${n.title}</h3>
                                            <p class="ofl-note-summary">${n.summary}</p>
                                            <div class="ofl-note-actions-inline">
                                                <span class="ofl-note-read">Quick Read</span>
                                                ${n.url ? `<a href="${n.url}" class="ofl-note-permalink" onclick="event.stopPropagation()">Standalone Note ↗</a>` : ''}
                                            </div>
                                        </article>
                                    `).join('')}
                                </div>
                                <div style="margin-top: 22px;">
                                    <a href="research.html" class="ofl-svc-btn ofl-svc-btn--ghost">Read All 6 Dated Field Notes &amp; Tradeoffs →</a>
                                </div>
                            </div>
                            <div class="ofl-art-pane ofl-notes-art-pane ofl-art-pane--floating" aria-label="Field notes research illustration">
                                ${notesArt}
                            </div>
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
                    extraLink: note.url ? { label: 'Open Standalone Dispatch ↗', href: note.url } : undefined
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
                    kicker: `${proj.typeLabel ? proj.typeLabel.toUpperCase() : 'SYSTEM CARD'} // ${(proj.stack || []).slice(0, 2).join(' · ').toUpperCase()}`,
                    title: proj.title,
                    lead: proj.desc,
                    metrics: (proj.stack || []),
                    points: [
                        `Engineered & documented by OpenFrontier Labs with reproducible fixtures.`,
                        `Primary stack: ${(proj.stack || []).join(', ')}.`
                    ],
                    track: proj.title.includes('Logistics Vision') || proj.title.includes('FlipBook') || proj.title.includes('Mac-SOC')
                        ? 'Full Production Build'
                        : '3-7 Day Engineering Sprint',
                    repo: proj.repo,
                    extraLink: proj.dossier ? { label: 'Full Dossier & Baselines →', href: proj.dossier } : undefined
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

    // Cards stay centered without competing horizontal scroll transforms against hover float
    if (cards.length) {
        cards.forEach((card) => {
            card.style.removeProperty('--ed-glide');
            card.style.removeProperty('transform');
        });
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

    // 9. Upgrade <footer> with 4-Column Legal Colophon & Curved Orbital Horizon + Kinetic Wordmark
    const anchorPrefix = document.getElementById('principles') ? '' : 'index.html';
    const footerEl = document.querySelector('footer');
    if (footerEl) {
        const wordmarkText = 'OPENFRONTIER LABS';
        const wordmarkSpans = Array.from(wordmarkText)
            .map((ch, idx) => ch === ' '
                ? `<span class="ofl-wm-ch is-space" style="--i:${idx}" aria-hidden="true">&nbsp;</span>`
                : `<span class="ofl-wm-ch" style="--i:${idx}">${ch}</span>`)
            .join('');

        const basePrefix = document.body.dataset.oflAbs === '1' ? '/' : (window.location.pathname.includes('/notes/') ? '../' : '');
        const legalSubPrefix = basePrefix ? `${basePrefix}index.html` : anchorPrefix;
        footerEl.classList.add('ofl-editorial-footer');
        footerEl.innerHTML = `
            <div class="ofl-footer-grid ofl-footer-grid--legal container">
                <div class="ofl-footer-brand">
                    <div class="ofl-footer-mark-row">
                        <svg class="studio-brand-svg" viewBox="0 0 400 400" overflow="visible" aria-hidden="true">
                            <path d="M 75.42 257.40 A 150 150 0 1 0 75.42 142.60" fill="none" stroke="currentColor" stroke-width="26" stroke-linecap="butt"></path>
                            <circle cx="68" cy="200" r="45" fill="currentColor"></circle>
                        </svg>
                        <span class="ofl-footer-name">OpenFrontier Labs</span>
                    </div>
                    <p class="ofl-footer-thesis">
                        Engineering-led AI systems &amp; data studio (Guwahati, Assam, India). Deterministic Python, FastAPI, PostgreSQL RLS, BI &amp; Edge Vision · 4+ hrs Eastern Time overlap.
                    </p>
                    <button type="button" class="ofl-footer-theme-btn" id="ofl-footer-theme-toggle" data-ofl-theme-toggle="1" aria-label="Toggle studio color theme">
                        <span class="ofl-theme-swatch" aria-hidden="true"></span>
                        <span class="ofl-theme-toggle-text">Switch Theme</span>
                    </button>
                </div>
                <div class="ofl-footer-col">
                    <h4>Studio Index</h4>
                    <a href="${basePrefix}index.html">Home</a>
                    <a href="${basePrefix}services.html">Services (5 Core + 7)</a>
                    <a href="${basePrefix}systems.html">Systems &amp; Cases (7)</a>
                    <a href="${basePrefix}process.html">Fit Call &amp; Sprints</a>
                    <a href="${basePrefix}research.html">Field Notes (6)</a>
                    <a href="${basePrefix}about.html">About Studio</a>
                </div>
                <div class="ofl-footer-col">
                    <h4>Trust &amp; Legal</h4>
                    <a href="${basePrefix}privacy.html">Privacy Policy</a>
                    <a href="${basePrefix}terms.html">Terms of Engagement</a>
                    <a href="${basePrefix}security.html">Security &amp; NDA Posture</a>
                    <a href="${basePrefix}sitemap.xml">XML Sitemap</a>
                    <a href="${legalSubPrefix}#principles">Engineering Principles</a>
                    <a href="${legalSubPrefix}#notes">Field Notes</a>
                </div>
                <div class="ofl-footer-col">
                    <h4>Direct Channels</h4>
                    <a href="mailto:anuragpareek@openfrontierlabs.tech">anuragpareek@openfrontierlabs.tech</a>
                    <a href="https://www.linkedin.com/company/openfrontier-labs/" target="_blank" rel="noopener noreferrer">Studio LinkedIn ↗</a>
                    <a href="https://github.com/anuragpareek016" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <a href="${basePrefix}index.html#contact">Book 20-Min Fit Call →</a>
                </div>
            </div>
            <div class="ofl-footer-horizon-stage">
                <div class="ofl-horizon-svg-wrap" aria-hidden="true">
                    <svg class="ofl-horizon-svg" viewBox="0 0 1440 60" preserveAspectRatio="xMidYMax slice">
                        <path id="ofl-horizon-orbit-path" class="ofl-horizon-arc-main" d="M -30 56 Q 720 4 1470 56"></path>
                        <path id="ofl-horizon-inner-path" class="ofl-horizon-arc-inner" d="M 40 60 Q 720 14 1400 60"></path>
                        <circle id="ofl-orbit-halo" class="ofl-orbit-beacon-halo" cx="720" cy="30" r="10"></circle>
                        <circle id="ofl-orbit-dot" class="ofl-orbit-beacon-core" cx="720" cy="30" r="3.4"></circle>
                        <circle id="ofl-orbit-subdot" class="ofl-orbit-subdot" cx="420" cy="36" r="2.2"></circle>
                    </svg>
                </div>
                <div class="ofl-footer-wordmark-row container">
                    <div class="ofl-footer-wordmark" id="ofl-footer-wordmark" aria-label="OpenFrontier Labs">
                        ${wordmarkSpans}
                    </div>
                </div>
            </div>
            <div class="ofl-footer-bottom container">
                <span>&copy; 2026 OpenFrontier Labs · Engineering &amp; AI Studio · Guwahati, Assam, India.</span>
                <span class="ofl-footer-legal-links">
                    <a href="${basePrefix}privacy.html">Privacy</a>
                    <span aria-hidden="true">·</span>
                    <a href="${basePrefix}terms.html">Terms</a>
                    <span aria-hidden="true">·</span>
                    <a href="${basePrefix}security.html">Security &amp; NDA</a>
                </span>
            </div>
        `;

        // Mount Orbital Horizon Telemetry Dot + Wordmark Curtain Reveal + Spring-Wave Letter Lift
        const wordmarkEl = footerEl.querySelector('#ofl-footer-wordmark');
        const mainOrbit = footerEl.querySelector('#ofl-horizon-orbit-path');
        const innerOrbit = footerEl.querySelector('#ofl-horizon-inner-path');
        const orbitDot = footerEl.querySelector('#ofl-orbit-dot');
        const orbitHalo = footerEl.querySelector('#ofl-orbit-halo');
        const subDot = footerEl.querySelector('#ofl-orbit-subdot');
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (wordmarkEl) {
            const revealWordmark = () => {
                wordmarkEl.classList.add('is-revealed');
                setTimeout(() => wordmarkEl.classList.add('is-interactive'), 520);
            };
            if (reduced) {
                wordmarkEl.classList.add('is-revealed', 'is-interactive');
            } else if ('IntersectionObserver' in window) {
                const wmObserver = new IntersectionObserver((entries) => {
                    if (entries[0]?.isIntersecting) {
                        revealWordmark();
                        wmObserver.disconnect();
                    }
                }, { threshold: 0.05 });
                wmObserver.observe(wordmarkEl);
            } else {
                revealWordmark();
            }

            if (!reduced) {
                const letters = Array.from(wordmarkEl.querySelectorAll('.ofl-wm-ch:not(.is-space)'));
                wordmarkEl.addEventListener('pointermove', (e) => {
                    wordmarkEl.classList.add('is-revealed', 'is-interactive');
                    const isLight = document.body.classList.contains('light-mode');
                    const px = e.clientX;
                    letters.forEach((span) => {
                        const r = span.getBoundingClientRect();
                        const cx = r.left + r.width * 0.5;
                        const dist = Math.abs(px - cx);
                        const influence = Math.exp(-(dist * dist) / (78 * 78));
                        const lift = (-12 * influence).toFixed(2);
                        const scl = (1 + 0.065 * influence).toFixed(3);
                        span.style.transform = `translateY(${lift}px) scale(${scl})`;
                        if (influence > 0.28) {
                            span.style.color = isLight ? '#c25937' : '#d97757';
                            span.style.textShadow = isLight
                                ? `0 8px 18px rgba(194, 89, 55, ${(influence * 0.25).toFixed(2)})`
                                : `0 6px 22px rgba(217, 119, 87, ${(influence * 0.45).toFixed(2)})`;
                        } else {
                            span.style.color = '';
                            span.style.textShadow = '';
                        }
                    });
                });
                wordmarkEl.addEventListener('pointerleave', () => {
                    letters.forEach((span) => {
                        span.style.transform = '';
                        span.style.color = '';
                        span.style.textShadow = '';
                    });
                });
            }
        }

        if (mainOrbit && orbitDot && orbitHalo && !reduced && mainOrbit.getTotalLength) {
            const totalMain = mainOrbit.getTotalLength();
            const totalInner = innerOrbit?.getTotalLength ? innerOrbit.getTotalLength() : 0;
            let orbitActive = true;
            let startTs = performance.now();

            const tickOrbit = (now) => {
                if (!orbitActive) return;
                const elapsed = (now - startTs) * 0.001;
                const phase = (elapsed * 0.065) % 1;
                const pt = mainOrbit.getPointAtLength(totalMain * phase);
                orbitDot.setAttribute('cx', pt.x.toFixed(1));
                orbitDot.setAttribute('cy', pt.y.toFixed(1));
                orbitHalo.setAttribute('cx', pt.x.toFixed(1));
                orbitHalo.setAttribute('cy', pt.y.toFixed(1));

                if (subDot && totalInner > 0) {
                    const phase2 = 1 - ((elapsed * 0.045 + 0.35) % 1);
                    const pt2 = innerOrbit.getPointAtLength(totalInner * phase2);
                    subDot.setAttribute('cx', pt2.x.toFixed(1));
                    subDot.setAttribute('cy', pt2.y.toFixed(1));
                }
                requestAnimationFrame(tickOrbit);
            };

            if ('IntersectionObserver' in window) {
                const orbIo = new IntersectionObserver((entries) => {
                    orbitActive = Boolean(entries[0]?.isIntersecting);
                    if (orbitActive) requestAnimationFrame(tickOrbit);
                }, { threshold: 0.02 });
                orbIo.observe(footerEl);
            } else {
                requestAnimationFrame(tickOrbit);
            }
        }
    }

    // 9b. Tactile Studio Fasteners (7 distinct designs distributed organically across Cards & Ledgers)
    function mountTactileFasteners() {
        const CLIP_SVG = `
            <svg class="ofl-clip-svg" viewBox="0 0 36 74" fill="none" aria-hidden="true">
                <path d="M 10 18 L 10 52 C 10 61, 26 61, 26 52 L 26 14 C 26 6, 13 6, 13 14 L 13 46 C 13 51, 21 51, 21 46 L 21 20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
        `;

        const BINDER_SVG = `
            <svg viewBox="0 0 34 36" fill="none" aria-hidden="true">
                <path d="M 11 16 C 9 6, 16 2, 17 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
                <path d="M 23 16 C 25 6, 18 2, 17 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
                <rect x="4" y="16" width="26" height="17" rx="3.5" fill="currentColor"></rect>
                <line x1="8" y1="22" x2="26" y2="22" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" stroke-linecap="round"></line>
            </svg>
        `;

        const SEAL_SVG = `
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M16 2.2 L19.4 4.1 L23.2 3.8 L25 7.2 L28.4 9 L28.1 12.8 L30 16 L28.1 19.2 L28.4 23 L25 24.8 L23.2 28.2 L19.4 27.9 L16 29.8 L12.6 27.9 L8.8 28.2 L7 24.8 L3.6 23 L3.9 19.2 L2 16 L3.9 12.8 L3.6 9 L7 7.2 L8.8 3.8 L12.6 4.1 Z" fill="#c96544"></path>
                <circle cx="16" cy="16" r="8.6" stroke="rgba(255,244,228,0.72)" stroke-width="1.3"></circle>
                <circle cx="11.2" cy="16" r="2.2" fill="rgba(255,244,228,0.85)"></circle>
            </svg>
        `;

        const FASTENER_CLASSES = [
            'ofl-taped',
            'ofl-clipped',
            'ofl-nailed',
            'ofl-binder-clipped',
            'ofl-stapled',
            'ofl-sealed',
            'ofl-tack-pinned'
        ];

        const tagFastener = (el, kind, single = false) => {
            if (!el) return;
            if (FASTENER_CLASSES.some((cls) => el.classList.contains(cls))) {
                return;
            }
            el.classList.add(kind);
            if (single && kind === 'ofl-nailed') el.classList.add('ofl-nailed--single');
        };

        // Core Ledger Panels · distinct hardware on each standalone panel
        tagFastener(document.querySelector('#skills .ofl-spec-matrix, #skills-container'), 'ofl-nailed');
        tagFastener(document.querySelector('#workflow .ofl-bento-card'), 'ofl-stapled');
        tagFastener(document.querySelector('#team .exec-card, #founder .exec-card'), 'ofl-sealed');
        tagFastener(document.querySelector('#contact .audit-card'), 'ofl-binder-clipped');
        tagFastener(document.querySelector('.ofl-founder-profile-banner'), 'ofl-binder-clipped');

        // Home Benchmarks (4 cards): Tape, Binder Clip, Steel Staple, Flat Tack
        const benchCycle = ['ofl-taped', 'ofl-binder-clipped', 'ofl-stapled', 'ofl-tack-pinned'];
        document.querySelectorAll('#benchmarks .about-card').forEach((card, i) => {
            tagFastener(card, benchCycle[i % benchCycle.length]);
        });

        // Home Core Pillars (4 timeline cards): Seal, Nail, Clip, Staple
        const pillarCycle = ['ofl-sealed', 'ofl-nailed', 'ofl-clipped', 'ofl-stapled'];
        document.querySelectorAll('#pillars .timeline-content').forEach((card, i) => {
            tagFastener(card, pillarCycle[i % pillarCycle.length]);
        });

        // Home Shipped Systems (6 pastel cards): varied across all safe high-contrast fasteners
        const projectCycle = ['ofl-clipped', 'ofl-taped', 'ofl-tack-pinned', 'ofl-binder-clipped', 'ofl-stapled', 'ofl-nailed'];
        document.querySelectorAll('#projects-container > .ofl-system-card').forEach((card, i) => {
            tagFastener(card, projectCycle[i % projectCycle.length], true);
        });

        // Home Engagement Tiers (3 cards): Tape, Binder Clip, Embossed Wax Seal
        const tierCycle = ['ofl-taped', 'ofl-binder-clipped', 'ofl-sealed'];
        document.querySelectorAll('#engagements .about-card').forEach((card, i) => {
            tagFastener(card, tierCycle[i % tierCycle.length]);
        });

        // Process & Research Cadence / Invariant Cards
        const cadenceCycle = ['ofl-stapled', 'ofl-taped', 'ofl-tack-pinned', 'ofl-sealed'];
        document.querySelectorAll('.ofl-cadence-card').forEach((card, i) => {
            tagFastener(card, cadenceCycle[i % cadenceCycle.length]);
        });

        // Multi-page Service, System Case, Dispatch & About Track Cards (7-way variety with page offset)
        const pathSeed = Array.from(window.location.pathname || 'page').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const multiCycle = [
            'ofl-binder-clipped',
            'ofl-taped',
            'ofl-stapled',
            'ofl-sealed',
            'ofl-clipped',
            'ofl-tack-pinned',
            'ofl-nailed'
        ];
        document.querySelectorAll('.ofl-service-card').forEach((card, i) => {
            const kind = multiCycle[(i * 3 + pathSeed) % multiCycle.length];
            tagFastener(card, kind, true);
        });

        // Legal / Fit comparison tables
        const fitCycle = ['ofl-stapled', 'ofl-binder-clipped', 'ofl-nailed'];
        document.querySelectorAll('.ofl-fit-card').forEach((card, i) => {
            tagFastener(card, fitCycle[i % fitCycle.length]);
        });

        document.querySelectorAll('.ofl-taped').forEach((el) => {
            if (el.querySelector(':scope > .ofl-tape-strip')) return;
            const tapeL = document.createElement('span');
            tapeL.className = 'ofl-tape-strip ofl-tape-strip--left';
            tapeL.setAttribute('aria-hidden', 'true');
            const tapeR = document.createElement('span');
            tapeR.className = 'ofl-tape-strip ofl-tape-strip--right';
            tapeR.setAttribute('aria-hidden', 'true');
            el.appendChild(tapeL);
            el.appendChild(tapeR);
        });

        document.querySelectorAll('.ofl-clipped').forEach((el) => {
            if (el.querySelector(':scope > .ofl-clip-pin')) return;
            const clip = document.createElement('span');
            clip.className = 'ofl-clip-pin';
            clip.setAttribute('aria-hidden', 'true');
            clip.innerHTML = CLIP_SVG;
            el.appendChild(clip);
        });

        document.querySelectorAll('.ofl-nailed').forEach((el) => {
            if (el.querySelector(':scope > .ofl-nail-pin')) return;
            if (el.classList.contains('ofl-nailed--single')) {
                const pin = document.createElement('span');
                pin.className = 'ofl-nail-pin ofl-nail-pin--center';
                pin.setAttribute('aria-hidden', 'true');
                el.appendChild(pin);
            } else {
                const pinL = document.createElement('span');
                pinL.className = 'ofl-nail-pin ofl-nail-pin--left';
                pinL.setAttribute('aria-hidden', 'true');
                const pinR = document.createElement('span');
                pinR.className = 'ofl-nail-pin ofl-nail-pin--right';
                pinR.setAttribute('aria-hidden', 'true');
                el.appendChild(pinL);
                el.appendChild(pinR);
            }
        });

        document.querySelectorAll('.ofl-binder-clipped').forEach((el) => {
            if (el.querySelector(':scope > .ofl-binder-pin')) return;
            const pin = document.createElement('span');
            pin.className = 'ofl-binder-pin';
            pin.setAttribute('aria-hidden', 'true');
            pin.innerHTML = BINDER_SVG;
            el.appendChild(pin);
        });

        document.querySelectorAll('.ofl-stapled').forEach((el) => {
            if (el.querySelector(':scope > .ofl-staple-pin')) return;
            const pin = document.createElement('span');
            pin.className = 'ofl-staple-pin';
            pin.setAttribute('aria-hidden', 'true');
            el.appendChild(pin);
        });

        document.querySelectorAll('.ofl-sealed').forEach((el) => {
            if (el.querySelector(':scope > .ofl-seal-pin')) return;
            const pin = document.createElement('span');
            pin.className = 'ofl-seal-pin';
            pin.setAttribute('aria-hidden', 'true');
            pin.innerHTML = SEAL_SVG;
            el.appendChild(pin);
        });

        document.querySelectorAll('.ofl-tack-pinned').forEach((el) => {
            if (el.querySelector(':scope > .ofl-tack-pin')) return;
            const pin = document.createElement('span');
            pin.className = 'ofl-tack-pin';
            pin.setAttribute('aria-hidden', 'true');
            el.appendChild(pin);
        });
    }
    window.OFLMountFasteners = mountTactileFasteners;
    mountTactileFasteners();
    setTimeout(mountTactileFasteners, 60);

    // 9c. Hero Orbital Emblem Left-Arc Wordmark ("OPENFRONTIER LABS" mirrored opposite 9 icons)
    function mountHeroArcWordmark() {
        const heroContainer = document.getElementById('hero-profile-container');
        const heroSvg = document.getElementById('ofl-hero-mark');
        if (!heroContainer || !heroSvg) return;

        const SVG_NS = 'http://www.w3.org/2000/svg';
        const WORD = 'OPENFRONTIER LABS';
        const RING_CX = 200;
        const RING_CY = 200;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let arcGroup = heroSvg.querySelector('#ofl-hero-arc-wordmark');
        if (!arcGroup) {
            arcGroup = document.createElementNS(SVG_NS, 'g');
            arcGroup.id = 'ofl-hero-arc-wordmark';
            arcGroup.setAttribute('class', 'ofl-hero-arc-wordmark');
            arcGroup.setAttribute('aria-hidden', 'true');
            const pivotBtn = heroSvg.querySelector('#ofl-pivot-btn');
            if (pivotBtn) heroSvg.insertBefore(arcGroup, pivotBtn);
            else heroSvg.appendChild(arcGroup);
        }

        let letterEntries = [];

        function layoutArcWordmark() {
            const isCompactMobile = window.innerWidth <= 768;
            // Match exact concentric orbit circle of the 9 right-side icons (R=324 in 400x400 SVG == 283.5px around 175,175)
            const rArc = isCompactMobile ? 242 : 324;
            // Span 124 deg (+118 deg bottom-left -> +242 deg top-left) so top 'S' and bottom 'O' share an equal ~38 deg gap to icons
            const targetSpanRad = isCompactMobile ? (98 * Math.PI / 180) : (124 * Math.PI / 180);

            const probe = document.createElementNS(SVG_NS, 'text');
            probe.setAttribute('class', 'ofl-arc-ch');
            probe.setAttribute('x', '0');
            probe.setAttribute('y', '-900');
            probe.setAttribute('opacity', '0');
            probe.textContent = WORD;
            heroSvg.appendChild(probe);

            const centers = [];
            let totalWidth = 0;
            try {
                totalWidth = probe.getComputedTextLength() || 0;
            } catch (_) {
                totalWidth = 0;
            }

            if (totalWidth > 10) {
                let fallbackCursor = 0;
                for (let i = 0; i < WORD.length; i++) {
                    if (WORD[i] === ' ') {
                        centers.push({ ch: ' ', mid: fallbackCursor + 12 });
                        fallbackCursor += 24;
                        continue;
                    }
                    try {
                        const ext = probe.getExtentOfChar(i);
                        const mid = ext.x + ext.width * 0.5;
                        centers.push({ ch: WORD[i], mid });
                        fallbackCursor = ext.x + ext.width;
                    } catch (_) {
                        centers.push({ ch: WORD[i], mid: fallbackCursor + 14 });
                        fallbackCursor += 28;
                    }
                }
            } else {
                const step = 28;
                totalWidth = WORD.length * step;
                for (let i = 0; i < WORD.length; i++) {
                    centers.push({ ch: WORD[i], mid: i * step + step * 0.5 });
                }
            }
            probe.remove();

            arcGroup.innerHTML = '';
            letterEntries = [];

            const safeTotal = Math.max(1, totalWidth);
            centers.forEach((item, idx) => {
                if (item.ch === ' ') return;
                // Map normalized glyph center across the full target angular span so OPENFRONTIER LABS + 9 icons form one 360-deg circle
                const norm = (item.mid / safeTotal) - 0.5;
                const angle = Math.PI + norm * targetSpanRad;
                const x = RING_CX + rArc * Math.cos(angle);
                const y = RING_CY + rArc * Math.sin(angle);
                const deg = (angle * 180) / Math.PI + 90;

                const anchor = document.createElementNS(SVG_NS, 'g');
                anchor.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg.toFixed(2)})`);

                const motion = document.createElementNS(SVG_NS, 'g');
                motion.setAttribute('class', 'ofl-arc-ch-motion');
                motion.style.setProperty('--i', String(idx));

                const txt = document.createElementNS(SVG_NS, 'text');
                txt.setAttribute('class', 'ofl-arc-ch');
                txt.setAttribute('x', '0');
                txt.setAttribute('y', '0');
                txt.setAttribute('text-anchor', 'middle');
                txt.setAttribute('dominant-baseline', 'central');
                txt.textContent = item.ch;

                motion.appendChild(txt);
                anchor.appendChild(motion);
                arcGroup.appendChild(anchor);
                letterEntries.push({ motion, txt, idx });
            });

            arcGroup.classList.add('is-revealed');
            if (reduced) {
                arcGroup.classList.add('is-interactive');
            } else {
                setTimeout(() => arcGroup.classList.add('is-interactive'), 520);
            }
        }

        layoutArcWordmark();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(layoutArcWordmark);
        }
        window.addEventListener('resize', layoutArcWordmark, { passive: true });

        if (!reduced) {
            let hasArcHover = false;

            function resetArcLetters() {
                if (!hasArcHover) return;
                hasArcHover = false;
                letterEntries.forEach(({ motion, txt }) => {
                    motion.style.transform = '';
                    txt.style.fill = '';
                    txt.style.filter = '';
                });
            }

            // Track on document with an orbital-perimeter gate because the R=308 arc (OP / LABS)
            // extends vertically above and below .hero-visual's 350px layout box.
            document.addEventListener('pointermove', (e) => {
                if (e.pointerType === 'touch' || !letterEntries.length) return;
                const svgRect = heroSvg.getBoundingClientRect();
                if (!svgRect.width || !svgRect.height) return;
                const scale = svgRect.width / 400;
                const cx = svgRect.left + RING_CX * scale;
                const cy = svgRect.top + RING_CY * scale;
                const rArcPx = (window.innerWidth <= 768 ? 242 : 308) * scale;
                const px = e.clientX;
                const py = e.clientY;
                if (Math.hypot(px - cx, py - cy) > rArcPx + 180) {
                    resetArcLetters();
                    return;
                }

                arcGroup.classList.add('is-revealed', 'is-interactive');
                const isLight = document.body.classList.contains('light-mode');
                let anyActive = false;
                letterEntries.forEach(({ motion, txt }) => {
                    const r = txt.getBoundingClientRect();
                    if (!r.width && !r.height) return;
                    const dist = Math.hypot(px - (r.left + r.width * 0.5), py - (r.top + r.height * 0.5));
                    const influence = Math.exp(-(dist * dist) / (72 * 72));
                    if (influence > 0.04) {
                        anyActive = true;
                        const lift = (-9 * influence).toFixed(2);
                        const scl = (1 + 0.075 * influence).toFixed(3);
                        motion.style.transform = `translateY(${lift}px) scale(${scl})`;
                    } else {
                        motion.style.transform = '';
                    }
                    if (influence > 0.28) {
                        anyActive = true;
                        txt.style.fill = isLight ? '#c25937' : '#d97757';
                        txt.style.filter = isLight
                            ? `drop-shadow(0 4px 10px rgba(194, 89, 55, ${(influence * 0.25).toFixed(2)}))`
                            : `drop-shadow(0 4px 12px rgba(217, 119, 87, ${(influence * 0.42).toFixed(2)}))`;
                    } else {
                        txt.style.fill = '';
                        txt.style.filter = '';
                    }
                });
                hasArcHover = anyActive;
            }, { passive: true });

            document.addEventListener('pointerleave', resetArcLetters, { passive: true });
            window.addEventListener('blur', resetArcLetters, { passive: true });
        }

        window.OFLPulseArcWordmark = (accentColor) => {
            if (reduced || !letterEntries.length) return;
            const col = accentColor || (document.body.classList.contains('light-mode') ? '#c25937' : '#d97757');
            letterEntries.forEach(({ motion, txt }, idx) => {
                motion.animate(
                    [
                        { transform: 'translateY(0px) scale(1)' },
                        { transform: 'translateY(-7px) scale(1.06)' },
                        { transform: 'translateY(0px) scale(1)' }
                    ],
                    { duration: 520, delay: idx * 20, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
                txt.animate(
                    [
                        { filter: 'none' },
                        { filter: `drop-shadow(0 0 8px ${col})` },
                        { filter: 'none' }
                    ],
                    { duration: 520, delay: idx * 20, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
            });
        };
    }
    mountHeroArcWordmark();

    // 10. Pre-select #contact #track & brief hint when arriving via ?track=...&service=...
    const params = new URLSearchParams(window.location.search);
    const paramTrack = params.get('track');
    const paramService = params.get('service');
    const trackSelect = document.getElementById('track');
    if (trackSelect && (paramTrack || paramService)) {
        if (paramService) {
            const optVal = `${paramTrack || 'Custom Scope'}, ${paramService}`;
            const opt = document.createElement('option');
            opt.value = optVal;
            opt.textContent = `${paramService} (${paramTrack || 'Scoped Build'})`;
            trackSelect.insertBefore(opt, trackSelect.firstChild);
            trackSelect.value = optVal;
        } else if (paramTrack) {
            trackSelect.value = paramTrack;
        }
        const msgEl = document.getElementById('message');
        if (msgEl && paramService) {
            msgEl.placeholder = `Share your bottleneck, data volume, or target timeline for: ${paramService}...`;
            if (!msgEl.value.trim()) {
                msgEl.value = `Interested in: ${paramService} (${paramTrack || 'Scoped Build'}).\nWorkflow bottleneck / target timeline: `;
            }
        }
        if (window.location.hash === '#contact') {
            setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'instant', block: 'start' });
            }, 80);
        }
    }

    // 10b. Bespoke Custom Studio Dropdown UI for Engagement Track (#track)
    function mountEngagementTrackDropdown() {
        const selectEl = document.getElementById('track');
        const wrap = selectEl ? selectEl.closest('.audit-select-wrap') : null;
        if (!selectEl || !wrap || wrap.querySelector('.ofl-track-trigger')) return;

        const SUBTITLES = {
            '20-Min Fit Call': 'Free 20-min engineering call · Fixed sprint quote in 48h',
            '3-7 Day Engineering Sprint': 'Core RAG, Financial PDF, Postgres RLS or BI · $750–$1,800',
            'Power BI / SQL Analytics Suite': 'PostgreSQL CTEs, DAX & Forecasting · 4–7 Days ($750–$1,800)',
            'Full Production Build': 'Multi-milestone SaaS RLS, Edge YOLOv8 or Portal · $2,500–$6,000'
        };

        selectEl.classList.add('studio-select--enhanced');
        selectEl.setAttribute('tabindex', '-1');
        selectEl.setAttribute('aria-hidden', 'true');
        const legacyChevron = wrap.querySelector('.audit-select-chevron');
        if (legacyChevron) legacyChevron.remove();

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.id = 'ofl-track-trigger';
        trigger.className = 'ofl-track-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.innerHTML = `
            <span class="ofl-track-trigger-left">
                <span class="ofl-track-dot" aria-hidden="true"></span>
                <span class="ofl-track-current"></span>
            </span>
            <i class="fa-solid fa-chevron-down ofl-track-chevron" aria-hidden="true"></i>
        `;

        const menu = document.createElement('div');
        menu.className = 'ofl-track-menu';
        menu.setAttribute('role', 'listbox');
        menu.setAttribute('aria-labelledby', 'ofl-track-trigger');

        function rebuildOptions() {
            const opts = Array.from(selectEl.options);
            menu.innerHTML = opts.map((opt) => {
                const sub = SUBTITLES[opt.value] || 'Custom scoped engineering delivery';
                const selected = opt.value === selectEl.value;
                return `
                    <button type="button" class="ofl-track-option${selected ? ' is-selected' : ''}" role="option" aria-selected="${selected}" data-val="${opt.value.replace(/"/g, '&quot;')}">
                        <span class="ofl-track-opt-copy">
                            <span class="ofl-track-opt-title">${opt.textContent}</span>
                            <span class="ofl-track-opt-sub">${sub}</span>
                        </span>
                        <span class="ofl-track-opt-check" aria-hidden="true">✓</span>
                    </button>
                `;
            }).join('');

            const activeOpt = opts.find((o) => o.value === selectEl.value) || opts[0];
            const curEl = trigger.querySelector('.ofl-track-current');
            if (curEl && activeOpt) curEl.textContent = activeOpt.textContent;
        }

        function setOpen(open) {
            wrap.classList.toggle('is-open', open);
            trigger.setAttribute('aria-expanded', String(open));
        }

        rebuildOptions();
        wrap.appendChild(trigger);
        wrap.appendChild(menu);

        window.OFLSyncTrackDropdown = rebuildOptions;

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!wrap.classList.contains('is-open'));
        });

        menu.addEventListener('click', (e) => {
            const optBtn = e.target.closest('.ofl-track-option');
            if (!optBtn) return;
            selectEl.value = optBtn.dataset.val;
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
            rebuildOptions();
            setOpen(false);
            trigger.focus();
        });

        selectEl.addEventListener('change', rebuildOptions);

        trigger.addEventListener('keydown', (e) => {
            const opts = Array.from(selectEl.options);
            const idx = Math.max(0, opts.findIndex((o) => o.value === selectEl.value));
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const next = e.key === 'ArrowDown'
                    ? (idx + 1) % opts.length
                    : (idx - 1 + opts.length) % opts.length;
                selectEl.value = opts[next].value;
                rebuildOptions();
                setOpen(true);
            } else if (e.key === 'Escape') {
                setOpen(false);
            }
        });

        document.addEventListener('click', (e) => {
            if (!wrap.contains(e.target)) setOpen(false);
        });
    }
    mountEngagementTrackDropdown();

    // 11. Spatial Hysteresis Card Float Controller (prevents boundary vibration on fixed cursor)
    function mountCardFloatHysteresis() {
        const isCoarse = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
        if (isCoarse) return;

        const FLOAT_SELECTOR = [
            '#benchmarks .about-card',
            '#engagements .about-card',
            '#projects-container > .ofl-system-card',
            '#pillars .timeline-content',
            '.ofl-service-card',
            '.ofl-cadence-card',
            '#team .exec-card, #founder .exec-card'
        ].join(', ');

        let activeCard = null;
        let restRect = null;
        let lastX = -9999;
        let lastY = -9999;

        function lockFloat(card) {
            if (!card || card === activeCard) return;
            if (activeCard) activeCard.classList.remove('ofl-card-float');
            const raw = card.getBoundingClientRect();
            restRect = { left: raw.left, top: raw.top, right: raw.right, bottom: raw.bottom };
            activeCard = card;
            activeCard.classList.add('ofl-card-float');
        }

        function releaseFloat() {
            if (activeCard) activeCard.classList.remove('ofl-card-float');
            activeCard = null;
            restRect = null;
        }

        function withinHysteresis(card, x, y) {
            const curr = card.getBoundingClientRect();
            const l = Math.min(curr.left, restRect ? restRect.left : curr.left) - 6;
            const r = Math.max(curr.right, restRect ? restRect.right : curr.right) + 6;
            const t = Math.min(curr.top, restRect ? restRect.top : curr.top) - 6;
            const b = Math.max(curr.bottom, restRect ? restRect.bottom : curr.bottom) + 12;
            return x >= l && x <= r && y >= t && y <= b;
        }

        document.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            lastX = e.clientX;
            lastY = e.clientY;

            const hit = e.target && e.target.closest ? e.target.closest(FLOAT_SELECTOR) : null;
            if (hit && hit !== activeCard) {
                lockFloat(hit);
                return;
            }
            if (activeCard && !withinHysteresis(activeCard, lastX, lastY)) {
                releaseFloat();
                if (hit) lockFloat(hit);
            }
        }, { passive: true });

        window.addEventListener('scroll', () => {
            if (!activeCard) return;
            const curr = activeCard.getBoundingClientRect();
            restRect = { left: curr.left, top: curr.top, right: curr.right, bottom: curr.bottom + 6 };
            if (lastX < curr.left - 6 || lastX > curr.right + 6 || lastY < curr.top - 6 || lastY > curr.bottom + 12) {
                releaseFloat();
            }
        }, { passive: true });

        document.addEventListener('mouseleave', releaseFloat, { passive: true });
        window.addEventListener('blur', releaseFloat, { passive: true });
    }
    mountCardFloatHysteresis();

    // Universal Option D Split Terracotta Index Chip Upgrade across all numbered tags
    function upgradeNumberedTags(root = document) {
        const selectors = [
            '.ofl-pillar-code',
            '.ofl-spec-code',
            '.ofl-note-code',
            '.ofl-practice-code',
            '.ofl-service-code',
            '.ofl-card-code',
            '.ofl-step-code',
            '.ofl-kicker',
            '.tier-card-flex h3',
            '.ofl-process-tier h3'
        ];
        root.querySelectorAll(selectors.join(',')).forEach((el) => {
            if (el.querySelector('.ofl-split-idx')) return;
            const raw = (el.textContent || '').trim();
            const m = raw.match(/^((?:NOTE|CASE|CORE|STEP|INVARIANT)\s+\d{1,2}|\d{1,2})\s*(?:\/\/|·)\s*(.+)$/i);
            if (!m) return;
            const idx = m[1].trim();
            const lbl = m[2].trim();
            const isTierHeading = el.tagName === 'H3';
            const idxSpan = document.createElement('span');
            idxSpan.className = 'ofl-split-idx';
            idxSpan.textContent = idx;
            const lblSpan = document.createElement('span');
            lblSpan.className = 'ofl-split-lbl';
            lblSpan.textContent = lbl;
            el.textContent = '';
            if (isTierHeading) {
                const chip = document.createElement('span');
                chip.className = 'ofl-split-tag';
                chip.appendChild(idxSpan);
                chip.appendChild(lblSpan);
                el.appendChild(chip);
            } else {
                el.classList.add('ofl-split-tag', 'ofl-split-tag--compact');
                el.appendChild(idxSpan);
                el.appendChild(lblSpan);
            }
        });
    }
    window.OFLUpgradeNumberedTags = upgradeNumberedTags;
    upgradeNumberedTags();
    setTimeout(() => upgradeNumberedTags(), 180);

    // 10. Mount uncluttered editorial pen-and-ink spot plates inside sticky left columns
    function mountStickySectionArt() {
        if (!data.renderArtPlate) return;
        const placements = [
            { selector: '#benchmarks .pinned-heading',         art: 'benchmarks', alt: 'Editorial ink illustration of a precision stopwatch over ledger sheets' },
            { selector: '#pillars .pinned-heading',            art: 'engine',     alt: 'Editorial ink illustration of a hand slotting a gear key into a mechanical track' },
            { selector: '#projects .pinned-heading',           art: 'assembly',   alt: 'Editorial ink illustration of an exploded isometric engine assembly' },
            { selector: '#skills .pinned-heading',             art: 'matrix',     alt: 'Editorial ink illustration of stacked geometric polyhedra with calipers on a grid' },
            { selector: '#contact .pinned-heading',            art: 'fitcall',    alt: 'Editorial ink illustration of two hands unrolling a collaborative blueprint scroll' },
            { selector: '#pricing-comparison .pinned-heading', art: 'relay',      alt: 'Editorial ink illustration of a metronome astrolabe guiding punch cards' },
            { selector: '#fit-checklist .pinned-heading',      art: 'fitcall',    alt: 'Editorial ink illustration of collaborative blueprint bridge planning' },
            { selector: '#invariants .pinned-heading',         art: 'matrix',     alt: 'Editorial ink illustration of stacked geometric invariants on a grid' },
            { selector: '#collaboration-spec .pinned-heading', art: 'fitcall',    alt: 'Editorial ink illustration of engineering blueprint collaboration' }
        ];
        placements.forEach(({ selector, art, alt }) => {
            const heading = document.querySelector(selector);
            if (!heading || heading.querySelector('.ofl-pinned-spot-art')) return;
            const slot = document.createElement('div');
            slot.className = 'ofl-pinned-spot-art';
            slot.setAttribute('aria-hidden', 'true');
            slot.innerHTML = data.renderArtPlate(art, alt, 'ofl-pinned-art-figure');
            heading.appendChild(slot);
        });
    }
    mountStickySectionArt();
});
