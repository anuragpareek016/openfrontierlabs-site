/* ==========================================================================
   OPENFRONTIER LABS — SERVICES CATALOG PAGE CONTROLLER
   Spotlights 5 Core Flagship Services + 7 Also-Available capabilities,
   plain-English outcome lines above technical details, and Fit Call booking.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const catalog = window.OFLServicesCatalog;
    if (!catalog) return;

    const { PRACTICES, SCENARIOS, SERVICES, FIT_MATRIX } = catalog;
    const activeServices = SERVICES.filter((s) => s.enabled !== false);
    const coreServices = activeServices.filter((s) => s.tier === 'core');
    const secondaryServices = activeServices.filter((s) => s.tier !== 'core');

    const scenarioContainer = document.getElementById('ofl-scenario-pills');
    const scenarioNote = document.getElementById('ofl-matcher-note');
    let currentPractice = 'all';

    if (scenarioContainer) {
        scenarioContainer.innerHTML = SCENARIOS.map((sc) => `
            <button type="button" class="ofl-scenario-pill" data-practice="${sc.practice}" data-scenario="${sc.id}">
                ${sc.label}
            </button>
        `).join('');

        scenarioContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-scenario-pill');
            if (!btn) return;
            const sc = SCENARIOS.find((x) => x.id === btn.dataset.scenario);
            scenarioContainer.querySelectorAll('.ofl-scenario-pill').forEach((p) => p.classList.remove('is-active'));
            btn.classList.add('is-active');
            if (sc && scenarioNote) scenarioNote.textContent = sc.note;
            applyFilter(btn.dataset.practice, true);
        });
    }

    const filterTabs = document.getElementById('ofl-filter-tabs');
    const filterCount = document.getElementById('ofl-filter-count');

    if (filterTabs) {
        const tabsHTML = [
            `<button type="button" class="ofl-filter-pill is-active" data-filter="all">5 Core + ${secondaryServices.length} Also Available</button>`,
            `<button type="button" class="ofl-filter-pill" data-filter="core">Core Flagship (${coreServices.length})</button>`,
            ...PRACTICES.map((p) => {
                const cnt = activeServices.filter((s) => s.practice === p.id).length;
                const shortLabel = p.code.split('//')[1]?.trim() || p.id;
                return `<button type="button" class="ofl-filter-pill" data-filter="${p.id}">${shortLabel} (${cnt})</button>`;
            })
        ];
        filterTabs.innerHTML = tabsHTML.join('');

        filterTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-filter-pill');
            if (!btn) return;
            scenarioContainer?.querySelectorAll('.ofl-scenario-pill').forEach((p) => p.classList.remove('is-active'));
            applyFilter(btn.dataset.filter, false);
        });
    }

    const root = document.getElementById('services-catalog-root');

    function serviceCardHTML(svc) {
        const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(svc.badge) : '';
        const flowHtml = (svc.flow || [])
            .map((node, i) => `<span>${node}</span>${i < svc.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
            .join('');
        const delivHtml = (svc.deliverables || []).map((item) => `<li>${item}</li>`).join('');
        const stackHtml = (svc.stack || []).map((t) => `<span class="ofl-stack-chip">#${t}</span>`).join('');
        const trackQuery = encodeURIComponent(svc.trackOption || '20-Min Fit Call');
        const labelQuery = encodeURIComponent(svc.trackLabel || svc.title);

        return `
            <article class="ofl-service-card" id="svc-${svc.id}" data-practice="${svc.practice}" data-svc-id="${svc.id}">
                <div>
                    <div class="ofl-service-top">
                        <div class="ofl-badge-wrap">${badgeHtml}</div>
                        <div class="ofl-service-meta-right">
                            <span class="ofl-service-code">${svc.code}</span>
                            <span class="ofl-service-sla">${svc.sla}</span>
                        </div>
                    </div>
                    <h3 class="ofl-service-title">${svc.title}</h3>
                    ${svc.outcome ? `<p class="ofl-outcome-line"><strong>Outcome:</strong> ${svc.outcome}</p>` : ''}
                    <p class="ofl-service-tagline">${svc.tagline}</p>
                    <div class="ofl-service-flow" aria-label="Architecture pipeline">${flowHtml}</div>
                    <ul class="ofl-service-deliverables">${delivHtml}</ul>
                    <div class="ofl-service-stack">${stackHtml}</div>
                </div>
                <div class="ofl-service-footer">
                    <span class="ofl-service-timing">${svc.timeline} · ${svc.entryTier}</span>
                    <div class="ofl-service-actions">
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-svc" data-svc-id="${svc.id}">Blueprint</button>
                        <a href="index.html?track=${trackQuery}&amp;service=${labelQuery}#contact" class="ofl-svc-btn ofl-svc-btn--primary">Book Fit Call →</a>
                    </div>
                </div>
            </article>
        `;
    }

    function renderCatalog() {
        if (!root) return;

        let html = '';
        let totalShown = 0;

        if (currentPractice === 'all' || currentPractice === 'core') {
            totalShown += coreServices.length;
            html += `
                <section class="ofl-practice-band ofl-practice-band--ink" id="core-flagship-services">
                    <div class="container">
                        <div class="ofl-practice-header">
                            <div>
                                <span class="ofl-practice-code">01 // FIVE CORE SPECIALIST SERVICES</span>
                                <h2 class="ofl-practice-title">Core Flagship <em>Tracks</em></h2>
                            </div>
                            <p class="ofl-practice-sub">
                                Every capability below backs one strict thesis: AI handles unstructured reasoning; deterministic Python, schemas, and PostgreSQL enforce correctness. Start with a free 20-min fit call.
                            </p>
                        </div>
                        <div class="ofl-services-grid">
                            ${coreServices.map(serviceCardHTML).join('')}
                        </div>
                    </div>
                </section>
            `;

            if (currentPractice === 'all' && secondaryServices.length) {
                totalShown += secondaryServices.length;
                html += `
                    <section class="ofl-practice-band ofl-practice-band--sand" id="also-available-services">
                        <div class="container">
                            <div class="ofl-practice-header">
                                <div>
                                    <span class="ofl-practice-code">02 // ALSO AVAILABLE · SPECIALIZED CAPABILITIES</span>
                                    <h2 class="ofl-practice-title">Secondary &amp; <em>Adjacent Workflows</em></h2>
                                </div>
                                <p class="ofl-practice-sub">
                                    Proven integrations and domain modules frequently bundled into core FastAPI, PDF, or BI sprints when client teams need end-to-end continuity.
                                </p>
                            </div>
                            <div class="ofl-services-grid ofl-services-grid--triple">
                                ${secondaryServices.map(serviceCardHTML).join('')}
                            </div>
                        </div>
                    </section>
                `;
            }
        } else {
            const visiblePractices = PRACTICES.filter((p) => p.id === currentPractice);
            html = visiblePractices.map((practice) => {
                const items = activeServices.filter((s) => s.practice === practice.id);
                if (!items.length) return '';
                totalShown += items.length;
                const bandClass = practice.tone === 'ink'
                    ? 'ofl-practice-band ofl-practice-band--ink'
                    : practice.tone === 'sand'
                        ? 'ofl-practice-band ofl-practice-band--sand'
                        : 'ofl-practice-band';
                const gridClass = items.length === 3 ? 'ofl-services-grid ofl-services-grid--triple' : 'ofl-services-grid';

                return `
                    <section class="${bandClass}" id="practice-${practice.id}">
                        <div class="container">
                            <div class="ofl-practice-header">
                                <div>
                                    <span class="ofl-practice-code">${practice.code}</span>
                                    <h2 class="ofl-practice-title">${practice.title}</h2>
                                </div>
                                <p class="ofl-practice-sub">${practice.subtitle}</p>
                            </div>
                            <div class="${gridClass}">
                                ${items.map(serviceCardHTML).join('')}
                            </div>
                        </div>
                    </section>
                `;
            }).join('');
        }

        root.innerHTML = html;

        if (filterCount) {
            filterCount.textContent = currentPractice === 'all'
                ? `Showing ${coreServices.length} Core Flagship + ${secondaryServices.length} Also Available`
                : `Showing ${totalShown} service${totalShown === 1 ? '' : 's'}`;
        }
        if (typeof window.OFLMountFasteners === 'function') {
            window.OFLMountFasteners();
        }
    }

    function applyFilter(practiceId, shouldScroll) {
        currentPractice = practiceId || 'all';
        filterTabs?.querySelectorAll('.ofl-filter-pill').forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.filter === currentPractice);
        });
        renderCatalog();
        if (shouldScroll && root) {
            const firstBand = root.querySelector('.ofl-practice-band');
            if (firstBand) firstBand.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    renderCatalog();

    root?.addEventListener('click', (e) => {
        const btn = e.target.closest('.ofl-inspect-svc');
        if (!btn || !window.OFLOpenModal) return;
        const svc = activeServices.find((s) => s.id === btn.dataset.svcId);
        if (!svc) return;

        window.OFLOpenModal({
            kicker: `${svc.code} · ${svc.timeline.toUpperCase()}`,
            title: svc.title,
            lead: svc.outcome ? `${svc.outcome} ${svc.tagline}` : svc.tagline,
            metrics: [svc.sla, svc.entryTier, ...svc.stack.slice(0, 3).map((t) => `#${t}`)],
            problem: svc.bottleneck,
            points: [
                svc.architecture,
                ...svc.deliverables.map((d) => `Deliverable: ${d}`),
                ...(svc.antiPatterns || []).map((a) => `Guardrail: ${a}`)
            ],
            track: svc.trackOption,
            serviceLabel: svc.trackLabel || svc.title,
            scopeUrl: `index.html?track=${encodeURIComponent(svc.trackOption)}&service=${encodeURIComponent(svc.trackLabel || svc.title)}#contact`,
            repo: svc.proof?.url
        });
    });

    const fitContainer = document.getElementById('ofl-fit-matrix');
    if (fitContainer && FIT_MATRIX) {
        fitContainer.innerHTML = FIT_MATRIX.map((row) => `
            <div class="ofl-fit-row">
                <div>
                    <div class="ofl-fit-tier">${row.tier}</div>
                    <span class="ofl-fit-entry">${row.entry}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Best For</span>
                    <div class="ofl-fit-text">${row.bestFor}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Timeline</span>
                    <div class="ofl-fit-text">${row.timeline}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Deliverables &amp; Clarity</span>
                    <div class="ofl-fit-text">${row.artifacts}</div>
                </div>
            </div>
        `).join('');
    }
});
