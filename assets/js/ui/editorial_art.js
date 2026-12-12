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
