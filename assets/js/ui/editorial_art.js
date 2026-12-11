/* ==========================================================================
   OPENFRONTIER LABS — ANTHROPIC EDITORIAL SPOT ART & FIELD NOTES DATA
   Organic Ink-Line + Muted Terracotta Risograph vector illustrations,
   scholarly Field Notes architecture essays, and interactive System Card data.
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
                <svg class="ofl-bento-svg" viewBox="0 0 320 190" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect class="ofl-s-oat" x="28" y="34" width="110" height="122" rx="14" transform="rotate(-6 83 95)"></rect>
                    <rect class="ofl-s-ink ofl-s-card" x="34" y="40" width="104" height="114" rx="12" transform="rotate(-6 86 97)"></rect>
                    <line class="ofl-s-ink" x1="50" y1="68" x2="112" y2="62"></line>
                    <line class="ofl-s-ink" x1="52" y1="86" x2="104" y2="81"></line>
                    <line class="ofl-s-ink" x1="54" y1="104" x2="96" y2="100"></line>
                    <rect class="ofl-s-terracotta ofl-s-ink-stroke" x="148" y="48" width="136" height="92" rx="14" transform="rotate(4 216 94)"></rect>
                    <path class="ofl-s-ink" d="M 168 78 L 258 84 M 166 98 L 238 103 M 165 118 L 220 122"></path>
                    <circle class="ofl-s-ink-fill" cx="256" cy="58" r="10"></circle>
                    <path class="ofl-s-oat-stroke" d="M 252 58 L 260 58 M 256 54 L 256 62"></path>
                </svg>
            `,
            pipeline: `
                <svg class="ofl-bento-svg" viewBox="0 0 320 190" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect class="ofl-s-ink ofl-s-card" x="22" y="64" width="66" height="62" rx="12"></rect>
                    <line class="ofl-s-ink" x1="36" y1="86" x2="74" y2="86"></line>
                    <line class="ofl-s-ink" x1="36" y1="100" x2="64" y2="100"></line>
                    <path class="ofl-s-ink" d="M 94 95 L 116.5 95"></path>
                    <polyline class="ofl-s-ink" points="112,89 119,95 112,101"></polyline>
                    <rect class="ofl-s-terracotta ofl-s-ink-stroke" x="124" y="48" width="76" height="94" rx="16"></rect>
                    <line class="ofl-s-dark-ink" x1="142" y1="78" x2="142" y2="112"></line>
                    <line class="ofl-s-dark-ink" x1="155" y1="68" x2="155" y2="122"></line>
                    <line class="ofl-s-dark-ink" x1="168" y1="74" x2="168" y2="116"></line>
                    <line class="ofl-s-dark-ink" x1="181" y1="84" x2="181" y2="106"></line>
                    <path class="ofl-s-ink" d="M 206 95 L 228.5 95"></path>
                    <polyline class="ofl-s-ink" points="224,89 231,95 224,101"></polyline>
                    <rect class="ofl-s-oat ofl-s-ink-stroke" x="236" y="60" width="66" height="70" rx="12"></rect>
                    <polyline class="ofl-s-ink" points="254,96 264,106 284,84"></polyline>
                </svg>
            `,
            after: `
                <svg class="ofl-bento-svg" viewBox="0 0 320 190" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect class="ofl-s-ink ofl-s-card" x="30" y="34" width="204" height="122" rx="16"></rect>
                    <line class="ofl-s-ink" x1="52" y1="64" x2="128" y2="64"></line>
                    <polyline class="ofl-s-ink" points="54,126 92,98 134,112 198,66"></polyline>
                    <circle class="ofl-s-terracotta-fill" cx="198" cy="66" r="5"></circle>
                    <rect class="ofl-s-mint ofl-s-ink-stroke" x="198" y="86" width="94" height="68" rx="16"></rect>
                    <line class="ofl-s-dark-ink" x1="218" y1="112" x2="270" y2="112"></line>
                    <line class="ofl-s-dark-ink" x1="218" y1="128" x2="254" y2="128"></line>
                </svg>
            `
        }
    };

    const FIELD_NOTES = [
        {
            id: 'note-fintura',
            code: 'NOTE 01 · FINTURA ENGINE',
            title: 'How Fintura hit 400x PDF throughput without brittle OCR',
            summary: 'Replacing sequential LLM PDF loops with vectorized Pandas parsers and engine-enforced PostgreSQL Row-Level Security.',
            meta: '400x Throughput · 45ms API · 4 min read',
            track: 'AI Automation / FastAPI Sprint',
            problem: 'Accounting teams were spending 10+ hours weekly extracting multi-page multi-bank statements using fragile regex scripts and slow per-page LLM calls that frequently hallucinated negative balances.',
            architecture: [
                'Built a deterministic two-stage ingestion engine in Python/FastAPI combining vectorized Pandas table reconstruction with calibrated OCR fallback only on scanned pages.',
                'Enforced multi-tenant isolation inside PostgreSQL itself using Row-Level Security (RLS) policies keyed on request JWT tenant claims.',
                'Validated every extracted ledger row with double-entry invariant assertions (Debits == Credits) before generating QBO, CSV, and JSON exports.'
            ],
            metrics: ['400x Throughput vs manual', '45ms P95 FastAPI latency', '100% Postgres RLS isolation'],
            repo: 'https://github.com/anuragpareek016/fintura',
            demo: 'https://fintura-eight.vercel.app'
        },
        {
            id: 'note-rag',
            code: 'NOTE 02 · SEMANTIC RETRIEVAL',
            title: 'Tuning semantic RAG microservices under 300ms on Cloud Run',
            summary: 'Moving beyond keyword lookups using Cosine Similarity & KNN indexing inside stateless Dockerized FastAPI containers.',
            meta: '<300ms Latency · 99.9% Uptime · 3 min read',
            track: 'AI Automation / FastAPI Sprint',
            problem: 'Keyword search missed paraphrased intent and domain concepts across long structured corpora, while heavyweight agent frameworks introduced 2–4 second cold-start delays.',
            architecture: [
                'Removed unnecessary chain abstractions and implemented a clean vectorized embedding index using normalized Cosine Similarity & KNN lookup.',
                'Pre-warmed embedding models inside slim Alpine/Python Docker containers deployed to Google Cloud Run with request-level Pydantic validation.',
                'Added Pytest regression fixtures checking retrieval top-k precision before every deployment.'
            ],
            metrics: ['<300ms Query P95', '99.9% Service uptime', 'Zero wrapper bloat'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api'
        },
        {
            id: 'note-vision',
            code: 'NOTE 03 · EDGE COMPUTER VISION',
            title: 'Offline-first YOLOv8 carton auditing at calibrated IoU 0.70',
            summary: 'Eliminating cloud dependencies on the warehouse floor using quantized ONNX inference inside a Flutter DDD client.',
            meta: '-40% Counting Variance · Zero Cloud · 3 min read',
            track: 'Edge CV / Full-Stack Build',
            problem: 'Warehouse loading docks suffer spotty connectivity and strict real-time throughput needs where round-tripping HD frames to a cloud GPU breaks operator workflow.',
            architecture: [
                'Quantized custom-trained YOLOv8 weights to lightweight ONNX runtime with calibrated NMS IoU (0.70) and confidence (0.27) tuned on stacked carton angles.',
                'Wrapped camera frame pipelines in Flutter Domain-Driven Design (Riverpod) with local queue persistence until warehouse sync.',
                'Paired edge counts directly against PostgreSQL dispatch manifests with conflict audit trails.'
            ],
            metrics: ['-40% Audit errors', 'Offline zero-cloud execution', 'IoU 0.70 / Conf 0.27'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            demo: 'https://logistics-vision-ai.vercel.app'
        }
    ];

    const PRINCIPLES = [
        {
            num: '01',
            title: 'Determinism over LLM wrapper fragility',
            desc: 'We never put probabilistic prompts where vectorization, typed schemas, or SQL constraints belong. LLMs reason; deterministic code validates.'
        },
        {
            num: '02',
            title: 'Isolation enforced at the database engine',
            desc: 'Multi-tenant security belongs in PostgreSQL Row-Level Security policies — never just hope in an API middleware filter.'
        },
        {
            num: '03',
            title: 'Pytest suites & EXPLAIN ANALYZE before handoff',
            desc: 'Every FastAPI route, PDF extractor, and analytical query ships with automated tests, benchmark numbers, and readable docs.'
        },
        {
            num: '04',
            title: 'Async execution with 4+ hrs daily live overlap',
            desc: 'Direct engineer access via GitHub/Slack/Loom without account managers, overlapping live across US EST and UK/EU windows.'
        }
    ];

    const STACK_MATRIX = [
        {
            code: '01 // AI & BACKEND INFRA',
            sla: '<300ms RAG · AsyncIO',
            tags: ['Python', 'FastAPI', 'LLMs & RAG', 'Docker', 'GCP Cloud Run', 'Postman']
        },
        {
            code: '02 // DATA & POSTGRES RLS',
            sla: '400x PDF · Row Security',
            tags: ['PostgreSQL & RLS', 'Pandas & NumPy', 'SQL / MySQL', 'Scikit-learn']
        },
        {
            code: '03 // EXECUTIVE BI & APPS',
            sla: '50K+ Rows · +25% Accuracy',
            tags: ['Power BI (DAX)', 'Tableau', 'React & Vite', 'Flutter DDD']
        },
        {
            code: '04 // EDGE VISION & SHIPPING',
            sla: '-40% Errors · CI/CD',
            tags: ['YOLO / Edge CV', 'Git / GitHub', 'Pytest Suites', 'macOS Security']
        }
    ];

    function renderArtPlate(name, altText, extraClass = '') {
        const safeAlt = String(altText || 'OpenFrontier Labs editorial illustration').replace(/"/g, '&quot;');
        const cls = extraClass ? ` ${extraClass}` : '';
        return `
            <figure class="ofl-art-plate${cls}">
                <img src="assets/images/editorial/art-${name}-light.png" alt="${safeAlt}" class="ofl-art-img ofl-art-img--light" decoding="async">
                <img src="assets/images/editorial/art-${name}-dark.png" alt="${safeAlt}" class="ofl-art-img ofl-art-img--dark" decoding="async">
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
