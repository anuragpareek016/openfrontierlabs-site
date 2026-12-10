document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const architectures = {
        fintura: {
            title: 'FINTURA :: Financial PDF Pipeline',
            metric: '400x Speedup · 45ms API',
            code: `$ curl -X POST https://api.openfrontierlabs.tech/v1/extract \\
  -F "statement=@multi_bank_q4.pdf"

{
  "engine": "pandas-vectorized-stream",
  "tenant_isolation": "postgres_rls_enforced",
  "formats_ready": ["QBO", "CSV", "JSON"],
  "latency_ms": 45,
  "status": "VERIFIED_ZERO_LEAK"
}`,
            tags: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL RLS', 'Docker']
        },
        rag: {
            title: 'GITA AI :: Semantic RAG API',
            metric: '<300ms Latency · 99.9% Uptime',
            code: `POST /api/v1/semantic-query
Host: cloud-run.openfrontierlabs.tech

{
  "retrieval": "KNN + Cosine Similarity",
  "embedding_dim": 768,
  "avg_response_ms": 240,
  "container": "docker/cloud-run-serverless",
  "pytest_suite": "passed"
}`,
            tags: ['FastAPI / Flask', 'Vector Search', 'GCP Cloud Run', 'Docker']
        },
        bi: {
            title: 'VINAYAK BI :: Fleet Forecasting',
            metric: '+25% Allocation · -15% Fuel',
            code: `-- PostgreSQL Route Optimization + Power BI DAX
WITH route_perf AS (
  SELECT lane_id, AVG(transit_hrs) AS avg_hrs,
         PERCENTILE_CONT(0.9) WITHIN GROUP (ORDER BY fuel_idx) AS p90_fuel
  FROM shipments_50k GROUP BY lane_id
)
-- Statsmodels SARIMA + DAX KPI Scorecard:
-- Allocation Accuracy: +25% | Fuel Cost Delta: -15%`,
            tags: ['PostgreSQL', 'Power BI DAX', 'Statsmodels', 'Tableau LOD']
        },
        cv: {
            title: 'LOGISTICS VISION AI :: Edge YOLO',
            metric: '-40% Count Errors · Offline',
            code: `[EDGE NODE] YOLOv8n / ONNX Runtime
> Input Stream   : Warehouse Carton Camera (Offline)
> Confidence     : 0.27 | IoU Threshold : 0.70
> Architecture   : Flutter + Riverpod DDD (Local-First)
> Audit Variance : -40% manual counting discrepancy`,
            tags: ['YOLOv8 / ONNX', 'Flutter', 'PyTorch', 'FastAPI']
        }
    };

    const tabButtons = document.querySelectorAll('.console-tab');
    const titleEl = document.getElementById('console-arch-title');
    const metricEl = document.getElementById('console-arch-metric');
    const codeEl = document.getElementById('console-arch-code');
    const tagsEl = document.getElementById('console-arch-tags');

    function renderArchitecture(key) {
        const spec = architectures[key];
        if (!spec || !titleEl || !metricEl || !codeEl || !tagsEl) return;

        titleEl.textContent = spec.title;
        metricEl.textContent = spec.metric;
        codeEl.textContent = spec.code;
        tagsEl.innerHTML = '';
        spec.tags.forEach((tag) => {
            const span = document.createElement('span');
            span.className = 'mono-tag';
            span.textContent = tag;
            tagsEl.appendChild(span);
        });
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            tabButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderArchitecture(btn.dataset.arch);
        });
    });

    const copyBtn = document.getElementById('copy-studio-email');
    const emailEncoded = 'YW51cmFncGFyZWVrQG9wZW5mcm9udGllcmxhYnMudGVjaA==';

    function getStudioEmail() {
        return atob(emailEncoded);
    }

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = getStudioEmail();
            try {
                await navigator.clipboard.writeText(email);
            } catch (_) {
                const tmp = document.createElement('textarea');
                tmp.value = email;
                document.body.appendChild(tmp);
                tmp.select();
                document.execCommand('copy');
                document.body.removeChild(tmp);
            }
            const original = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = original;
            }, 1800);
        });
    }

    document.querySelectorAll('.studio-email-link').forEach((link) => {
        const email = getStudioEmail();
        link.setAttribute('href', `mailto:${email}`);
    });

    const briefForm = document.getElementById('studio-brief-form');
    const sendEmailBtn = document.getElementById('send-via-email');
    const sendWaBtn = document.getElementById('send-via-whatsapp');

    function readFormValues() {
        const name = (document.getElementById('brief-name')?.value || '').trim();
        const email = (document.getElementById('brief-email')?.value || '').trim();
        const track = (document.getElementById('brief-track')?.value || 'AI Automation / FastAPI Sprint').trim();
        const details = (document.getElementById('brief-details')?.value || '').trim();
        return { name, email, track, details };
    }

    function validateBrief() {
        if (!briefForm) return false;
        if (!briefForm.reportValidity()) return false;
        return true;
    }

    if (sendEmailBtn) {
        sendEmailBtn.addEventListener('click', () => {
            if (!validateBrief()) return;
            const { name, email, track, details } = readFormValues();
            const subject = encodeURIComponent(`[OpenFrontier Labs] ${track} — ${name}`);
            const body = encodeURIComponent(
                `Hello Anurag / OpenFrontier Labs,\n\n` +
                `Name: ${name}\n` +
                `Work Email: ${email}\n` +
                `Engagement Track: ${track}\n\n` +
                `Bottleneck / Scope:\n${details}\n`
            );
            window.location.href = `mailto:${getStudioEmail()}?subject=${subject}&body=${body}`;
        });
    }

    if (sendWaBtn) {
        sendWaBtn.addEventListener('click', () => {
            if (!validateBrief()) return;
            const { name, email, track, details } = readFormValues();
            const text = encodeURIComponent(
                `Hello OpenFrontier Labs, I would like to discuss a project.\n\n` +
                `*Name:* ${name}\n` +
                `*Email:* ${email}\n` +
                `*Track:* ${track}\n` +
                `*Brief:* ${details}`
            );
            window.open(`https://wa.me/916900438634?text=${text}`, '_blank', 'noopener,noreferrer');
        });
    }
});
