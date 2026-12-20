/* ==========================================================================
   OPENFRONTIER LABS · SHIPPED SYSTEMS & CASE STUDIES PAGE CONTROLLER
   Sequential CASE 01..07 ordering (never 01, 03, 02), explicit provenance
   badges (Studio Product / Studio R&D / Prior Engagement), baseline notes,
   and repo/dossier links without misleading login-walled "Live" claims.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.OFLSystemsCatalog;
    if (!data) return;

    const { DOMAINS, SYSTEMS, BENCHMARK_LEDGER } = data;
    const activeSystems = SYSTEMS.filter((s) => s.enabled !== false);
    let currentDomain = 'all';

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
            filterTabs.querySelectorAll('.ofl-filter-pill').forEach((p) => p.classList.toggle('is-active', p === btn));
            renderSystems();
        });
    }

    function caseCardHTML(sys, isCompact) {
        const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(sys.badge) : '';
        const metricsHtml = (sys.metrics || []).map((m) => `<span class="ofl-case-metric">${m}</span>`).join('');
        const flowHtml = (sys.flow || [])
            .map((node, i) => `<span>${node}</span>${i < sys.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
            .join('');
        const archHtml = (sys.architecture || []).slice(0, isCompact ? 2 : 3).map((b) => `<li>${b}</li>`).join('');
        const stackHtml = (sys.stack || []).map((t) => `<span class="ofl-stack-chip">${t}</span>`).join('');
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
                    ${sys.baselineNote ? `<p class="ofl-baseline-note">${sys.baselineNote}</p>` : ''}
                    <div class="ofl-case-metrics">${metricsHtml}</div>
                    <div class="ofl-service-flow" aria-label="System data flow">${flowHtml}</div>
                    <ul class="ofl-service-deliverables ofl-case-arch">${archHtml}</ul>
                    <div class="ofl-service-stack">${stackHtml}</div>
                </div>
                <div class="ofl-service-footer">
                    ${sys.relatedService ? `<a href="${sys.relatedService.href}" class="ofl-case-service-ref">Related: ${sys.relatedService.label} →</a>` : '<span></span>'}
                    <div class="ofl-service-actions">
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-case" data-sys-id="${sys.id}">Read Dossier</button>
                        ${sys.extraLink ? `<a href="${sys.extraLink.href}" target="_blank" rel="noopener noreferrer" class="ofl-svc-btn ofl-svc-btn--ghost">${sys.extraLink.label}</a>` : ''}
                        <a href="${scopeHref}" class="ofl-svc-btn ofl-svc-btn--primary">Book Fit Call →</a>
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
            filterCount.textContent = `Showing ${filtered.length} documented system${filtered.length === 1 ? '' : 's'} (Studio, R&D & Prior Engagements)`;
        }

        const featuredSection = document.getElementById('featured-showcase');
        if (featuredRoot && featuredSection) {
            const featuredItems = activeSystems.filter((s) => s.featured);
            if (currentDomain === 'all' && featuredItems.length) {
                featuredSection.style.display = '';
                featuredRoot.innerHTML = featuredItems.map((s) => caseCardHTML(s, false)).join('');
            } else {
                featuredSection.style.display = 'none';
            }
        }

        if (catalogRoot) {
            const listItems = currentDomain === 'all'
                ? filtered.filter((s) => !s.featured)
                : filtered;
            const headingTitle = currentDomain === 'all'
                ? 'Remaining Systems &amp; <em>Case Studies (03–07)</em>'
                : `${DOMAINS.find((d) => d.id === currentDomain)?.label || 'Domain'} <em>Systems</em>`;

            catalogRoot.innerHTML = `
                <section class="ofl-practice-band">
                    <div class="container">
                        <div class="ofl-practice-header">
                            <div>
                                <span class="ofl-practice-code">02 // SEQUENTIAL ARCHIVE (ORDERED 01–07)</span>
                                <h2 class="ofl-practice-title">${headingTitle}</h2>
                            </div>
                            <p class="ofl-practice-sub">
                                Transparent provenance: Studio builds, personal educational APIs, open-source desktop tools, and verified 2025 prior industry engagements listed separately with exact methods.
                            </p>
                        </div>
                        <div class="ofl-services-grid">
                            ${listItems.map((s) => caseCardHTML(s, true)).join('')}
                        </div>
                    </div>
                </section>
            `;
        }
        if (typeof window.OFLMountFasteners === 'function') {
            window.OFLMountFasteners();
        }
    }

    renderSystems();

    function handleCaseInspect(e) {
        const btn = e.target.closest('.ofl-inspect-case');
        if (!btn || !window.OFLOpenModal) return;
        const sys = activeSystems.find((s) => s.id === btn.dataset.sysId);
        if (!sys) return;

        window.OFLOpenModal({
            kicker: sys.code,
            title: sys.title,
            lead: sys.baselineNote ? `${sys.tagline} (${sys.baselineNote})` : sys.tagline,
            metrics: sys.metrics,
            problem: sys.bottleneck,
            points: sys.architecture,
            track: sys.trackOption,
            serviceLabel: sys.trackLabel,
            scopeUrl: `index.html?track=${encodeURIComponent(sys.trackOption)}&service=${encodeURIComponent(sys.trackLabel)}#contact`,
            repo: sys.repo,
            extraLink: sys.extraLink
        });
    }

    featuredRoot?.addEventListener('click', handleCaseInspect);
    catalogRoot?.addEventListener('click', handleCaseInspect);

    const benchRoot = document.getElementById('ofl-benchmark-ledger');
    if (benchRoot && BENCHMARK_LEDGER) {
        benchRoot.innerHTML = BENCHMARK_LEDGER.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.system}</div>
                    <span class="ofl-fit-entry">${row.metric}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Baseline &amp; Measurement Method</span>
                    <div class="ofl-fit-text">${row.method}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Mandatory Release Invariant</span>
                    <div class="ofl-fit-text">${row.invariant}</div>
                </div>
            </div>
        `).join('');
    }
});
