/* ==========================================================================
   OPENFRONTIER LABS — SHIPPED SYSTEMS & CASE STUDIES PAGE CONTROLLER
   Renders asymmetric Flagship Case Study Dossiers (with grounded proof sheets),
   a clean domain-filterable Archive, reading modals, and Benchmarks Ledger.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.OFLSystemsCatalog;
    if (!data) return;

    const { DOMAINS, SYSTEMS, BENCHMARK_LEDGER } = data;
    const activeSystems = SYSTEMS.filter((s) => s.enabled !== false);
    let currentDomain = 'all';

    // 1. Domain Filter Bar
    const filterTabs = document.getElementById('ofl-systems-filter-tabs');
    const filterCount = document.getElementById('ofl-systems-filter-count');

    if (filterTabs) {
        filterTabs.innerHTML = DOMAINS.map((d) => {
            const count = d.id === 'all'
                ? activeSystems.length
                : activeSystems.filter((s) => s.domain === d.id).length;
            const activeCls = d.id === 'all' ? ' is-active' : '';
            return `<button type="button" class="ofl-filter-pill${activeCls}" data-domain="${d.id}">${d.label} (${count})</button>`;
        }).join('');

        filterTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-filter-pill');
            if (!btn) return;
            currentDomain = btn.dataset.domain || 'all';
            filterTabs.querySelectorAll('.ofl-filter-pill').forEach((p) => {
                p.classList.toggle('is-active', p === btn);
            });
            renderSystems();
        });
    }

    // 2A. Asymmetric Split Dossier Layout for Flagship Systems
    function featuredSplitHTML(sys) {
        const badgeHtml = window.OFLBadges
            ? window.OFLBadges.getHTML(sys.badge)
            : '';
        const metricsHtml = (sys.metrics || [])
            .map((m) => `<span class="ofl-case-metric">${m}</span>`)
            .join('');
        const archHtml = (sys.architecture || [])
            .map((bullet) => `<li>${bullet}</li>`)
            .join('');
        const stackLine = (sys.stack || []).slice(0, 5).join(' · ');
        const proof = sys.proofSnippet || {
            title: 'architecture_trace.txt',
            lines: (sys.flow || []).map((step, idx) => `${idx + 1}. ${step}`)
        };
        const scopeHref = `index.html?track=${encodeURIComponent(sys.trackOption)}&amp;service=${encodeURIComponent(sys.trackLabel)}#contact`;

        return `
            <article class="ofl-featured-split" id="case-${sys.id}" data-sys-id="${sys.id}">
                <div class="ofl-split-main">
                    <div class="ofl-service-top">
                        <div class="ofl-badge-wrap">${badgeHtml}</div>
                        <div class="ofl-service-meta-right">
                            <span class="ofl-service-code">${sys.code}</span>
                            ${sys.repo ? `<a href="${sys.repo}" target="_blank" rel="noopener noreferrer" class="ofl-case-repo-link" aria-label="${sys.title} repository"><i class="fa-brands fa-github"></i> Source ↗</a>` : ''}
                        </div>
                    </div>
                    <h3 class="ofl-split-title">${sys.title}</h3>
                    <p class="ofl-service-tagline">${sys.tagline}</p>
                    <div class="ofl-case-metrics">${metricsHtml}</div>
                    <ul class="ofl-service-deliverables ofl-case-arch">${archHtml}</ul>
                    <div class="ofl-service-footer">
                        ${sys.relatedService ? `<a href="${sys.relatedService.href}" class="ofl-case-service-ref">Related: ${sys.relatedService.label} →</a>` : '<span></span>'}
                        <div class="ofl-service-actions">
                            <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-case" data-sys-id="${sys.id}">Read Dossier</button>
                            ${sys.demo ? `<a href="${sys.demo}" target="_blank" rel="noopener noreferrer" class="ofl-svc-btn ofl-svc-btn--ghost">Live ↗</a>` : ''}
                            <a href="${scopeHref}" class="ofl-svc-btn ofl-svc-btn--primary">Build Similar →</a>
                        </div>
                    </div>
                </div>
                <aside class="ofl-split-aside" aria-label="${sys.title} implementation contract">
                    <div class="ofl-case-proof-sheet">
                        <div class="ofl-case-proof-head">
                            <span class="ofl-proof-dot" aria-hidden="true"></span>
                            <span>${proof.title}</span>
                        </div>
                        <pre class="ofl-case-proof-code">${proof.lines.join('\n')}</pre>
                    </div>
                    <div class="ofl-case-proof-meta">
                        <span class="ofl-case-proof-label">Production Stack</span>
                        <p class="ofl-case-proof-stack">${stackLine}</p>
                    </div>
                </aside>
            </article>
        `;
    }

    // 2B. Crisp Lighter Archive Card (breaks 19-card clone repetition)
    function caseCardHTML(sys) {
        const badgeHtml = window.OFLBadges
            ? window.OFLBadges.getHTML(sys.badge)
            : '';
        const metricsHtml = (sys.metrics || [])
            .map((m) => `<span class="ofl-case-metric">${m}</span>`)
            .join('');
        const archHtml = (sys.architecture || [])
            .slice(0, 2)
            .map((bullet) => `<li>${bullet}</li>`)
            .join('');
        const stackLine = (sys.stack || []).slice(0, 4).join(' · ');
        const scopeHref = `index.html?track=${encodeURIComponent(sys.trackOption)}&amp;service=${encodeURIComponent(sys.trackLabel)}#contact`;

        return `
            <article class="ofl-service-card ofl-case-card" id="case-${sys.id}" data-sys-id="${sys.id}">
                <div>
                    <div class="ofl-service-top">
                        <div class="ofl-badge-wrap">${badgeHtml}</div>
                        <div class="ofl-service-meta-right">
                            <span class="ofl-service-code">${sys.code}</span>
                            ${sys.repo ? `<a href="${sys.repo}" target="_blank" rel="noopener noreferrer" class="ofl-case-repo-link" aria-label="${sys.title} repository"><i class="fa-brands fa-github"></i> Source ↗</a>` : ''}
                        </div>
                    </div>
                    <h3 class="ofl-service-title">${sys.title}</h3>
                    <p class="ofl-service-tagline">${sys.tagline}</p>
                    <div class="ofl-case-metrics">${metricsHtml}</div>
                    <ul class="ofl-service-deliverables ofl-case-arch">${archHtml}</ul>
                    <p class="ofl-service-stack-line"><span>Stack:</span> ${stackLine}</p>
                </div>
                <div class="ofl-service-footer">
                    ${sys.relatedService ? `<a href="${sys.relatedService.href}" class="ofl-case-service-ref">Related: ${sys.relatedService.label} →</a>` : '<span></span>'}
                    <div class="ofl-service-actions">
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-case" data-sys-id="${sys.id}">Read Dossier</button>
                        ${sys.demo ? `<a href="${sys.demo}" target="_blank" rel="noopener noreferrer" class="ofl-svc-btn ofl-svc-btn--ghost">Live ↗</a>` : ''}
                        <a href="${scopeHref}" class="ofl-svc-btn ofl-svc-btn--primary">Build Similar →</a>
                    </div>
                </div>
            </article>
        `;
    }

    const featuredRoot = document.getElementById('ofl-featured-cases');
    const catalogRoot = document.getElementById('ofl-systems-catalog');

    function renderSystems() {
        const filtered = currentDomain === 'all'
            ? activeSystems
            : activeSystems.filter((s) => s.domain === currentDomain);

        if (filterCount) {
            filterCount.textContent = `Showing ${filtered.length} shipped system${filtered.length === 1 ? '' : 's'}`;
        }

        const featuredSection = document.getElementById('featured-showcase');
        if (featuredRoot && featuredSection) {
            const featuredItems = activeSystems.filter((s) => s.featured);
            if (currentDomain === 'all' && featuredItems.length) {
                featuredSection.style.display = '';
                featuredRoot.innerHTML = featuredItems.map((s) => featuredSplitHTML(s)).join('');
            } else {
                featuredSection.style.display = 'none';
            }
        }

        if (catalogRoot) {
            const listItems = currentDomain === 'all'
                ? filtered.filter((s) => !s.featured)
                : filtered;
            const headingTitle = currentDomain === 'all'
                ? 'Production Archive &amp; <em>Systems Index</em>'
                : `${DOMAINS.find((d) => d.id === currentDomain)?.label || 'Domain'} <em>Systems</em>`;

            catalogRoot.innerHTML = `
                <section class="ofl-practice-band">
                    <div class="container">
                        <div class="ofl-practice-header">
                            <div>
                                <span class="ofl-practice-code">PRODUCTION ARCHIVE</span>
                                <h2 class="ofl-practice-title">${headingTitle}</h2>
                            </div>
                            <p class="ofl-practice-sub">
                                Problem context, measured latency and error outcomes, and architecture tradeoffs across shipped production repositories.
                            </p>
                        </div>
                        <div class="ofl-services-grid">
                            ${listItems.map((s) => caseCardHTML(s)).join('')}
                        </div>
                    </div>
                </section>
            `;
        }
    }

    renderSystems();

    // 3. Open Shared Reading Modal Dossier
    function handleInspectClick(e) {
        const btn = e.target.closest('.ofl-inspect-case');
        if (!btn || !window.OFLOpenModal) return;
        const sys = activeSystems.find((s) => s.id === btn.dataset.sysId);
        if (!sys) return;

        window.OFLOpenModal({
            kicker: sys.code,
            title: sys.title,
            lead: sys.tagline,
            metrics: sys.metrics,
            problem: sys.bottleneck,
            points: [
                ...(sys.flow && sys.flow.length ? [`Pipeline: ${sys.flow.join(' -> ')}`] : []),
                ...(sys.architecture || [])
            ],
            track: sys.trackOption,
            serviceLabel: sys.trackLabel,
            scopeUrl: `index.html?track=${encodeURIComponent(sys.trackOption)}&service=${encodeURIComponent(sys.trackLabel)}#contact`,
            repo: sys.repo,
            demo: sys.demo
        });
    }

    featuredRoot?.addEventListener('click', handleInspectClick);
    catalogRoot?.addEventListener('click', handleInspectClick);

    // 4. Render Verified Benchmarks Ledger
    const ledgerEl = document.getElementById('ofl-benchmark-ledger');
    if (ledgerEl && BENCHMARK_LEDGER) {
        ledgerEl.innerHTML = BENCHMARK_LEDGER.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.system}</div>
                    <span class="ofl-fit-entry">${row.metric}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Execution Approach</span>
                    <div class="ofl-fit-text">${row.method}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Verification Check</span>
                    <div class="ofl-fit-text">${row.invariant}</div>
                </div>
            </div>
        `).join('');
    }
});
