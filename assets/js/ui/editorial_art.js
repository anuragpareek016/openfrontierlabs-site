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
            title: 'How Fintura hit 400x PDF parsing speedup vs. row-by-row .iterrows()',
            summary: 'Replacing .iterrows() PDF loops with vectorized Pandas coordinate slicing, selective OCR fallback, and PostgreSQL Row-Level Security.',
            meta: '400x vs .iterrows() · ~45ms API · Jun 2026',
            url: 'notes/coordinate-pdf-parsing.html',
            track: '3-7 Day Engineering Sprint',
            problem: 'Row-by-row DataFrame .iterrows() loops and multimodal per-page LLM calls stall multi-page bank statements and risk silent debit/credit sign errors.',
            architecture: [
                'Extract digital PDF word coordinates cleanly and slice tabular columns vectorized in Pandas (400x speedup vs. .iterrows() on Fintura benchmarks).',
                'Enforce tenant isolation inside PostgreSQL FORCE ROW LEVEL SECURITY policies bound to verified JWT tenant claims.',
                'Assert double-entry accounting equality (Debits == Credits) in Pytest prior to QBO, CSV, and JSON export.'
            ],
            metrics: ['400x vs .iterrows() (Jun 2026)', '~45ms local parser API', 'PostgreSQL FORCE RLS'],
            repo: 'https://github.com/anuragpareek016/fintura'
        },
        {
            id: 'note-rag',
            code: 'NOTE 02 · JUL 2026 · SEMANTIC RETRIEVAL',
            title: 'Anti-wrapper retrieval: <30ms vector math vs. external API bounds',
            summary: 'Cutting multi-hop orchestration wrappers in FastAPI with direct Cosine Similarity & KNN indexing while accounting honestly for external embed latency.',
            meta: '<30ms Local Lookup · 500–1200ms E2E · Jul 2026',
            url: 'notes/anti-wrapper-rag-latency.html',
            track: '3-7 Day Engineering Sprint',
            problem: 'Heavy agent chains stack redundant prompt retries on top of keyword queries, whereas clean vector lookups cut wrapper bloat down to typed FastAPI routes.',
            architecture: [
                'Removed multi-step chain abstractions and implemented normalized Cosine Similarity & KNN matrix lookup (<30ms vector math locally).',
                'Honest README telemetry: end-to-end latency sits ~500–1200ms when calling external LLM embed APIs; switch to local MiniLM weights when hard sub-300ms E2E is required.',
                'Added recursive AST Pytest syntax checks prior to Docker container boot.'
            ],
            metrics: ['<30ms local Cosine/KNN', '~500–1200ms E2E w/ external embed', 'Pytest AST syntax gate'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api'
        },
        {
            id: 'note-vision',
            code: 'NOTE 03 · SEP 2026 · EDGE COMPUTER VISION',
            title: 'Calibrating YOLOv8 ONNX at IoU 0.70 / Conf 0.27 for offline counting',
            summary: 'Reducing stacked-carton counting variance by 40% in lab benchmarks using quantized ONNX inference inside a Flutter DDD mobile client.',
            meta: '-40% Lab Variance · IoU 0.70 / Conf 0.27 · Sep 2026',
            url: 'notes/yolov8-edge-calibration.html',
            track: 'Full Production Build',
            problem: 'Warehouse dock Wi-Fi stalls cloud frame roundtrips while default NMS thresholds double-count closely stacked cartons.',
            architecture: [
                'Quantized YOLOv8 detection weights into local ONNX Runtime for self-contained device camera frame execution.',
                'Tuned NMS IoU (0.70) and confidence (0.27) against uncalibrated baselines (-40% counting variance on carton test fixtures).',
                'Decoupled local camera queues inside Flutter Riverpod DDD repositories independent of login portal administration.'
            ],
            metrics: ['-40% counting variance (lab bench)', 'Offline ONNX execution', 'IoU 0.70 / Conf 0.27'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI'
        }
    ];

    const PRINCIPLES = [
        {
            num: '01',
            title: 'Agents for judgment, deterministic code for truth',
            desc: 'Where reasoning helps, we wire typed LLM tools; where correctness, math, or schemas are non-negotiable, deterministic Python and SQL enforce every invariant.'
        },
        {
            num: '02',
            title: 'Tenant isolation inside the database engine',
            desc: 'Multi-tenant security belongs in PostgreSQL FORCE ROW LEVEL SECURITY policies, never just an API filter that one missed query can bypass.'
        },
        {
            num: '03',
            title: 'Measurable baselines and honest labels everywhere',
            desc: 'Every benchmark states what it was compared against, how it was measured, and whether a project is a client delivery, R&D prototype, or internal benchmark.'
        },
        {
            num: '04',
            title: 'Team-led sprints with 4+ hrs Eastern Time overlap',
            desc: 'Start with a free 20-minute fit call, then build directly with our engineering team. Reply within 24 hours, technical plan in 48 hours.'
        }
    ];

    const STACK_MATRIX = [
        {
            code: '01 // AI & FASTAPI INFRA',
            sla: 'Cited JSON · AsyncIO',
            tags: ['Python', 'FastAPI', 'LLMs & RAG', 'Docker', 'aiogram', 'Postman']
        },
        {
            code: '02 // DATA & POSTGRES RLS',
            sla: '400x Parse (vs .iterrows)',
            tags: ['PostgreSQL & RLS', 'Pandas & NumPy', 'SQL / MySQL', 'Scikit-learn']
        },
        {
            code: '03 // EXECUTIVE BI & PORTALS',
            sla: '50K+ Rows · +25% Accuracy',
            tags: ['Power BI (DAX)', 'Tableau', 'React & Vite', 'Flutter DDD']
        },
        {
            code: '04 // EDGE CV & SECURITY',
            sla: '-40% Lab Variance · Electron/C',
            tags: ['YOLO / Edge CV', 'Git / GitHub', 'Pytest Suites', 'Electron & Node.js']
        }
    ];

    const ART_DIMS = {
        about: [892, 578],
        assembly: [597, 784],
        benchmarks: [718, 708],
        engine: [765, 664],
        fitcall: [810, 709],
        journal: [840, 484],
        matrix: [620, 754],
        principles: [583, 727],
        privacy: [800, 765],
        process: [534, 768],
        relay: [545, 788],
        research: [920, 377],
        services: [820, 624],
        terms: [852, 711],
        vault: [718, 632],
        vision: [355, 604],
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
                <img src="assets/images/editorial/art-${name}-light.webp?v=2" alt="${safeAlt}" class="ofl-art-img ofl-art-img--light"${dimAttrs} loading="eager" decoding="async">
                <img src="assets/images/editorial/art-${name}-dark.webp?v=2" alt="${safeAlt}" class="ofl-art-img ofl-art-img--dark"${dimAttrs} loading="eager" decoding="async">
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
