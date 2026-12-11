/* ==========================================================================
   HERO "SILENT BURN" CALCULATOR — OPENFRONTIER LABS
   Behavioral UX engine: turns abstract bottleneck awareness into an
   interactive monthly cost estimate that pre-fills the 48-Hr Audit brief.
   ========================================================================== */

function initIDESandbox() {
    const heroContent = document.querySelector('.hero-content');
    const ctaBtns = document.querySelector('.hero-content .cta-buttons');
    if (!heroContent || document.getElementById('ide-hero-sandbox')) return;

    const tracks = {
        pdf: {
            label: 'PDFs & Billing',
            subtitle: '400x Financial PDF & PostgreSQL RLS Studio',
            fixBadge: '✓ Fintura: 400x faster · 45ms API',
            trackOption: 'AI Automation / FastAPI Sprint',
            note: 'Replaces brittle OCR & manual ledger reconciliation with vectorized Pandas + Postgres RLS.'
        },
        ai: {
            label: 'Slow AI / RAG',
            subtitle: 'Production FastAPI & <300ms RAG Studio',
            fixBadge: '✓ Gita AI: <300ms P95 · 99.9% uptime',
            trackOption: 'AI Automation / FastAPI Sprint',
            note: 'Strips bloated LangChain wrappers and cuts recurring LLM token spend 50–80%.'
        },
        sql: {
            label: 'Slow SQL / BI',
            subtitle: 'SQL Tuning, Forecasting & Power BI DAX Studio',
            fixBadge: '✓ Vinayak: 50K+ rows · +25% accuracy',
            trackOption: 'Power BI / SQL Analytics Suite',
            note: 'Automates 50K+ row forecasting, indexed PostgreSQL CTEs, and live Power BI scorecards.'
        },
        cv: {
            label: 'Edge Vision',
            subtitle: 'Offline Edge Computer Vision & ERP Studio',
            fixBadge: '✓ Logistics CV: -40% audit errors · Zero cloud',
            trackOption: 'Edge CV / Full-Stack Build',
            note: 'Runs quantized YOLOv8 ONNX locally on warehouse floors even without stable Wi-Fi.'
        }
    };

    const hoursMap = {
        '5': { label: '5 hrs/wk', monthlyCost: '$1,200', hoursNum: '5+' },
        '15': { label: '15 hrs/wk', monthlyCost: '$3,600', hoursNum: '15+' },
        '30': { label: '30+ hrs/wk', monthlyCost: '$7,200+', hoursNum: '30+' }
    };

    let activeTrack = 'pdf';
    let activeHours = '15';

    const card = document.createElement('div');
    card.id = 'ide-hero-sandbox';
    card.className = 'ide-hero-card ofl-burn-card fade-in-up delay-300';

    function renderCalculator() {
        const t = tracks[activeTrack] || tracks.pdf;
        const h = hoursMap[activeHours] || hoursMap['15'];

        card.innerHTML = `
            <div class="ofl-burn-body">
                <div class="ofl-burn-controls">
                    <div>
                        <span class="ofl-burn-label">01 · What is slowing your team down?</span>
                        <div class="ofl-burn-pills">
                            ${Object.entries(tracks).map(([k, item]) => `
                                <button type="button" class="ofl-burn-pill${k === activeTrack ? ' is-active' : ''}" data-burn-track="${k}">${item.label}</button>
                            `).join('')}
                        </div>
                    </div>
                    <div>
                        <span class="ofl-burn-label">02 · Manual hrs burned / week</span>
                        <div class="ofl-burn-pills">
                            ${Object.entries(hoursMap).map(([k, item]) => `
                                <button type="button" class="ofl-burn-pill${k === activeHours ? ' is-active' : ''}" data-burn-hours="${k}">${item.label}</button>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="ofl-burn-readout" aria-live="polite">
                    <div>
                        <span class="ofl-burn-cost-val">~${h.monthlyCost} / mo silently burned</span>
                        <span class="ofl-burn-cost-sub">Fixable in 1 Sprint · 48-Hr Audit starts at $30/hr</span>
                    </div>
                    <span class="ofl-burn-fix-badge">${t.fixBadge}</span>
                </div>
                <p class="ofl-burn-guarantee">${t.note}</p>
            </div>
        `;
    }

    function syncAuditTarget() {
        const t = tracks[activeTrack] || tracks.pdf;
        const h = hoursMap[activeHours] || hoursMap['15'];
        const subtitle = document.querySelector('.hero-content .subtitle');
        if (subtitle) {
            const span = document.createElement('span');
            span.className = 'highlight';
            span.textContent = t.subtitle;
            subtitle.innerHTML = '';
            subtitle.appendChild(span);
        }

        const primaryCta = document.getElementById('hero-primary-audit-cta');
        if (primaryCta) {
            primaryCta.dataset.selectedTrack = t.trackOption;
            primaryCta.dataset.selectedNote = `Losing ~${h.hoursNum} hrs/wk (${h.monthlyCost}/mo) on ${t.label} — interested in a 48-Hr System Audit.`;
        }
    }

    renderCalculator();

    if (ctaBtns) {
        heroContent.insertBefore(card, ctaBtns);
    } else {
        heroContent.appendChild(card);
    }

    syncAuditTarget();

    card.addEventListener('click', (e) => {
        const trackBtn = e.target.closest('[data-burn-track]');
        const hoursBtn = e.target.closest('[data-burn-hours]');
        if (!trackBtn && !hoursBtn) return;

        if (trackBtn && tracks[trackBtn.dataset.burnTrack]) {
            activeTrack = trackBtn.dataset.burnTrack;
        }
        if (hoursBtn && hoursMap[hoursBtn.dataset.burnHours]) {
            activeHours = hoursBtn.dataset.burnHours;
        }

        renderCalculator();
        syncAuditTarget();
        if (window.CyberSound) window.CyberSound.playBlip();
    });

    const primaryCta = document.getElementById('hero-primary-audit-cta');
    if (primaryCta) {
        primaryCta.addEventListener('click', () => {
            const trackEl = document.getElementById('track');
            const msgEl = document.getElementById('message');
            if (trackEl && primaryCta.dataset.selectedTrack) {
                trackEl.value = primaryCta.dataset.selectedTrack;
            }
            if (msgEl && primaryCta.dataset.selectedNote && !msgEl.value.trim()) {
                msgEl.value = primaryCta.dataset.selectedNote;
            }
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIDESandbox);
} else {
    initIDESandbox();
}
