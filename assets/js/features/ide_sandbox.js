/* ==========================================================================
   LIVE STUDIO TELEMETRY & VS CODE SANDBOX — OPENFRONTIER LABS
   ========================================================================== */

function initIDESandbox() {
    const heroContent = document.querySelector('.hero-content');
    const ctaBtns = document.querySelector('.hero-content .cta-buttons');
    if (!heroContent || document.getElementById('ide-hero-sandbox')) return;

    const presets = {
        fintura: {
            code: `const Studio = {
    system: "Fintura Financial PDF Engine",
    speedup: "400x Vectorized Pandas",
    security: "PostgreSQL RLS (45ms API)"
};`,
            subtitle: "400x Financial PDF & PostgreSQL RLS Studio"
        },
        rag: {
            code: `const Studio = {
    system: "Gita AI Semantic RAG",
    latency: "<300ms on GCP Cloud Run",
    uptime: "99.9% Dockerized Microservice"
};`,
            subtitle: "Production FastAPI & <300ms RAG Studio"
        },
        bi: {
            code: `const Studio = {
    system: "Vinayak Fleet & KPI Analytics",
    scale: "50,000+ Records Modeled",
    impact: "+25% Accuracy | -15% Fuel Cost"
};`,
            subtitle: "SQL Tuning, Forecasting & Power BI DAX Studio"
        },
        cv: {
            code: `const Studio = {
    system: "Logistics Vision AI (Edge YOLO)",
    runtime: "Offline Flutter DDD + ONNX",
    impact: "-40% Warehouse Counting Errors"
};`,
            subtitle: "Offline Edge Computer Vision & ERP Studio"
        }
    };

    const ideCard = document.createElement('div');
    ideCard.id = 'ide-hero-sandbox';
    ideCard.className = 'ide-hero-card fade-in-up delay-300';
    ideCard.style.margin = "20px 0 25px 0";
    ideCard.style.maxWidth = "560px";
    ideCard.innerHTML = `
        <div class="ide-topbar">
            <div class="ide-tabs">
                <span class="ide-tab"><i class="fa-brands fa-js" style="color: #f1c40f;"></i> studio.config.js</span>
            </div>
            <button type="button" id="ide-run-btn" class="ide-run-btn" title="Execute studio spec to update hero DOM">
                <i class="fa-solid fa-play"></i> Run Spec
            </button>
        </div>
        <div class="ide-code-area">
            <div class="studio-preset-strip">
                <button type="button" class="preset-btn active" data-preset="fintura">Fintura</button>
                <button type="button" class="preset-btn" data-preset="rag">RAG API</button>
                <button type="button" class="preset-btn" data-preset="bi">Power BI</button>
                <button type="button" class="preset-btn" data-preset="cv">Edge YOLO</button>
            </div>
            <div style="color: #6c5ce7; margin-bottom: 6px;">// Switch presets above or edit &amp; click Run Spec</div>
            <textarea id="ide-code-editor" class="ide-textarea" spellcheck="false">${presets.fintura.code}</textarea>
            <div id="ide-status-msg" style="font-size: 0.78rem; color: #8c7ae6; margin-top: 6px; min-height: 16px;">▶ Studio telemetry loaded (400x PDF · &lt;300ms RAG · +25% BI · -40% Edge CV)</div>
        </div>
    `;

    if (ctaBtns) {
        heroContent.insertBefore(ideCard, ctaBtns);
    } else {
        heroContent.appendChild(ideCard);
    }

    const runBtn = document.getElementById('ide-run-btn');
    const editor = document.getElementById('ide-code-editor');
    const statusMsg = document.getElementById('ide-status-msg');
    const subtitle = document.querySelector('.hero-content .subtitle');
    const presetButtons = ideCard.querySelectorAll('.preset-btn');

    presetButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            presetButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const preset = presets[btn.dataset.preset];
            if (!preset) return;
            editor.value = preset.code;
            if (subtitle) {
                const span = document.createElement('span');
                span.className = 'highlight';
                span.style.color = '#00ff66';
                span.textContent = preset.subtitle;
                subtitle.innerHTML = '';
                subtitle.appendChild(span);
            }
            statusMsg.innerHTML = `<span style="color:#2ed573;">✓ Switched benchmark preset: ${preset.subtitle}</span>`;
            if (window.CyberSound) window.CyberSound.playBlip();
        });
    });

    runBtn.onclick = () => {
        const code = editor.value;
        try {
            const sysMatch = code.match(/system:\s*["']([^"']+)["']/);
            const impactMatch = code.match(/(?:speedup|latency|impact|security|uptime):\s*["']([^"']+)["']/);
            const newSys = sysMatch ? sysMatch[1] : "OpenFrontier Labs";
            const newMetric = impactMatch ? impactMatch[1] : "AI Automation & Data Systems";

            if (subtitle) {
                const highlightSpan = document.createElement('span');
                highlightSpan.className = 'highlight';
                highlightSpan.style.color = '#00ff66';
                highlightSpan.textContent = `${newSys} (${newMetric})`;
                subtitle.innerHTML = '';
                subtitle.appendChild(highlightSpan);
            }

            statusMsg.innerHTML = `<span style="color:#2ed573;">✓ Executed safely! Hero spec updated.</span>`;
            if (window.CyberSound) window.CyberSound.playSuccess();
        } catch (e) {
            statusMsg.innerHTML = `<span style="color:#e74c3c;">SyntaxError: check string quotes</span>`;
        }
    };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initIDESandbox); else initIDESandbox();
