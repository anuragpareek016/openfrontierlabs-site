/* ==========================================================================
   OPENFRONTIER LABS · ANTHROPIC EDITORIAL SPOT ART & FIELD NOTES DATA
   Home page data aligned identically with systems_catalog, research_catalog,
   services_catalog, and about_catalog ("Single Source of Truth").
   ========================================================================== */

(function () {
    const SPOT_ART = {
        principles: `
            <svg class="ofl-spot-art" viewBox="0 0 220 150" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle class="ofl-s-oat" cx="110" cy="76" r="48"></circle>
                <circle class="ofl-s-terracotta" cx="152" cy="48" r="18"></circle>
                <path class="ofl-s-ink" d="M 38 112 C 62 82, 92 64, 134 64 C 160 64, 178 78, 188 94"></path>
                <path class="ofl-s-ink" d="M 52 52 C 74 44, 96 50, 110 76 C 122 98, 146 110, 174 102"></path>
                <rect class="ofl-s-ink-fill" x="103" y="69" width="14" height="14" rx="4"></rect>
                <circle class="ofl-s-ink" cx="52" cy="52" r="7"></circle>
                <circle class="ofl-s-ink" cx="174" cy="102" r="7"></circle>
                <circle class="ofl-s-terracotta-fill" cx="152" cy="48" r="5"></circle>
                <line class="ofl-s-ink" x1="34" y1="126" x2="186" y2="126"></line>
            </svg>
        `,
        bento: {
            before: `
                <svg class="ofl-bento-svg" viewBox="0 0 360 215" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle class="ofl-s-oat" cx="256" cy="72" r="46"></circle>
                    <rect class="ofl-s-oat" x="30" y="38" width="118" height="132" rx="14" transform="rotate(-7 89 104)"></rect>
                    <rect class="ofl-s-ink ofl-s-card" x="38" y="46" width="114" height="126" rx="12" transform="rotate(-7 95 109)"></rect>
                    <line class="ofl-s-ink" x1="54" y1="74" x2="124" y2="66"></line>
                    <line class="ofl-s-ink" x1="56" y1="94" x2="114" y2="87"></line>
                    <line class="ofl-s-ink" x1="58" y1="114" x2="128" y2="106"></line>
                    <path class="ofl-s-ink" d="M 60 136 Q 82 126, 98 136 T 130 131" opacity="0.65"></path>
                    <rect class="ofl-s-terracotta ofl-s-ink-stroke" x="166" y="56" width="152" height="104" rx="16" transform="rotate(4 242 108)"></rect>
                    <path class="ofl-s-dark-ink" d="M 188 86 L 284 93 M 186 108 L 262 114 M 184 130 L 240 134"></path>
                    <circle class="ofl-s-ink-fill" cx="290" cy="68" r="12"></circle>
                    <path class="ofl-s-oat-stroke" d="M 285 68 L 295 68 M 290 63 L 290 73"></path>
                    <circle class="ofl-s-ink" cx="152" cy="176" r="5"></circle>
                    <path class="ofl-s-ink" stroke-dasharray="4 5" d="M 158 176 Q 210 186, 258 166"></path>
                </svg>
            `,
            pipeline: `
                <svg class="ofl-bento-svg" viewBox="0 0 360 215" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle class="ofl-s-oat" cx="180" cy="108" r="70"></circle>
                    <rect class="ofl-s-ink ofl-s-card" x="18" y="68" width="76" height="78" rx="14"></rect>
                    <line class="ofl-s-ink" x1="34" y1="92" x2="78" y2="92"></line>
                    <line class="ofl-s-ink" x1="34" y1="108" x2="70" y2="108"></line>
                    <line class="ofl-s-ink" x1="34" y1="124" x2="62" y2="124"></line>
                    <path class="ofl-s-ink" d="M 100 107 L 128 107"></path>
                    <polyline class="ofl-s-ink" points="122,100 130,107 122,114"></polyline>
                    <rect class="ofl-s-terracotta ofl-s-ink-stroke" x="136" y="46" width="88" height="122" rx="18"></rect>
                    <line class="ofl-s-dark-ink" x1="156" y1="84" x2="156" y2="128"></line>
                    <line class="ofl-s-dark-ink" x1="172" y1="70" x2="172" y2="142"></line>
                    <line class="ofl-s-dark-ink" x1="188" y1="78" x2="188" y2="134"></line>
                    <line class="ofl-s-dark-ink" x1="204" y1="92" x2="204" y2="120"></line>
                    <path class="ofl-s-ink" d="M 230 107 L 258 107"></path>
                    <polyline class="ofl-s-ink" points="252,100 260,107 252,114"></polyline>
                    <rect class="ofl-s-mint ofl-s-ink-stroke" x="266" y="64" width="76" height="86" rx="14"></rect>
                    <polyline class="ofl-s-dark-ink" points="286,108 298,120 322,94"></polyline>
                    <circle class="ofl-s-ink" cx="180" cy="24" r="4"></circle>
                    <path class="ofl-s-ink" stroke-dasharray="4 5" d="M 56 64 Q 112 24, 174 24 Q 248 24, 304 60"></path>
                </svg>
            `,
            after: `
                <svg class="ofl-bento-svg" viewBox="0 0 360 215" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle class="ofl-s-terracotta" cx="96" cy="64" r="34" opacity="0.22"></circle>
                    <rect class="ofl-s-ink ofl-s-card" x="28" y="34" width="234" height="142" rx="18"></rect>
                    <line class="ofl-s-ink" x1="54" y1="68" x2="148" y2="68"></line>
                    <line class="ofl-s-ink" x1="54" y1="84" x2="112" y2="84" opacity="0.55"></line>
                    <path class="ofl-s-ink" stroke-dasharray="3 5" d="M 54 146 L 236 146" opacity="0.35"></path>
                    <polyline class="ofl-s-ink" points="56,144 104,108 154,126 228,70"></polyline>
                    <circle class="ofl-s-ink-fill" cx="104" cy="108" r="4"></circle>
                    <circle class="ofl-s-ink-fill" cx="154" cy="126" r="4"></circle>
                    <circle class="ofl-s-terracotta-fill" cx="228" cy="70" r="6"></circle>
                    <rect class="ofl-s-mint ofl-s-ink-stroke" x="218" y="96" width="114" height="82" rx="16"></rect>
                    <line class="ofl-s-dark-ink" x1="242" y1="126" x2="306" y2="126"></line>
                    <line class="ofl-s-dark-ink" x1="242" y1="146" x2="288" y2="146"></line>
                    <polyline class="ofl-s-dark-ink" points="292,146 298,152 310,138"></polyline>
                </svg>
            `
        }
    };

    const FIELD_NOTES = [
        {
            id: 'note-fintura',
            code: 'NOTE 01 · JUN 2026 · FINTURA',
            title: 'How Fintura parses financial PDFs 400x faster than row-by-row scripts',
            summary: 'Replacing slow row-by-row PDF scripts with exact layout-based table extraction, smart OCR fallback for scans, and strict per-company database isolation.',
            meta: '400x Faster Parsing · ~45ms API · Jun 2026',
            url: 'notes/coordinate-pdf-parsing.html',
            track: '3-7 Day Engineering Sprint',
            problem: 'Standard row-by-row PDF scripts and page-by-page AI calls stall on long bank statements and can silently flip debit and credit amounts.',
            architecture: [
                'Reads exact text positions on digital PDFs to extract clean table columns in bulk — 400x faster than standard row-by-row processing.',
                'Enforces strict company-level data isolation directly inside PostgreSQL so no client can ever see another client’s records.',
                'Automatically checks that total debits equal total credits before exporting to QuickBooks (QBO), CSV, or JSON.'
            ],
            metrics: ['400x Faster PDF Parsing', '~45ms local parser API', 'Per-Company DB Isolation'],
            repo: 'https://github.com/anuragpareek016/fintura'
        },
        {
            id: 'note-rag',
            code: 'NOTE 02 · JUL 2026 · SMART SEARCH',
            title: 'Cutting AI wrapper bloat: <30ms local search vs. external API delays',
            summary: 'Replacing slow multi-step AI chains with a direct FastAPI semantic search service while transparently showing real-world external API response times.',
            meta: '<30ms Local Search · 500–1200ms Total · Jul 2026',
            url: 'notes/anti-wrapper-rag-latency.html',
            track: '3-7 Day Engineering Sprint',
            problem: 'Over-engineered AI agent chains pile extra retries and delays onto simple search tasks, slowing responses and inflating API bills.',
            architecture: [
                'Removed unnecessary multi-step wrappers in favor of direct vector search (under 30ms for local search math).',
                'Transparent performance benchmarks: total response time is ~500–1200ms when calling external embedding APIs, or under 300ms when running local models.',
                'Runs automated pre-deployment checks before every container release so broken code never reaches production.'
            ],
            metrics: ['<30ms local search', '~500–1200ms end-to-end', 'Automated release checks'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api'
        },
        {
            id: 'note-vision',
            code: 'NOTE 03 · SEP 2026 · OFFLINE VISION',
            title: 'Tuned offline vision AI that cuts warehouse carton counting errors by 40%',
            summary: 'Reducing stacked-carton counting errors by 40% in lab benchmarks using an offline mobile AI model that works without warehouse Wi-Fi.',
            meta: '-40% Counting Errors · 100% Offline · Sep 2026',
            url: 'notes/yolov8-edge-calibration.html',
            track: 'Full Production Build',
            problem: 'Spotty warehouse Wi-Fi stalls cloud camera uploads, while default AI detector settings double-count closely stacked boxes.',
            architecture: [
                'Compressed and optimized a YOLOv8 vision model to run directly on mobile devices with zero cloud dependency.',
                'Fine-tuned detection thresholds against stacked-box test sets, cutting counting errors by 40% compared to default settings.',
                'Built local offline queues inside a Flutter mobile app so warehouse teams can keep scanning even when internet drops.'
            ],
            metrics: ['-40% counting errors (lab test)', '100% offline on-device', 'Flutter mobile app'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI'
        }
    ];

    const PRINCIPLES = [
        {
            num: '01',
            title: 'Zero-hallucination guardrails built into every workflow',
            desc: 'AI handles unstructured text, triage, and synthesis while deterministic code enforces math, approvals, and business rules, so your automation never invents numbers or embarrasses your brand.'
        },
        {
            num: '02',
            title: 'Private, bank-grade data boundaries by default',
            desc: 'Your company data stays isolated inside your own secure infrastructure and never trains public models. Access controls are enforced at the database layer, never fragile prompts.'
        },
        {
            num: '03',
            title: 'From first AI setup to advanced agents under one roof',
            desc: 'Start with a quick workflow automation setup and scale into 24/7 autonomous AI agents and custom production systems without switching agencies or rebuilding from scratch.'
        },
        {
            num: '04',
            title: '100% IP ownership and direct senior engineers',
            desc: 'No black-box retainers or account managers. Work directly with the engineers building your AI stack, get a clear roadmap within 48 hours, and own 100% of your code and workflows.'
        }
    ];

    const STACK_MATRIX = [
        {
            code: '01 · AI AGENTS & ORCHESTRATION',
            sla: '24/7 Cited Agents · Guardrails',
            tags: ['OpenAI / Claude / Gemini', 'AI Agents', 'Private RAG Search', 'Prompt Guardrails', 'MCP Connectors', 'Voice & Chat Bots']
        },
        {
            code: '02 · WORKFLOW & OPS AUTOMATION',
            sla: '20+ Hrs/Wk Saved · Auto Sync',
            tags: ['n8n & Make', 'CRM & WhatsApp Sync', 'Document & PDF AI', 'Email & Inbox Triage', 'Slack & ERP Webhooks']
        },
        {
            code: '03 · CUSTOM AI BACKENDS & SECURITY',
            sla: 'Bank-Grade Isolation · 100% IP',
            tags: ['Python & FastAPI', 'PostgreSQL RLS', 'Docker & Cloud Run', 'Automated QA Tests', 'Private Cloud Deploy']
        },
        {
            code: '04 · EXECUTIVE BI, DATA & VISION AI',
            sla: '50K+ Rows · Offline Edge Ready',
            tags: ['Power BI & SQL', 'Demand Forecasting', 'React & Flutter Apps', 'Offline Vision AI', 'Live ROI Dashboards']
        }
    ];

    const ART_DIMS = {
        about: [965, 825],
        principles: [816, 1075],
        privacy: [800, 765],
        process: [879, 766],
        research: [1017, 747],
        services: [820, 624],
        terms: [852, 711],
        vault: [718, 632],
        vision: [987, 722],
        'workflow-before': [1120, 414],
        'workflow-pipeline': [1120, 452],
        'workflow-after': [1120, 343],
        'field-notes-tall': [864, 1115]
    };

    function renderArtPlate(name, altText, extraClass = '') {
        const safeAlt = String(altText || 'OpenFrontier Labs editorial illustration').replace(/"/g, '&quot;');
        const cls = extraClass ? ` ${extraClass}` : '';
        const dims = ART_DIMS[name];
        const dimAttrs = dims ? ` width="${dims[0]}" height="${dims[1]}"` : '';
        return `
            <figure class="ofl-art-plate${cls}">
                <img src="assets/images/editorial/art-${name}-light.webp?v=3" alt="${safeAlt}" class="ofl-art-img ofl-art-img--light"${dimAttrs} loading="lazy" decoding="async">
                <img src="assets/images/editorial/art-${name}-dark.webp?v=3" alt="${safeAlt}" class="ofl-art-img ofl-art-img--dark"${dimAttrs} loading="lazy" decoding="async">
            </figure>
        `;
    }

    window.OFLEditorialData = {
        SPOT_ART,
        FIELD_NOTES,
        PRINCIPLES,
        STACK_MATRIX,
        renderArtPlate
    };
})();
