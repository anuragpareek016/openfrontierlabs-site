/* ==========================================================================
   OPENFRONTIER LABS · ABOUT & LEADERSHIP PAGE CONTROLLER (about.html)
   Hydrates Studio Thesis cards, Career Experience timeline with honest
   overlap framing, Verified Credentials with direct links, and Operating Spec.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.OFLAboutCatalog;
    if (!data) return;

    const { STUDIO_THESIS, CAREER_TRACK, CREDENTIALS, COLLABORATION_SPEC } = data;

    const thesisRoot = document.getElementById('ofl-about-thesis');
    if (thesisRoot && STUDIO_THESIS) {
        thesisRoot.innerHTML = STUDIO_THESIS.map((item) => {
            const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(item.badge) : '';
            const pointsHtml = (item.points || []).map((p) => `<li>${p}</li>`).join('');
            return `
                <article class="ofl-service-card">
                    <div>
                        <div class="ofl-service-top">
                            <div class="ofl-badge-wrap">${badgeHtml}</div>
                            <span class="ofl-service-code">${item.code}</span>
                        </div>
                        <h3 class="ofl-service-title">${item.title}</h3>
                        <p class="ofl-service-tagline">${item.summary}</p>
                        <ul class="ofl-service-deliverables ofl-case-arch">${pointsHtml}</ul>
                    </div>
                    <div class="ofl-service-footer">
                        <span></span>
                        <div class="ofl-service-actions">
                            <a href="${item.href}" class="ofl-svc-btn ofl-svc-btn--primary">${item.ctaLabel} →</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    const careerRoot = document.getElementById('ofl-about-career');
    if (careerRoot && CAREER_TRACK) {
        careerRoot.innerHTML = CAREER_TRACK.map((c) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${c.org}</div>
                    <span class="ofl-fit-entry">${c.role} · ${c.period}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Measured Outcome</span>
                    <div class="ofl-fit-text"><strong>${c.metric}</strong></div>
                    <div class="ofl-fit-stack">
                        ${(c.tags || []).map((t) => `<span class="ofl-stack-chip">#${t}</span>`).join('')}
                    </div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Execution Scope</span>
                    <div class="ofl-fit-text">${c.detail}</div>
                </div>
            </div>
        `).join('');
    }

    const credsRoot = document.getElementById('ofl-about-credentials');
    if (credsRoot && CREDENTIALS) {
        credsRoot.innerHTML = CREDENTIALS.map((cred) => `
            <article class="ofl-cadence-card">
                <span class="ofl-cadence-step">${cred.issuer}</span>
                <h3 class="ofl-cadence-title">${cred.title}</h3>
                <p class="ofl-cadence-desc">${cred.detail}</p>
                ${cred.href ? `<p style="margin:12px 0 0;"><a href="${cred.href}" target="_blank" rel="noopener noreferrer" class="ofl-case-service-ref">${cred.linkLabel || 'Verify ↗'}</a></p>` : ''}
            </article>
        `).join('');
    }

    const collabRoot = document.getElementById('ofl-about-collab');
    if (collabRoot && COLLABORATION_SPEC) {
        collabRoot.innerHTML = COLLABORATION_SPEC.map((row) => `
            <div class="ofl-fit-row ofl-bench-row">
                <div>
                    <div class="ofl-fit-tier">${row.item}</div>
                    <span class="ofl-fit-entry">${row.spec}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Operating Standard</span>
                    <div class="ofl-fit-text">${row.standard}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Client Clarity</span>
                    <div class="ofl-fit-text">${row.guarantee}</div>
                </div>
            </div>
        `).join('');
    }

    if (typeof window.OFLMountFasteners === 'function') {
        window.OFLMountFasteners();
    }
});
