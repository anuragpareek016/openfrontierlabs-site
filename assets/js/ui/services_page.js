/* ==========================================================================
   OPENFRONTIER LABS · SERVICES CATALOG PAGE CONTROLLER (25 SERVICES)
   Search, practice filters, INR/USD currency switcher, full Blueprint modal,
   1-click WhatsApp per service, and inline direct client inquiry desk.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const catalog = window.OFLServicesCatalog;
    if (!catalog) return;

    const { PRACTICES, SCENARIOS, SERVICES, FIT_MATRIX, STUDIO_CONTACT } = catalog;
    const WA_NUMBER = STUDIO_CONTACT?.whatsappNumber || '916900438634';
    const STUDIO_EMAIL = STUDIO_CONTACT?.email || 'anuragpareek@openfrontierlabs.tech';

    const activeServices = SERVICES.filter((s) => s.enabled !== false);
    const coreServices = activeServices.filter((s) => s.tier === 'core');

    let currentPractice = 'all';
    let searchQuery = '';
    let currencyMode = localStorage.getItem('ofl-services-currency') === 'USD' ? 'USD' : 'INR';

    function formatPrice(svc) {
        return currencyMode === 'USD' ? (svc.priceUSD || svc.entryTier) : (svc.priceINR || svc.entryTier);
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function buildWhatsAppUrl(svc, customNote) {
        const msg = customNote || (
            `Hello OpenFrontier Labs,\n\n` +
            `I am interested in this service:\n` +
            `• *Service:* ${svc.title}\n` +
            `• *Listed Price:* ${svc.priceINR} (${svc.priceUSD})\n` +
            `• *Timeline:* ${svc.timeline}\n\n` +
            `My requirement / business details: `
        );
        return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    // ─── Scenario Matcher Pills ───
    const scenarioContainer = document.getElementById('ofl-scenario-pills');
    const scenarioNote = document.getElementById('ofl-matcher-note');

    if (scenarioContainer) {
        scenarioContainer.innerHTML = SCENARIOS.map((sc) => `
            <button type="button" class="ofl-scenario-pill" data-practice="${sc.practice}" data-scenario="${sc.id}">
                ${escapeHtml(sc.label)}
            </button>
        `).join('');

        scenarioContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.ofl-scenario-pill');
            if (!btn) return;
            const sc = SCENARIOS.find((x) => x.id === btn.dataset.scenario);
            scenarioContainer.querySelectorAll('.ofl-scenario-pill').forEach((p) => p.classList.remove('is-active'));
            btn.classList.add('is-active');
            if (sc && scenarioNote) scenarioNote.textContent = sc.note;
            searchQuery = '';
            const searchInput = document.getElementById('ofl-service-search');
            if (searchInput) searchInput.value = '';
            applyFilter(btn.dataset.practice, true);
        });
    }

    // ─── Filter Tabs + Search + Currency Switcher ───
    const filterTabs = document.getElementById('ofl-filter-tabs');
    const filterCount = document.getElementById('ofl-filter-count');
    const searchInput = document.getElementById('ofl-service-search');
    const currencyWrap = document.getElementById('ofl-currency-toggle');

    if (filterTabs) {
        const tabsHTML = [
            `<button type="button" class="ofl-filter-pill is-active" data-filter="all">All (${activeServices.length})</button>`,
            `<button type="button" class="ofl-filter-pill" data-filter="core">Core Flagship (${coreServices.length})</button>`,
            ...PRACTICES.map((p) => {
                const cnt = activeServices.filter((s) => s.practice === p.id).length;
                const shortLabel = p.code.split('·')[1]?.trim() || p.id;
                return `<button type="button" class="ofl-filter-pill" data-filter="${p.id}">${escapeHtml(shortLabel)} (${cnt})</button>`;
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

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value.trim().toLowerCase();
            renderCatalog();
        });
    }

    function syncCurrencyUI() {
        if (!currencyWrap) return;
        currencyWrap.querySelectorAll('[data-currency]').forEach((btn) => {
            const active = btn.dataset.currency === currencyMode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    if (currencyWrap) {
        syncCurrencyUI();
        currencyWrap.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-currency]');
            if (!btn) return;
            currencyMode = btn.dataset.currency === 'USD' ? 'USD' : 'INR';
            localStorage.setItem('ofl-services-currency', currencyMode);
            syncCurrencyUI();
            renderCatalog();
        });
    }

    // ─── Cards Renderer ───
    const root = document.getElementById('services-catalog-root');

    function matchesSearch(svc) {
        if (!searchQuery) return true;
        const haystack = [
            svc.title, svc.bestFor, svc.outcome, svc.tagline, svc.code,
            svc.priceINR, svc.priceUSD, svc.timeline,
            ...(svc.deliverables || []),
            ...(svc.stack || [])
        ].join(' ').toLowerCase();
        return searchQuery.split(/\s+/).every((tok) => haystack.includes(tok));
    }

    function serviceCardHTML(svc) {
        const badgeHtml = window.OFLBadges ? window.OFLBadges.getHTML(svc.badge) : '';
        const flowHtml = (svc.flow || [])
            .map((node, i) => `<span>${escapeHtml(node)}</span>${i < svc.flow.length - 1 ? '<span class="ofl-flow-arrow" aria-hidden="true">→</span>' : ''}`)
            .join('');
        const delivHtml = (svc.deliverables || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
        const stackHtml = (svc.stack || []).map((t) => `<span class="ofl-stack-chip">${escapeHtml(t)}</span>`).join('');
        const waUrl = buildWhatsAppUrl(svc);
        const primaryPrice = formatPrice(svc);
        const altPrice = currencyMode === 'USD' ? svc.priceINR : svc.priceUSD;

        return `
            <article class="ofl-service-card" id="svc-${svc.id}" data-practice="${svc.practice}" data-svc-id="${svc.id}">
                <div>
                    <div class="ofl-service-top">
                        <div class="ofl-badge-wrap">${badgeHtml}</div>
                        <div class="ofl-service-meta-right">
                            <span class="ofl-service-code">${escapeHtml(svc.code)}</span>
                            <span class="ofl-service-sla">${escapeHtml(svc.sla)}</span>
                        </div>
                    </div>
                    <h3 class="ofl-service-title">${escapeHtml(svc.title)}</h3>
                    ${svc.bestFor ? `<p class="ofl-best-for"><strong>Best for:</strong> ${escapeHtml(svc.bestFor)}</p>` : ''}
                    ${svc.outcome ? `<p class="ofl-outcome-line"><strong>Outcome:</strong> ${escapeHtml(svc.outcome)}</p>` : ''}
                    <p class="ofl-service-tagline">${escapeHtml(svc.tagline)}</p>
                    <div class="ofl-service-flow" aria-label="Delivery workflow">${flowHtml}</div>
                    <p class="ofl-deliv-heading">What's Included</p>
                    <ul class="ofl-service-deliverables">${delivHtml}</ul>
                    <div class="ofl-service-stack">${stackHtml}</div>
                </div>
                <div class="ofl-service-footer">
                    <div class="ofl-price-block">
                        <span class="ofl-price-main">${escapeHtml(primaryPrice)}</span>
                        <span class="ofl-service-timing">${escapeHtml(svc.timeline)}${altPrice ? ` · ${escapeHtml(altPrice)}` : ''}</span>
                    </div>
                    <div class="ofl-service-actions">
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inspect-svc" data-svc-id="${svc.id}">Details</button>
                        <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost ofl-inquire-svc" data-svc-id="${svc.id}">Inquire</button>
                        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="ofl-svc-btn ofl-svc-btn--primary"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
                    </div>
                </div>
            </article>
        `;
    }

    function renderCatalog() {
        if (!root) return;

        let html = '';
        let totalShown = 0;

        if (searchQuery) {
            const matched = activeServices.filter((s) => {
                if (currentPractice === 'core') return s.tier === 'core' && matchesSearch(s);
                if (currentPractice !== 'all') return s.practice === currentPractice && matchesSearch(s);
                return matchesSearch(s);
            });
            totalShown = matched.length;
            if (!matched.length) {
                html = `
                    <section class="ofl-practice-band">
                        <div class="container">
                            <div class="ofl-empty-search">
                                <h3>No matching service for “${escapeHtml(searchQuery)}”</h3>
                                <p>Need something custom? Message us directly on WhatsApp or use the inquiry desk below — we scope bespoke AI, automation, video, and software builds.</p>
                                <div class="ofl-service-actions">
                                    <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost" id="ofl-clear-search">Reset Search</button>
                                    <a href="#service-inquiry" class="ofl-svc-btn ofl-svc-btn--primary">Message Custom Request →</a>
                                </div>
                            </div>
                        </div>
                    </section>
                `;
            } else {
                html = `
                    <section class="ofl-practice-band ofl-practice-band--sand">
                        <div class="container">
                            <div class="ofl-practice-header">
                                <div>
                                    <span class="ofl-practice-code">SEARCH RESULTS</span>
                                    <h2 class="ofl-practice-title">Matching <em>Services</em></h2>
                                </div>
                                <p class="ofl-practice-sub">Showing ${matched.length} result${matched.length === 1 ? '' : 's'} for “${escapeHtml(searchQuery)}”. Click WhatsApp or Inquire on any card to message us directly.</p>
                            </div>
                            <div class="ofl-services-grid">${matched.map(serviceCardHTML).join('')}</div>
                        </div>
                    </section>
                `;
            }
        } else if (currentPractice === 'core') {
            totalShown = coreServices.length;
            html = `
                <section class="ofl-practice-band ofl-practice-band--ink" id="core-flagship-services">
                    <div class="container">
                        <div class="ofl-practice-header">
                            <div>
                                <span class="ofl-practice-code">FLAGSHIP OFFERS · 5 CORE TRACKS</span>
                                <h2 class="ofl-practice-title">Core Flagship <em>Services</em></h2>
                            </div>
                            <p class="ofl-practice-sub">Our highest-ROI services across Tally/WhatsApp automation, bank PDF engines, cited AI search, dual-language video, and BI analytics.</p>
                        </div>
                        <div class="ofl-services-grid">${coreServices.map(serviceCardHTML).join('')}</div>
                    </div>
                </section>
            `;
        } else {
            const visiblePractices = currentPractice === 'all'
                ? PRACTICES
                : PRACTICES.filter((p) => p.id === currentPractice);

            html = visiblePractices.map((practice) => {
                const items = activeServices.filter((s) => s.practice === practice.id);
                if (!items.length) return '';
                totalShown += items.length;
                const bandClass = practice.tone === 'ink'
                    ? 'ofl-practice-band ofl-practice-band--ink'
                    : practice.tone === 'sand'
                        ? 'ofl-practice-band ofl-practice-band--sand'
                        : 'ofl-practice-band';

                return `
                    <section class="${bandClass}" id="practice-${practice.id}">
                        <div class="container">
                            <div class="ofl-practice-header">
                                <div>
                                    <span class="ofl-practice-code">${escapeHtml(practice.code)}</span>
                                    <h2 class="ofl-practice-title">${practice.title}</h2>
                                </div>
                                <p class="ofl-practice-sub">${escapeHtml(practice.subtitle)}</p>
                            </div>
                            <div class="ofl-services-grid">${items.map(serviceCardHTML).join('')}</div>
                        </div>
                    </section>
                `;
            }).join('');
        }

        root.innerHTML = html;

        const resetBtn = document.getElementById('ofl-clear-search');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                searchQuery = '';
                if (searchInput) searchInput.value = '';
                applyFilter('all', false);
            });
        }

        if (filterCount) {
            if (currentPractice === 'all' && !searchQuery) {
                filterCount.textContent = `Showing all ${activeServices.length} services (${coreServices.length} Core Flagship + ${activeServices.length - coreServices.length} Specialized)`;
            } else {
                filterCount.textContent = `Showing ${totalShown} service${totalShown === 1 ? '' : 's'}`;
            }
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

    // ─── Inline Direct Inquiry Desk ───
    const inquiryForm = document.getElementById('ofl-service-inquiry-form');
    const inquirySelect = document.getElementById('inq-service');
    const inquiryMsg = document.getElementById('inq-message');
    const inquiryStatus = document.getElementById('inq-status');
    const inquiryEmailBtn = document.getElementById('inq-send-email');
    const inquiryCopyBtn = document.getElementById('inq-copy-brief');

    if (inquirySelect) {
        const grouped = PRACTICES.map((p) => {
            const items = activeServices.filter((s) => s.practice === p.id);
            const opts = items.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.title)} — ${escapeHtml(s.priceINR)}</option>`).join('');
            return `<optgroup label="${escapeHtml(p.code.split('·')[1]?.trim() || p.code)}">${opts}</optgroup>`;
        }).join('');
        inquirySelect.innerHTML = `<option value="custom">Custom / Multiple Services — Tell Us Your Goal</option>${grouped}`;
    }

    function selectInquiryService(svcId) {
        const svc = activeServices.find((s) => s.id === svcId);
        if (inquirySelect) {
            inquirySelect.value = svc ? svc.id : 'custom';
        }
        if (svc && inquiryMsg && (!inquiryMsg.value.trim() || inquiryMsg.dataset.autofilled === '1')) {
            inquiryMsg.value = `Interested in: ${svc.title}\nBudget / tier preference: ${formatPrice(svc)}\nTimeline / goal: `;
            inquiryMsg.dataset.autofilled = '1';
        }
        const section = document.getElementById('service-inquiry');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
            const nameEl = document.getElementById('inq-name');
            if (nameEl) nameEl.focus({ preventScroll: true });
        }, 420);
    }

    if (inquiryMsg) {
        inquiryMsg.addEventListener('input', () => {
            inquiryMsg.dataset.autofilled = '0';
        });
    }

    function getInquiryPayload() {
        const name = (document.getElementById('inq-name')?.value || '').trim();
        const contact = (document.getElementById('inq-contact')?.value || '').trim();
        const svcId = inquirySelect?.value || 'custom';
        const svc = activeServices.find((s) => s.id === svcId);
        const serviceTitle = svc ? svc.title : 'Custom / Multiple Services';
        const servicePrice = svc ? `${svc.priceINR} (${svc.priceUSD})` : 'Custom quote after scope review';
        const budget = (document.getElementById('inq-budget')?.value || 'Open / Need Quote').trim();
        const message = (inquiryMsg?.value || '').trim();
        return { name, contact, serviceTitle, servicePrice, budget, message };
    }

    function showInquiryStatus(text) {
        if (!inquiryStatus) return;
        inquiryStatus.hidden = false;
        inquiryStatus.textContent = text;
    }

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!inquiryForm.reportValidity()) return;
            const d = getInquiryPayload();
            const waText =
                `Hello OpenFrontier Labs,\n\n` +
                `*Name:* ${d.name}\n` +
                `*Contact:* ${d.contact}\n` +
                `*Service:* ${d.serviceTitle}\n` +
                `*Listed Price:* ${d.servicePrice}\n` +
                `*Budget:* ${d.budget}\n\n` +
                `*Details:*\n${d.message}`;
            showInquiryStatus(`WhatsApp draft ready for "${d.serviceTitle}". Send the pre-filled message in WhatsApp for a reply within 24 hours.`);
            window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
        });
    }

    if (inquiryEmailBtn && inquiryForm) {
        inquiryEmailBtn.addEventListener('click', () => {
            if (!inquiryForm.reportValidity()) return;
            const d = getInquiryPayload();
            const subject = `[OpenFrontier Labs] Inquiry: ${d.serviceTitle} — ${d.name}`;
            const body =
                `Name: ${d.name}\n` +
                `Email / Phone: ${d.contact}\n` +
                `Service: ${d.serviceTitle}\n` +
                `Listed Price: ${d.servicePrice}\n` +
                `Budget Preference: ${d.budget}\n\n` +
                `Requirement / Details:\n${d.message}\n`;
            showInquiryStatus(`Opening email draft to ${STUDIO_EMAIL} for "${d.serviceTitle}".`);
            const a = document.createElement('a');
            a.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            a.remove();
        });
    }

    if (inquiryCopyBtn && inquiryForm) {
        inquiryCopyBtn.addEventListener('click', async () => {
            if (!inquiryForm.reportValidity()) return;
            const d = getInquiryPayload();
            const text =
                `To: ${STUDIO_EMAIL} | WhatsApp: +${WA_NUMBER}\n` +
                `Service: ${d.serviceTitle} (${d.servicePrice})\n` +
                `Name: ${d.name} | Contact: ${d.contact} | Budget: ${d.budget}\n\n` +
                `${d.message}`;
            try { await navigator.clipboard.writeText(text); } catch (_) {}
            const prev = inquiryCopyBtn.innerHTML;
            inquiryCopyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
            showInquiryStatus('Inquiry brief copied to clipboard — paste it on WhatsApp, LinkedIn, or Email.');
            setTimeout(() => { inquiryCopyBtn.innerHTML = prev; }, 1800);
        });
    }

    // ─── Card Button Delegation (Details Modal & Inquire Scroll) ───
    root?.addEventListener('click', (e) => {
        const inquireBtn = e.target.closest('.ofl-inquire-svc');
        if (inquireBtn) {
            selectInquiryService(inquireBtn.dataset.svcId);
            return;
        }

        const btn = e.target.closest('.ofl-inspect-svc');
        if (!btn || !window.OFLOpenModal) return;
        const svc = activeServices.find((s) => s.id === btn.dataset.svcId);
        if (!svc) return;

        window.OFLOpenModal({
            kicker: `${svc.code} · ${svc.timeline.toUpperCase()}`,
            title: svc.title,
            lead: `${svc.outcome} Best for: ${svc.bestFor}.`,
            metrics: [svc.sla, svc.priceINR, svc.priceUSD, svc.timeline],
            problem: svc.bottleneck,
            points: [
                svc.architecture,
                ...(svc.deliverables || []).map((d) => `Included: ${d}`),
                ...(svc.antiPatterns || []).map((a) => `Guardrail: ${a}`)
            ],
            track: svc.trackOption,
            serviceLabel: svc.trackLabel || svc.title,
            scopeUrl: `index.html?track=${encodeURIComponent(svc.trackOption)}&service=${encodeURIComponent(svc.trackLabel || svc.title)}#contact`,
            extraLink: {
                href: buildWhatsAppUrl(svc),
                label: '<i class="fa-brands fa-whatsapp"></i> WhatsApp Directly ↗'
            },
            repo: /^https?:\/\//i.test(svc.proof?.url || '') && (svc.proof.url.includes('github.com')) ? svc.proof.url : undefined
        });
    });

    // ─── Engagement Fit Matrix ───
    const fitContainer = document.getElementById('ofl-fit-matrix');
    if (fitContainer && FIT_MATRIX) {
        fitContainer.innerHTML = FIT_MATRIX.map((row) => `
            <div class="ofl-fit-row">
                <div>
                    <div class="ofl-fit-tier">${escapeHtml(row.tier)}</div>
                    <span class="ofl-fit-entry">${escapeHtml(row.entry)}</span>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Best For</span>
                    <div class="ofl-fit-text">${escapeHtml(row.bestFor)}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Timeline</span>
                    <div class="ofl-fit-text">${escapeHtml(row.timeline)}</div>
                </div>
                <div>
                    <span class="ofl-fit-cell-label">Deliverables &amp; Clarity</span>
                    <div class="ofl-fit-text">${escapeHtml(row.artifacts)}</div>
                </div>
            </div>
        `).join('');
    }

    // ─── Initial Render + Deep Link (?service=id) ───
    renderCatalog();

    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service');
    if (paramService) {
        const match = activeServices.find((s) => s.id === paramService);
        if (match) selectInquiryService(match.id);
    }
});
