/* ==========================================================================
   BEFORE / AFTER ENGINEERING PROOF INSPECTOR — OPENFRONTIER LABS
   Grounded system benchmarks replacing synthetic template code snippets.
   ========================================================================== */

function initIDESandbox() {
    const heroContent = document.querySelector('.hero-content');
    const ctaBtns = document.querySelector('.hero-content .cta-buttons');
    if (!heroContent || document.getElementById('ide-hero-sandbox')) return;

    const benchmarks = {
        fintura: {
            tab: 'Fintura · PDF',
            label: 'FINTURA · 400X PDF & POSTGRES RLS',
            beforeHead: 'BEFORE · MANUAL / PER-PAGE LLM',
            beforeCode: '11.4s/doc OCR + prompt loop\nUnchecked negative debits\nWHERE org_id = ? filter only',
            afterHead: 'SHIPPED · PANDAS + RLS ENGINE',
            afterCode: '45ms P95 FastAPI · 400x speedup\nassert sum(debits) == sum(credits)\nRLS tenant_id = jwt.sub UUID lock',
            note: 'Reconciles multi-bank statements into QBO, CSV & JSON without sending raw ledgers to LLM prompts.',
            caseHref: 'systems.html#case-fintura',
            subtitle: '400x Financial PDF & PostgreSQL RLS Studio'
        },
        sql: {
            tab: 'SQL · 50K+',
            label: 'VINAYAK · FORECASTING & SQL TUNING',
            beforeHead: 'BEFORE · STATIC CSV & SEQ SCAN',
            beforeCode: 'Seq Scan on shipments (1,840 ms)\nStatic monthly averages\nManual Friday sheet merges',
            afterHead: 'SHIPPED · CTE + ARIMA PIPELINE',
            afterCode: '18ms indexed CTE star schema\n+25% forecast accuracy (ARIMA)\n-15% projected route fuel cost',
            note: 'Validated over 50,000+ fleet records with Power BI DAX & Tableau LOD executive scorecards.',
            caseHref: 'systems.html#case-vinayak-forecasting',
            subtitle: 'SQL Tuning, Forecasting & Power BI DAX Studio'
        },
        rag: {
            tab: 'RAG · <300ms',
            label: 'GITA AI · SEMANTIC RETRIEVAL',
            beforeHead: 'BEFORE · KEYWORD / WRAPPER CHAIN',
            beforeCode: '2.4s wrapper cold starts\nMissed paraphrased intent\nUncited free-form answers',
            afterHead: 'SHIPPED · COSINE / KNN FASTAPI',
            afterCode: '<300ms P95 on GCP Cloud Run\n99.9% uptime · Pytest top-k\nPydantic-cited JSON responses',
            note: 'Slim Alpine Docker microservice stripping bloated framework wrappers from vector search.',
            caseHref: 'systems.html#case-gita-ai',
            subtitle: 'Production FastAPI & <300ms RAG Studio'
        },
        yolo: {
            tab: 'Edge YOLO',
            label: 'LOGISTICS VISION · WAREHOUSE CV',
            beforeHead: 'BEFORE · CLOUD API / MANUAL COUNT',
            beforeCode: 'Wi-Fi stalls on loading docks\nDouble counts on stacked boxes\nPer-frame cloud inference fees',
            afterHead: 'SHIPPED · ON-DEVICE YOLOV8 ONNX',
            afterCode: 'IoU 0.70 · Conf 0.27 calibration\n-40% warehouse audit variance\nFlutter DDD offline queue sync',
            note: 'Runs completely offline on the loading bay floor and syncs reconciled counts over FastAPI.',
            caseHref: 'systems.html#case-logistics-vision',
            subtitle: 'Offline Edge Computer Vision & ERP Studio'
        }
    };

    const card = document.createElement('div');
    card.id = 'ide-hero-sandbox';
    card.className = 'ide-hero-card ofl-proof-card fade-in-up delay-300';
    card.style.margin = '10px 0 14px 0';

    function renderBenchmark(key) {
        const b = benchmarks[key] || benchmarks.fintura;
        card.innerHTML = `
            <div class="ide-topbar">
                <div class="ide-tabs">
                    <span class="ide-tab"><span class="ide-artifact-dot" aria-hidden="true"></span> ${b.label}</span>
                </div>
                <a href="${b.caseHref}" class="ide-run-btn" style="text-decoration:none;">Read Case &rarr;</a>
            </div>
            <div class="ide-code-area">
                <div class="studio-preset-strip">
                    ${Object.entries(benchmarks).map(([k, item]) => `
                        <button type="button" class="preset-btn${k === key ? ' active' : ''}" data-preset="${k}">${item.tab}</button>
                    `).join('')}
                </div>
                <div class="ofl-proof-cols">
                    <div class="ofl-proof-pane ofl-proof-pane--before">
                        <span class="ofl-proof-pane-head">${b.beforeHead}</span>
                        <pre class="ofl-proof-pre">${b.beforeCode}</pre>
                    </div>
                    <div class="ofl-proof-pane ofl-proof-pane--after">
                        <span class="ofl-proof-pane-head">${b.afterHead}</span>
                        <pre class="ofl-proof-pre">${b.afterCode}</pre>
                    </div>
                </div>
                <div class="ofl-proof-note">${b.note}</div>
            </div>
        `;
    }

    renderBenchmark('fintura');

    if (ctaBtns) {
        heroContent.insertBefore(card, ctaBtns);
    } else {
        heroContent.appendChild(card);
    }

    card.addEventListener('click', (e) => {
        const btn = e.target.closest('.preset-btn');
        if (!btn) return;
        const key = btn.dataset.preset;
        if (!benchmarks[key]) return;
        renderBenchmark(key);
        const subtitle = document.querySelector('.hero-content .subtitle');
        if (subtitle) {
            const span = document.createElement('span');
            span.className = 'highlight';
            span.textContent = benchmarks[key].subtitle;
            subtitle.innerHTML = '';
            subtitle.appendChild(span);
        }
        if (window.CyberSound) window.CyberSound.playBlip();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIDESandbox);
} else {
    initIDESandbox();
}
