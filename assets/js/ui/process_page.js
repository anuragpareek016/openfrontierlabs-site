/* ==========================================================================
   OPENFRONTIER LABS — WORKFLOW & SPRINT SLA PAGE CONTROLLER
   Renders 3 engagement cards (Free 20-Min Fit Call, 3-7 Day Sprint, 2-4 Wk Build),
   Best Fit / Not a Fit block, Sprint Cadence, Delivery SLA, and FAQs.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.OFLProcessCatalog;
    if (!data) return;

    const { ENGAGEMENT_MODELS, FIT_QUALIFICATION, SPRINT_CADENCE, SLA_LEDGER, PROCESS_FAQS } = data;

    const engRoot = document.getElementById('ofl-engagement-cards');
    if (engRoot && ENGAGEMENT_MODELS) {
        engRoot.innerHTML = ENGAGEMENT_MODELS.map((m) => {
            const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(m.badge) : '';
            const flowHtml = (m.flow || [])
                .map((node, i) => `<span>${node}</span>${i < m.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
                .join('');
            const delivHtml = (m.deliverables || []).map((d) => `<li>${d}</li>`).join('');
            const stackHtml = (m.stack || []).map((t) => `<span class="ofl-stack-chip">#${t}</span>`).join('');
            const scopeHref = `index.html?track=${encodeURIComponent(m.trackOption)}&amp;service=${encodeURIComponent(m.trackLabel)}#contact`;

            return `
                <article class="ofl-service-card" id="tier-${m.id}" data-tier-id="${m.id}">
                    <div>
                        <div class="ofl-service-top">
                            <div class="ofl-badge-wrap">${badgeHtml}</div>
                            <div class="ofl-service-meta-right">
                                <span class="ofl-service-code">${m.code}</span>
                                <span class="ofl-service-sla">${m.sla}</span>
                            </div>
                        </div>
                        <h3 class="ofl-service-title">${m.title}</h3>
                        <p class="ofl-service-tagline">${m.tagline}</p>
                        <div class="ofl-service-flow" aria-label="Engagement workflow">${flowHtml}</div>
                        <ul class="ofl-service-deliverables">${delivHtml}</ul>
                        <div class="ofl-service-stack">${stackHtml}</div>
                    </div>
                    <div class="ofl-service-footer">
                        <span class="ofl-service-timing">${m.timeline} · ${m.entryTier}</span>
                        <div class="ofl-service-actions">
                            <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-tier" data-tier-id="${m.id}">Details</button>
                            <a href="${scopeHref}" class="ofl-svc-btn ofl-svc-btn--primary">Book Fit Call →</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        engRoot.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-inspect-tier');
            if (!btn || !window.OFLOpenModal) return;
            const m = ENGAGEMENT_MODELS.find((x) => x.id === btn.dataset.tierId);
            if (!m) return;

            window.OFLOpenModal({
                kicker: m.code,
                title: m.title,
                lead: m.tagline,
                metrics: [m.sla, m.timeline, m.entryTier],
                problem: m.bottleneck,
                points: [
                    ...(m.architecture || []),
                    ...(m.deliverables || []).map((d) => `Deliverable: ${d}`)
                ],
                track: m.trackOption,
                serviceLabel: m.trackLabel,
                scopeUrl: `index.html?track=${encodeURIComponent(m.trackOption)}&service=${encodeURIComponent(m.trackLabel)}#contact`
            });
        });
    }

    const fitRoot = document.getElementById('ofl-fit-qualification');
    if (fitRoot && FIT_QUALIFICATION) {
        fitRoot.innerHTML = FIT_QUALIFICATION.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.item}</div>
                    <span class="ofl-fit-entry">${row.spec}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Who This Is (And Is Not) Built For</span>
                    <div class="ofl-fit-text">${row.detail}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Guidance</span>
                    <div class="ofl-fit-text">${row.guarantee}</div>
                </div>
            </div>
        `).join('');
    }

    const cadenceRoot = document.getElementById('ofl-sprint-cadence');
    if (cadenceRoot && SPRINT_CADENCE) {
        cadenceRoot.innerHTML = SPRINT_CADENCE.map((c) => `
            <article class="ofl-cadence-card">
                <span class="ofl-cadence-step">${c.step}</span>
                <h3 class="ofl-cadence-title">${c.title}</h3>
                <p class="ofl-cadence-desc">${c.desc}</p>
            </article>
        `).join('');
    }

    const slaRoot = document.getElementById('ofl-sla-ledger');
    if (slaRoot && SLA_LEDGER) {
        slaRoot.innerHTML = SLA_LEDGER.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.item}</div>
                    <span class="ofl-fit-entry">${row.spec}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Operating Standard</span>
                    <div class="ofl-fit-text">${row.detail}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Guarantee</span>
                    <div class="ofl-fit-text">${row.guarantee}</div>
                </div>
            </div>
        `).join('');
    }

    const faqRoot = document.getElementById('ofl-faq-list');
    if (faqRoot && PROCESS_FAQS) {
        faqRoot.innerHTML = PROCESS_FAQS.map((item, idx) => `
            <details class="ofl-faq-item"${idx === 0 ? ' open' : ''}>
                <summary class="ofl-faq-summary">
                    <span>${item.q}</span>
                    <span class="ofl-faq-icon" aria-hidden="true">+</span>
                </summary>
                <div class="ofl-faq-body">${item.a}</div>
            </details>
        `).join('');
    }

    if (typeof window.OFLMountFasteners === 'function') {
        window.OFLMountFasteners();
    }
});
