/* ==========================================================================
   OPENFRONTIER LABS · ENGINEERING FIELD NOTES CONTROLLER (research.html)
   Renders dated, cited technical dispatches, standalone note links, modal
   inspection, tradeoff ledger, and deterministic verification invariants.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.OFLResearchCatalog;
    if (!data) return;

    const { TOPICS, DISPATCHES, TRADEOFF_DECISIONS, VERIFICATION_HARNESS } = data;
    const activeDispatches = DISPATCHES.filter((d) => d.enabled !== false);
    let currentTopic = 'all';

    const filterTabs = document.getElementById('ofl-research-filter-tabs');
    const filterCount = document.getElementById('ofl-research-filter-count');

    if (filterTabs && TOPICS) {
        filterTabs.innerHTML = TOPICS.map((t) => {
            const count = t.id === 'all'
                ? activeDispatches.length
                : activeDispatches.filter((d) => d.topic === t.id).length;
            const activeCls = t.id === 'all' ? ' is-active' : '';
            return `<button type="button" class="ofl-filter-pill${activeCls}" data-topic="${t.id}">${t.label} (${count})</button>`;
        }).join('');

        filterTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-filter-pill');
            if (!btn) return;
            currentTopic = btn.dataset.topic || 'all';
            filterTabs.querySelectorAll('.ofl-filter-pill').forEach((p) => p.classList.toggle('is-active', p === btn));
            renderDispatches();
        });
    }

    function dispatchCardHTML(d, isCompact) {
        const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(d.badge) : '';
        const metricsHtml = (d.metrics || []).map((m) => `<span class="ofl-case-metric">${m}</span>`).join('');
        const flowHtml = (d.flow || [])
            .map((node, i) => `<span>${node}</span>${i < d.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
            .join('');
        const archHtml = (d.architecture || []).slice(0, isCompact ? 2 : 3).map((b) => `<li>${b}</li>`).join('');
        const stackHtml = (d.stack || []).map((s) => `<span class="ofl-stack-chip">#${s}</span>`).join('');
        const scopeHref = `index.html?track=${encodeURIComponent(d.trackOption)}&amp;service=${encodeURIComponent(d.trackLabel)}#contact`;

        return `
            <article class="ofl-service-card ofl-dispatch-card" id="dispatch-${d.id}" data-dispatch-id="${d.id}">
                <div>
                    <div class="ofl-service-top">
                        <div class="ofl-badge-wrap">${badgeHtml}</div>
                        <div class="ofl-service-meta-right">
                            <span class="ofl-service-code">${d.code}</span>
                            <span class="ofl-service-sla">${d.readTime}</span>
                        </div>
                    </div>
                    <h3 class="ofl-service-title">${d.title}</h3>
                    <p class="ofl-service-tagline">${d.summary}</p>
                    ${d.citation ? `<p class="ofl-baseline-note">${d.citation}</p>` : ''}
                    <div class="ofl-case-metrics">${metricsHtml}</div>
                    <div class="ofl-service-flow" aria-label="Architecture flow">${flowHtml}</div>
                    ${d.snippet ? `
                        <div class="ofl-dispatch-snippet" aria-label="${d.snippetLabel || 'Code invariant'}">
                            <span class="ofl-dispatch-snippet-label">${d.snippetLabel || 'VERIFIED CHECK'}</span>
                            <pre><code>${d.snippet}</code></pre>
                        </div>
                    ` : ''}
                    <ul class="ofl-service-deliverables ofl-case-arch">${archHtml}</ul>
                    <div class="ofl-service-stack">${stackHtml}</div>
                </div>
                <div class="ofl-service-footer">
                    <div class="ofl-dispatch-refs">
                        ${d.relatedLink ? `<a href="${d.relatedLink.href}" class="ofl-case-service-ref">${d.relatedLink.label} →</a>` : ''}
                        ${d.serviceLink ? `<a href="${d.serviceLink.href}" class="ofl-case-service-ref">${d.serviceLink.label}</a>` : ''}
                    </div>
                    <div class="ofl-service-actions">
                        ${d.url ? `<a href="${d.url}" class="ofl-svc-btn ofl-svc-btn--ghost">Open Note ↗</a>` : ''}
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-read-dispatch" data-dispatch-id="${d.id}">Quick Read</button>
                        <a href="${scopeHref}" class="ofl-svc-btn ofl-svc-btn--primary">Book Fit Call →</a>
                    </div>
                </div>
            </article>
        `;
    }

    const featuredRoot = document.getElementById('ofl-featured-dispatches');
    const featuredSection = document.getElementById('featured-essays');
    const archiveRoot = document.getElementById('ofl-research-archive');

    function renderDispatches() {
        const filtered = currentTopic === 'all'
            ? activeDispatches
            : activeDispatches.filter((d) => d.topic === currentTopic);

        if (filterCount) {
            filterCount.textContent = `Showing ${filtered.length} dated field note${filtered.length === 1 ? '' : 's'}`;
        }

        if (featuredRoot && featuredSection) {
            const featuredItems = activeDispatches.filter((d) => d.featured);
            if (currentTopic === 'all' && featuredItems.length) {
                featuredSection.style.display = '';
                featuredRoot.innerHTML = featuredItems.map((d) => dispatchCardHTML(d, false)).join('');
            } else {
                featuredSection.style.display = 'none';
                featuredRoot.innerHTML = '';
            }
        }

        if (archiveRoot) {
            const listItems = currentTopic === 'all'
                ? filtered.filter((d) => !d.featured)
                : filtered;
            const headingTitle = currentTopic === 'all'
                ? 'Technical Notes &amp; <em>Deep Dives (03–06)</em>'
                : `${TOPICS.find((t) => t.id === currentTopic)?.label || 'Topic'} <em>Field Notes</em>`;

            archiveRoot.innerHTML = `
                <section class="ofl-practice-band">
                    <div class="container">
                        <div class="ofl-practice-header">
                            <div>
                                <span class="ofl-practice-code">02 // DATED FIELD NOTES &amp; CITATIONS</span>
                                <h2 class="ofl-practice-title">${headingTitle}</h2>
                            </div>
                            <p class="ofl-practice-sub">
                                Standalone, bookmarkable architecture write-ups linking cleanly to our GitHub codebases, benchmark methods, and SQL/Pytest invariants.
                            </p>
                        </div>
                        <div class="ofl-services-grid">
                            ${listItems.map((d) => dispatchCardHTML(d, true)).join('')}
                        </div>
                    </div>
                </section>
            `;
        }
        if (typeof window.OFLMountFasteners === 'function') {
            window.OFLMountFasteners();
        }
    }

    renderDispatches();

    function handleReadDispatch(e) {
        const btn = e.target.closest('.ofl-read-dispatch');
        if (!btn || !window.OFLOpenModal) return;
        const d = activeDispatches.find((x) => x.id === btn.dataset.dispatchId);
        if (!d) return;

        window.OFLOpenModal({
            kicker: `${d.code} · ${d.readTime}`,
            title: d.title,
            lead: d.citation ? `${d.summary} (${d.citation})` : d.summary,
            metrics: d.metrics,
            problem: d.bottleneck,
            points: [
                ...(d.architecture || []),
                d.snippet ? `Check (${d.snippetLabel}): ${d.snippet.replace(/\n/g, ' ; ')}` : ''
            ].filter(Boolean),
            track: d.trackOption,
            serviceLabel: d.trackLabel,
            scopeUrl: `index.html?track=${encodeURIComponent(d.trackOption)}&service=${encodeURIComponent(d.trackLabel)}#contact`,
            repo: d.repo,
            extraLink: d.url ? { label: 'Standalone Note ↗', href: d.url } : d.extraLink
        });
    }

    featuredRoot?.addEventListener('click', handleReadDispatch);
    archiveRoot?.addEventListener('click', handleReadDispatch);

    const tradeoffRoot = document.getElementById('ofl-tradeoff-ledger');
    if (tradeoffRoot && TRADEOFF_DECISIONS) {
        tradeoffRoot.innerHTML = TRADEOFF_DECISIONS.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.decision}</div>
                    <span class="ofl-fit-entry">${row.spec}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Our Standard</span>
                    <div class="ofl-fit-text">${row.recommended}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Failure Mode Avoided</span>
                    <div class="ofl-fit-text">${row.avoid}</div>
                </div>
            </div>
        `).join('');
    }

    const harnessRoot = document.getElementById('ofl-verification-harness');
    if (harnessRoot && VERIFICATION_HARNESS) {
        harnessRoot.innerHTML = VERIFICATION_HARNESS.map((item) => `
            <article class="ofl-cadence-card">
                <span class="ofl-cadence-step">${item.step}</span>
                <h3 class="ofl-cadence-title">${item.title}</h3>
                <p class="ofl-cadence-desc">${item.desc}</p>
                <div class="ofl-invariant-code"><code>${item.code}</code></div>
            </article>
        `).join('');
    }
});
