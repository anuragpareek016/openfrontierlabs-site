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
        const PRINCIPLE_TAGS = ['DETERMINISTIC', 'RLS_LOCKED', 'VERIFIED', 'DIRECT_ET'];
        const principlesArt = data.renderArtPlate
            ? data.renderArtPlate(
                'principles',
                'Editorial ink illustration of a drafting compass over a precision balance scale',
                'ofl-art-plate--principles'
            )
            : `<div class="ofl-spot-wrap">${data.SPOT_ART.principles}</div>`;

        const principlesSec = document.createElement('section');
        principlesSec.id = 'principles';
        principlesSec.className = 'section ofl-editorial-section ofl-principles-spec-sheet';
        const totalPrinciples = data.PRINCIPLES.length;
        principlesSec.innerHTML = `
            <div class="container">
                <div class="pinned-section-wrapper">
                    <div class="pinned-heading ofl-principles-aside">
                        <h2 class="section-title">Our <em>Principles</em></h2>
                        <p class="ofl-pinned-sub">Four practical engineering rules we follow on every project.</p>
                    </div>
                    <div class="section-content">
                        <div class="ofl-editorial-split ofl-principles-split">
                            <div class="ofl-principles-list">
                                ${data.PRINCIPLES.map((p, idx) => `
                                    <div class="ofl-principle-row">
                                        <span class="ofl-pr-cross ofl-pr-cross--tl" aria-hidden="true"></span>
                                        <span class="ofl-pr-cross ofl-pr-cross--tr" aria-hidden="true"></span>
                                        ${idx === totalPrinciples - 1 ? '<span class="ofl-pr-cross ofl-pr-cross--bl" aria-hidden="true"></span><span class="ofl-pr-cross ofl-pr-cross--br" aria-hidden="true"></span>' : ''}
                                        <span class="ofl-principle-num">[${p.num}]</span>
                                        <div class="ofl-principle-copy">
                                            <div class="ofl-principle-head">
                                                <h3>${p.title}</h3>
                                                <span class="ofl-principle-tag">${PRINCIPLE_TAGS[idx] || ''}</span>
                                            </div>
                                            <p>${p.desc}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="ofl-art-pane ofl-principles-art-pane ofl-art-pane--floating" aria-label="Engineering principles studio illustration">
                                <svg class="ofl-principles-draft-svg" viewBox="0 0 520 560" aria-hidden="true"></svg>
                                ${principlesArt}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        benchmarksSec.parentNode.insertBefore(principlesSec, benchmarksSec.nextSibling);

        // Render Option 1 Architectural Drafting Protractor Ring, Axis Crosshairs, 4-Corner + Marks & Figure Caption
        const draftSvg = principlesSec.querySelector('.ofl-principles-draft-svg');
        if (draftSvg) {
            const SVG_NS = 'http://www.w3.org/2000/svg';
            const mk = (tag, attrs) => {
                const n = document.createElementNS(SVG_NS, tag);
                Object.keys(attrs).forEach((k) => n.setAttribute(k, String(attrs[k])));
                return n;
            };

            const cx = 260;
            const cy = 200;
            const rOuter = 148;
            const rInner = 136;

            // Subtle orthogonal drafting axes behind illustration
            draftSvg.appendChild(mk('line', { x1: cx, y1: 38, x2: cx, y2: 514, class: 'ofl-pd-axis' }));
            draftSvg.appendChild(mk('line', { x1: 42, y1: cy, x2: 478, y2: cy, class: 'ofl-pd-axis' }));

            // Concentric protractor rings
            draftSvg.appendChild(mk('circle', { cx, cy, r: rOuter, class: 'ofl-pd-ring' }));
            draftSvg.appendChild(mk('circle', { cx, cy, r: rInner, class: 'ofl-pd-ring ofl-pd-ring--inner' }));

            // 120 fine radial degree ticks (every 3 deg)
            for (let deg = 0; deg < 360; deg += 3) {
                const rad = ((deg - 90) * Math.PI) / 180;
                const isCard = deg % 90 === 0;
                const isMid = !isCard && deg % 15 === 0;
                const len = isCard ? 12 : isMid ? 8.5 : 4.5;
                const r1 = rOuter - len;
                const x1 = cx + r1 * Math.cos(rad);
                const y1 = cy + r1 * Math.sin(rad);
                const x2 = cx + rOuter * Math.cos(rad);
                const y2 = cy + rOuter * Math.sin(rad);
                const cls = isCard
                    ? 'ofl-pd-tick ofl-pd-tick--major'
                    : isMid
                    ? 'ofl-pd-tick ofl-pd-tick--mid'
                    : 'ofl-pd-tick';
                draftSvg.appendChild(mk('line', {
                    x1: x1.toFixed(2),
                    y1: y1.toFixed(2),
                    x2: x2.toFixed(2),
                    y2: y2.toFixed(2),
                    class: cls
                }));
            }

            // Cardinal degree numerals (0°, 90°, 270°) cleanly outside protractor rim
            const degLabels = [
                { text: '0°', x: cx, y: cy - rOuter - 12, anchor: 'middle' },
                { text: '90°', x: cx + rOuter + 14, y: cy + 3, anchor: 'start' },
                { text: '270°', x: cx - rOuter - 14, y: cy + 3, anchor: 'end' }
            ];
            degLabels.forEach((lbl) => {
                const t = mk('text', {
                    x: lbl.x.toFixed(1),
                    y: lbl.y.toFixed(1),
                    'text-anchor': lbl.anchor,
                    class: 'ofl-pd-deg'
                });
                t.textContent = lbl.text;
                draftSvg.appendChild(t);
            });

            // 4-corner outer '+' registration crosshairs
            const corners = [
                [18, 22],
                [502, 22],
                [18, 540],
                [502, 540]
            ];
            corners.forEach(([px, py]) => {
                draftSvg.appendChild(mk('line', { x1: px - 5.5, y1: py, x2: px + 5.5, y2: py, class: 'ofl-pd-cross' }));
                draftSvg.appendChild(mk('line', { x1: px, y1: py - 5.5, x2: px, y2: py + 5.5, class: 'ofl-pd-cross' }));
            });

            // Bottom monospace figure caption centered between bottom '+' marks
            const cap = mk('text', {
                x: cx,
                y: 543,
                'text-anchor': 'middle',
                class: 'ofl-pd-caption'
            });
            cap.textContent = 'FIG. 01 // ENGINEERING AXIOMS';
            draftSvg.appendChild(cap);
        }
    }

    // 6. Inject Interactive "Before -> Pipeline -> After" Bento + "Field Notes" section after #pillars
    const pillarsSec = document.getElementById('pillars');
    if (pillarsSec && data.FIELD_NOTES && data.SPOT_ART) {
        const workflowSec = document.createElement('section');
        workflowSec.id = 'workflow';
        workflowSec.className = 'section ofl-editorial-section';
        const bentoSteps = {
            before: {
                kicker: '01 · MANUAL & FRAGILE WORK',
                title: 'Manual PDFs & brittle AI scripts',
                copy: 'Teams lose hours every week fixing broken spreadsheets, waiting on slow database reports, or babysitting unreliable AI scripts.',
                svg: data.renderArtPlate ? data.renderArtPlate('workflow-before', 'Wide editorial ink illustration of cascading financial ledgers, punch cards, astrolabe, and metronome', 'ofl-bento-plate ofl-bento-plate--wide') : data.SPOT_ART.bento.before
            },
            pipeline: {
                kicker: '02 · RELIABLE ENGINE',
                title: 'Structured data processing & strict security',
                copy: 'AI handles messy text, while structured Python pipelines, smart search, and database-level access rules guarantee accurate math and strict data isolation.',
                svg: data.renderArtPlate ? data.renderArtPlate('workflow-pipeline', 'Wide editorial ink illustration of an engineer hand slotting a gear key into a precision rail, vector polyhedron lattice, and locked database cylinder', 'ofl-bento-plate ofl-bento-plate--wide') : data.SPOT_ART.bento.pipeline
            },
            after: {
                kicker: '03 · VERIFIED RESULTS',
                title: 'Tested APIs & executive dashboards',
                copy: 'Accounting-ready exports, cited AI answers, and Power BI dashboards—all verified by automated quality checks before delivery.',
                svg: data.renderArtPlate ? data.renderArtPlate('workflow-after', 'Wide editorial ink illustration of an exploded crystal prism engine, precision balance scale, ascending analytics chart, and verified telemetry cards', 'ofl-bento-plate ofl-bento-plate--wide') : data.SPOT_ART.bento.after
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
                            <button type="button" class="ofl-bento-tab is-active" data-step="before">01 Manual Work</button>
                            <button type="button" class="ofl-bento-tab" data-step="pipeline">02 Core Engine</button>
                            <button type="button" class="ofl-bento-tab" data-step="after">03 Verified Results</button>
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
                'field-notes-tall',
                'Tall editorial ink illustration of an open technical field notebook and magnifying loupe rising into coordinate grids, geodesic vector graphs, and an optical calibration lens',
                'ofl-art-plate--journal ofl-art-plate--tall'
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
                    kicker: `${proj.typeLabel ? proj.typeLabel.toUpperCase() : 'SYSTEM CARD'} · ${(proj.stack || []).slice(0, 2).join(' · ').toUpperCase()}`,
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
                        AI automation, data systems, and software studio based in Guwahati, Assam, India. We build reliable backends, financial document tools, business dashboards, and vision systems · 4+ hrs daily US Eastern Time overlap.
                    </p>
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
                    <a href="${legalSubPrefix}#principles">Engineering Principles</a>
                    <a href="${legalSubPrefix}#notes">Field Notes</a>
                </div>
                <div class="ofl-footer-col">
                    <h4>Direct Channels</h4>
                    <a href="mailto:anuragpareek@openfrontierlabs.tech">anuragpareek@openfrontierlabs.tech</a>
                    <a href="https://www.linkedin.com/in/anuragpareek016/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                    <a href="https://github.com/anuragpareek016" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <a href="${basePrefix}index.html#contact">Book 20-Min Fit Call →</a>
                </div>
                <div class="ofl-footer-vignette" aria-hidden="true">
                    <figure class="ofl-footer-vignette-plate">
                        <img src="${basePrefix}assets/images/editorial/art-fitcall-light.webp" alt="" class="ofl-footer-vignette-img ofl-art-img--light" loading="lazy" decoding="async">
                        <img src="${basePrefix}assets/images/editorial/art-fitcall-dark.webp" alt="" class="ofl-footer-vignette-img ofl-art-img--dark" loading="lazy" decoding="async">
                    </figure>
                </div>
            </div>
            <div class="ofl-footer-horizon-stage">
                <div class="ofl-horizon-svg-wrap" aria-hidden="true">
                    <svg class="ofl-horizon-svg" viewBox="0 0 1440 60" preserveAspectRatio="xMidYMax slice">
                        <path id="ofl-horizon-orbit-path" class="ofl-horizon-arc-main" d="M -30 56 Q 720 4 1470 56"></path>
                        <path id="ofl-horizon-inner-path" class="ofl-horizon-arc-inner" d="M -30 66 Q 720 14 1470 66"></path>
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

    // 9b. Tactile Studio Fasteners (clean 3-piece set: Tape, Staple, and Corner Pin Dot)
    function mountTactileFasteners() {
        const FASTENER_CLASSES = [
            'ofl-taped',
            'ofl-stapled',
            'ofl-tack-pinned'
        ];

        const tagFastener = (el, kind) => {
            if (!el) return;
            if (FASTENER_CLASSES.some((cls) => el.classList.contains(cls))) {
                return;
            }
            el.classList.add(kind);
        };

        // Core Ledger Panels
        tagFastener(document.querySelector('#skills .ofl-spec-matrix, #skills-container'), 'ofl-tack-pinned');
        tagFastener(document.querySelector('#workflow .ofl-bento-card'), 'ofl-stapled');
        tagFastener(document.querySelector('#team .exec-card, #founder .exec-card'), 'ofl-tack-pinned');
        tagFastener(document.querySelector('.ofl-founder-profile-banner'), 'ofl-taped');

        // Home Benchmarks (4 cards)
        const benchCycle = ['ofl-taped', 'ofl-stapled', 'ofl-tack-pinned'];
        document.querySelectorAll('#benchmarks .about-card').forEach((card, i) => {
            tagFastener(card, benchCycle[i % benchCycle.length]);
        });

        // Home Core Pillars (4 timeline cards)
        const pillarCycle = ['ofl-tack-pinned', 'ofl-stapled', 'ofl-taped'];
        document.querySelectorAll('#pillars .timeline-content').forEach((card, i) => {
            tagFastener(card, pillarCycle[i % pillarCycle.length]);
        });

        // Home Shipped Systems (pastel cards)
        const projectCycle = ['ofl-taped', 'ofl-tack-pinned', 'ofl-stapled'];
        document.querySelectorAll('#projects-container > .ofl-system-card').forEach((card, i) => {
            tagFastener(card, projectCycle[i % projectCycle.length]);
        });

        // Home Engagement Tiers (3 cards)
        const tierCycle = ['ofl-taped', 'ofl-stapled', 'ofl-tack-pinned'];
        document.querySelectorAll('#engagements .about-card').forEach((card, i) => {
            tagFastener(card, tierCycle[i % tierCycle.length]);
        });

        // Process & Research Cadence / Invariant Cards
        const cadenceCycle = ['ofl-stapled', 'ofl-taped', 'ofl-tack-pinned'];
        document.querySelectorAll('.ofl-cadence-card').forEach((card, i) => {
            tagFastener(card, cadenceCycle[i % cadenceCycle.length]);
        });

        // Multi-page Service, System Case, Dispatch & About Track Cards
        const pathSeed = Array.from(window.location.pathname || 'page').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const multiCycle = ['ofl-taped', 'ofl-stapled', 'ofl-tack-pinned'];
        document.querySelectorAll('.ofl-service-card').forEach((card, i) => {
            const kind = multiCycle[(i + pathSeed) % multiCycle.length];
            tagFastener(card, kind);
        });

        // Legal / Fit comparison tables
        const fitCycle = ['ofl-taped', 'ofl-stapled', 'ofl-tack-pinned'];
        document.querySelectorAll('.ofl-fit-card').forEach((card, i) => {
            tagFastener(card, fitCycle[i % fitCycle.length]);
        });

        document.querySelectorAll('.ofl-taped').forEach((el) => {
            if (el.querySelector(':scope > .ofl-tape-strip')) return;
            const tapeL = document.createElement('span');
            tapeL.className = 'ofl-tape-strip ofl-tape-strip--left';
            tapeL.setAttribute('aria-hidden', 'true');
            el.appendChild(tapeL);
        });

        document.querySelectorAll('.ofl-stapled').forEach((el) => {
            if (el.querySelector(':scope > .ofl-staple-pin')) return;
            const pin = document.createElement('span');
            pin.className = 'ofl-staple-pin';
            pin.setAttribute('aria-hidden', 'true');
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

    // 9b-2. Contact Section (#contact) — Option 1: Split Atelier Desk
    function mountContactAtelierDesk() {
        const contactSec = document.getElementById('contact');
        if (!contactSec || contactSec.dataset.oflAtelierReady === '1') return;
        const wrapper = contactSec.querySelector('.pinned-section-wrapper');
        const auditCard = contactSec.querySelector('.audit-card');
        if (!wrapper || !auditCard) return;

        contactSec.dataset.oflAtelierReady = '1';
        contactSec.classList.add('ofl-contact-atelier-ready');
        wrapper.classList.add('ofl-contact-atelier-split');

        const basePrefix = document.body.dataset.oflAbs === '1' ? '/' : (window.location.pathname.includes('/notes/') ? '../' : '');
        if (!wrapper.querySelector('.ofl-contact-atelier-aside')) {
            const aside = document.createElement('div');
            aside.className = 'ofl-contact-atelier-aside';
            aside.innerHTML = `
                <div class="ofl-contact-heading-row">
                    <h2 class="section-title">Book Fit Call</h2>
                    <span class="ofl-contact-title-bar" aria-hidden="true"></span>
                </div>
                <p class="ofl-contact-atelier-sub">
                    Schedule a free technical briefing with our engineering desk. Reply within 24 hours · concrete technical plan within 48 hours.
                </p>
                <div class="ofl-contact-art-frame" aria-label="Architecture fit call illustration">
                    <span class="ofl-contact-cross ofl-contact-cross--tl" aria-hidden="true"></span>
                    <span class="ofl-contact-cross ofl-contact-cross--tr" aria-hidden="true"></span>
                    <span class="ofl-contact-cross ofl-contact-cross--bl" aria-hidden="true"></span>
                    <span class="ofl-contact-cross ofl-contact-cross--br" aria-hidden="true"></span>
                    <figure class="ofl-art-plate ofl-art-plate--fitcall">
                        <img src="${basePrefix}assets/images/editorial/art-fitcall-light.webp" alt="Editorial ink illustration of architectural hands drafting a bridge blueprint with a fountain pen" class="ofl-art-img ofl-art-img--light" loading="lazy" decoding="async">
                        <img src="${basePrefix}assets/images/editorial/art-fitcall-dark.webp" alt="Editorial ink illustration of architectural hands drafting a bridge blueprint with a fountain pen" class="ofl-art-img ofl-art-img--dark" loading="lazy" decoding="async">
                    </figure>
                </div>
                <span class="ofl-contact-fig-caption">FIG. 02 // ARCHITECTURE FIT CALL</span>
            `;
            wrapper.insertBefore(aside, wrapper.firstChild);
        }

        // Remove legacy pin dot and add 4-corner crisp hairline L-crop registration brackets
        auditCard.classList.remove('ofl-tack-pinned');
        auditCard.querySelectorAll(':scope > .ofl-tack-pin').forEach((el) => el.remove());
        if (!auditCard.querySelector(':scope > .ofl-audit-crops')) {
            const crops = document.createElement('div');
            crops.className = 'ofl-audit-crops';
            crops.setAttribute('aria-hidden', 'true');
            crops.innerHTML = `
                <span class="ofl-audit-crop ofl-audit-crop--tl"></span>
                <span class="ofl-audit-crop ofl-audit-crop--tr"></span>
                <span class="ofl-audit-crop ofl-audit-crop--bl"></span>
                <span class="ofl-audit-crop ofl-audit-crop--br"></span>
            `;
            auditCard.appendChild(crops);
        }

        // Upgrade the 4 form labels with numbered monospace prefixes (01 // .. 04 //)
        const labelPrefixes = {
            name: '01 //',
            email: '02 //',
            track: '03 //',
            message: '04 //'
        };
        Object.entries(labelPrefixes).forEach(([forId, prefix]) => {
            const lbl = auditCard.querySelector(`label[for="${forId}"]`);
            if (!lbl || lbl.querySelector('.ofl-field-idx')) return;
            const idxSpan = document.createElement('span');
            idxSpan.className = 'ofl-field-idx';
            idxSpan.textContent = prefix;
            lbl.insertBefore(document.createTextNode(' '), lbl.firstChild);
            lbl.insertBefore(idxSpan, lbl.firstChild);
        });
    }
    mountContactAtelierDesk();

    // 9c. Hero Astrolabe Left-Arc Wordmark ("OPEN FRONTIER LABS" on 720x720 outer planetary ring)
    function mountHeroArcWordmark() {
        const heroContainer = document.getElementById('hero-profile-container');
        const heroSvg = document.getElementById('ofl-hero-mark');
        if (!heroContainer || !heroSvg) return;

        const SVG_NS = 'http://www.w3.org/2000/svg';
        const WORD = 'OPEN FRONTIER LABS';
        const RING_CX = 360;
        const RING_CY = 360;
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
            // Exact concentric outer planetary channel (R=296 inside 720x720 chronometer bezel)
            const rArc = 296;
            // Exact 88 deg span (-44 deg 'O' center -> +44 deg 'S' center), leaving 15+ deg clear of both brackets
            const targetSpanRad = (88 * Math.PI) / 180;

            const probe = document.createElementNS(SVG_NS, 'text');
            probe.setAttribute('class', 'ofl-arc-ch');
            probe.setAttribute('x', '0');
            probe.setAttribute('y', '-900');
            probe.setAttribute('opacity', '0');
            probe.textContent = WORD;
            heroSvg.appendChild(probe);

            const centers = [];
            let measured = false;
            try {
                if ((probe.getComputedTextLength() || 0) > 10) {
                    let fallbackCursor = 0;
                    for (let i = 0; i < WORD.length; i++) {
                        if (WORD[i] === ' ') {
                            centers.push({ ch: ' ', mid: fallbackCursor + 12 });
                            fallbackCursor += 24;
                            continue;
                        }
                        const ext = probe.getExtentOfChar(i);
                        const mid = ext.x + ext.width * 0.5;
                        centers.push({ ch: WORD[i], mid, left: ext.x, right: ext.x + ext.width });
                        fallbackCursor = ext.x + ext.width;
                    }
                    measured = centers.some((c) => c.ch !== ' ' && Number.isFinite(c.mid));
                }
            } catch (_) {
                measured = false;
            }
            probe.remove();

            if (!measured) {
                centers.length = 0;
                const step = 25;
                for (let i = 0; i < WORD.length; i++) {
                    centers.push({ ch: WORD[i], mid: i * step + step * 0.5 });
                }
            }

            // Normalize strictly against actual measured first/last glyph centers
            // (prevents Chrome/WebKit letter-spacing vs getComputedTextLength skew)
            const visible = centers.filter((c) => c.ch !== ' ');
            const firstMid = visible.length ? visible[0].mid : 0;
            const lastMid = visible.length ? visible[visible.length - 1].mid : 1;
            const actualSpan = Math.max(1, lastMid - firstMid);

            arcGroup.innerHTML = '';
            letterEntries = [];

            centers.forEach((item, idx) => {
                if (item.ch === ' ') return;
                const norm = ((item.mid - firstMid) / actualSpan) - 0.5;
                const angle = norm * targetSpanRad;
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

            document.addEventListener('pointermove', (e) => {
                if (e.pointerType === 'touch' || !letterEntries.length) return;
                if (heroContainer.classList.contains('is-dragging')) return;
                const svgRect = heroSvg.getBoundingClientRect();
                if (!svgRect.width || !svgRect.height) return;
                const scale = svgRect.width / 720;
                const cx = svgRect.left + RING_CX * scale;
                const cy = svgRect.top + RING_CY * scale;
                const rArcPx = 296 * scale;
                const px = e.clientX;
                const py = e.clientY;
                if (Math.hypot(px - cx, py - cy) > rArcPx + 120) {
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
                    const influence = Math.exp(-(dist * dist) / (68 * 68));
                    if (influence > 0.04) {
                        anyActive = true;
                        const lift = (-7.5 * influence).toFixed(2);
                        const scl = (1 + 0.08 * influence).toFixed(3);
                        motion.style.transform = `translateY(${lift}px) scale(${scl})`;
                    } else {
                        motion.style.transform = '';
                    }
                    if (influence > 0.28) {
                        anyActive = true;
                        txt.style.fill = isLight ? '#c25937' : '#d97757';
                        txt.style.filter = isLight
                            ? `drop-shadow(0 3px 8px rgba(194, 89, 55, ${(influence * 0.25).toFixed(2)}))`
                            : `drop-shadow(0 3px 10px rgba(217, 119, 87, ${(influence * 0.42).toFixed(2)}))`;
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
                        { transform: 'translateY(-6px) scale(1.07)' },
                        { transform: 'translateY(0px) scale(1)' }
                    ],
                    { duration: 500, delay: idx * 18, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                );
                txt.animate(
                    [
                        { filter: 'none' },
                        { filter: `drop-shadow(0 0 8px ${col})` },
                        { filter: 'none' }
                    ],
                    { duration: 500, delay: idx * 18, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
            '20-Min Fit Call': 'Free 20-min call · Fixed project quote in 48h',
            '3-7 Day Engineering Sprint': 'AI search, PDF automation, secure backend or BI · $750–$1,800',
            'Power BI / SQL Analytics Suite': 'Custom dashboards, SQL reporting & forecasting · 4–7 Days ($750–$1,800)',
            'Full Production Build': 'Multi-milestone SaaS platform, Vision AI or Portal · $2,500–$6,000'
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

    // Sticky left-column headings intentionally stay clean & typographic (no small spot art below titles)
});
