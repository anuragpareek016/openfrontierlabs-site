/* ==========================================================================
   OPENFRONTIER LABS — SERVICES CATALOG PAGE CONTROLLER
   Renders modular 12-service catalog, bottleneck scenario matcher, practice
   filtering, comparison matrix, and reading drawer blueprints.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const catalog = window.OFLServicesCatalog;
    if (!catalog) return;

    const { PRACTICES, SCENARIOS, SERVICES, FIT_MATRIX } = catalog;
    const activeServices = SERVICES.filter((s) => s.enabled !== false);

    // 1. Render Bottleneck Scenario Matcher pills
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

    // 2. Render Sticky Practice Filter Bar
    const filterTabs = document.getElementById('ofl-filter-tabs');
    const filterCount = document.getElementById('ofl-filter-count');

    if (filterTabs) {
        const tabsHTML = [
            `<button type="button" class="ofl-filter-pill is-active" data-filter="all">All Services (${activeServices.length})</button>`,
            ...PRACTICES.map((p) => {
                const cnt = activeServices.filter((s) => s.practice === p.id).length;
                const shortLabel = p.code.split('//')[0].trim() + ' · ' + p.id.replace('-', ' & ').toUpperCase();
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

    // 3. Render Practices & Detailed Service Cards
    const root = document.getElementById('services-catalog-root');

    function serviceCardHTML(svc) {
        const badgeHtml = window.OFLBadges
            ? window.OFLBadges.getHTML(svc.badge)
            : '';
        const flowHtml = (svc.flow || [])
            .map((node, i) => `<span>${node}</span>${i < svc.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
            .join('');
        const delivHtml = (svc.deliverables || [])
            .map((item) => `<li>${item}</li>`)
            .join('');
        const stackHtml = (svc.stack || [])
            .map((t) => `<span class="ofl-stack-chip">#${t}</span>`)
            .join('');
        const trackQuery = encodeURIComponent(svc.trackOption || '48-Hr System Audit');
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
                    <p class="ofl-service-tagline">${svc.tagline}</p>
                    <div class="ofl-service-flow" aria-label="Architecture pipeline">${flowHtml}</div>
                    <ul class="ofl-service-deliverables">${delivHtml}</ul>
                    <div class="ofl-service-stack">${stackHtml}</div>
                </div>
                <div class="ofl-service-footer">
                    <span class="ofl-service-timing">${svc.timeline} · ${svc.entryTier}</span>
                    <div class="ofl-service-actions">
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-svc" data-svc-id="${svc.id}">Inspect Blueprint</button>
                        <a href="index.html?track=${trackQuery}&amp;service=${labelQuery}#contact" class="ofl-svc-btn ofl-svc-btn--primary">Scope Build →</a>
                    </div>
                </div>
            </article>
        `;
    }

    function renderCatalog() {
        if (!root) return;
        const visiblePractices = currentPractice === 'all'
            ? PRACTICES
            : PRACTICES.filter((p) => p.id === currentPractice);

        let totalShown = 0;
        root.innerHTML = visiblePractices.map((practice) => {
            const items = activeServices.filter((s) => s.practice === practice.id);
            if (!items.length) return '';
            totalShown += items.length;
            const bandClass = practice.tone === 'ink'
                ? 'ofl-practice-band ofl-practice-band--ink'
                : practice.tone === 'sand'
                    ? 'ofl-practice-band ofl-practice-band--sand'
                    : 'ofl-practice-band';
            const gridClass = items.length === 3
                ? 'ofl-services-grid ofl-services-grid--triple'
                : 'ofl-services-grid';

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

        if (filterCount) {
            filterCount.textContent = `Showing ${totalShown} engineered service${totalShown === 1 ? '' : 's'}`;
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
            if (firstBand) {
                firstBand.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    renderCatalog();

    // Open Shared Anthropic Blueprint Drawer when Inspect Blueprint clicked
    root?.addEventListener('click', (e) => {
        const btn = e.target.closest('.ofl-inspect-svc');
        if (!btn || !window.OFLOpenModal) return;
        const svc = activeServices.find((s) => s.id === btn.dataset.svcId);
        if (!svc) return;

        window.OFLOpenModal({
            kicker: `${svc.code} · ${svc.timeline.toUpperCase()}`,
            title: svc.title,
            lead: svc.tagline,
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

    // 4. Render Comparison Fit Matrix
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
                    <span class="ofl-fit-cell-label">Engineering Artifacts</span>
                    <div class="ofl-fit-text">${row.artifacts}</div>
                </div>
            </div>
        `).join('');
    }
});
