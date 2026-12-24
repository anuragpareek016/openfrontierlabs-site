/* ==========================================================================
   OPENFRONTIER LABS · SHIPPED SYSTEMS & CASE STUDIES CATALOG
   Clear, plain-English project dossiers with honest provenance & baselines.
   ========================================================================== */

(function () {
    const DOMAINS = [
        { id: 'all', label: 'All Systems' },
        { id: 'doc-fintech', label: 'PDF & FinTech' },
        { id: 'data-bi', label: 'Logistics & BI' },
        { id: 'ai-agents', label: 'Cited AI Search' },
        { id: 'vision-native', label: 'Offline Edge Vision' }
    ];

    const SYSTEMS = [
        {
            id: 'fintura',
            enabled: true,
            featured: true,
            domain: 'doc-fintech',
            code: 'CASE 01 · STUDIO PRODUCT · FINTECH & DOCUMENT ENGINE',
            kindLabel: 'Studio Product',
            badge: 'sys-fintura',
            title: 'Fintura · Financial PDF & Accounting Platform',
            tagline: 'High-speed Python/FastAPI bank statement extraction — 400x faster than standard row-by-row parsing (~45ms local API) with strict per-company PostgreSQL isolation.',
            metrics: [
                '400x Faster PDF Parsing (Jun 2026)',
                '~45ms Local Parser API',
                'Per-Company DB Security'
            ],
            baselineNote: 'Benchmark note: Tested on multi-page bank statement PDFs comparing bulk layout extraction vs. standard row-by-row parsing. Full architecture is available to inspect in the public GitHub repository.',
            flow: ['Multi-Bank Statements', 'Bulk Layout + Smart OCR', 'Balanced QBO / CSV / JSON'],
            bottleneck: 'Manual data entry and fragile page-by-page AI scripts misalign columns and silently flip debit/credit signs across multi-page bank statements.',
            architecture: [
                'Two-stage extractor using bulk page-layout parsing on digital PDFs with automatic OCR fallback for scanned pages.',
                'Multi-tenant data isolation enforced directly inside PostgreSQL so no company can ever access another company’s records.',
                'Automated accounting checks verify that total debits equal total credits before exporting to QuickBooks (QBO), CSV, or JSON.'
            ],
            stack: ['Next.js 15', 'TypeScript', 'Python', 'FastAPI', 'Pandas', 'PostgreSQL RLS'],
            repo: 'https://github.com/anuragpareek016/fintura',
            relatedService: {
                label: 'Core 01: Bank Statement & Ledger Reconciliation Engines',
                href: 'services.html#svc-financial-pdf-engines'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Fintura Financial PDF Engine'
        },
        {
            id: 'vinayak-forecasting',
            enabled: true,
            featured: true,
            domain: 'data-bi',
            code: 'CASE 02 · PRIOR INDUSTRY ENGAGEMENT · VINAYAK LOGISTICS (2025)',
            kindLabel: 'Prior Industry Engagement',
            badge: 'sys-vinayak-bi',
            title: 'Vinayak Fleet & Demand Analytics Suite',
            tagline: 'Prior logistics analytics engagement modeling 50,000+ historical shipment records with time-series forecasting and optimized SQL routes (+25% allocation accuracy; -15% projected fuel model).',
            metrics: [
                '50,000+ Rows Modeled (Aug 2025)',
                '+25% Fleet Allocation Accuracy',
                '-15% Fuel (Projected Model)'
            ],
            baselineNote: 'Completed during Jun–Aug 2025 analytics engagement at Vinayak Logistics. Fuel saving (-15%) is an analytical model projection vs. historical baseline; client datasets are proprietary.',
            flow: ['50K+ Dispatch Records', 'Forecasting + SQL Routes', 'Power BI / Tableau KPI'],
            bottleneck: 'Manual spreadsheet averages hid seasonal hub surges, increasing vehicle idle time across regional routes.',
            architecture: [
                'Built Python and optimized PostgreSQL pipelines over 50,000+ shipment records using strict chronological train/test splits.',
                'Modeled corridor dispatch volumes with time-series forecasting and route distance analysis.',
                'Built interactive Power BI and Tableau dashboards for daily dispatch oversight.'
            ],
            stack: ['Prior Engagement', 'Python', 'Time-Series Forecasting', 'PostgreSQL', 'Power BI'],
            extraLink: {
                label: 'Studio Track Record →',
                href: 'about.html'
            },
            relatedService: {
                label: 'Core 03: SQL Tuning, Forecasting & Executive BI',
                href: 'services.html#svc-powerbi-forecasting-suite'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to 50K+ Fleet Forecasting & BI'
        },
        {
            id: 'logistics-vision',
            enabled: true,
            featured: false,
            domain: 'vision-native',
            code: 'CASE 03 · STUDIO R&D PROTOTYPE · OFFLINE VISION',
            kindLabel: 'Studio R&D Prototype',
            badge: 'sys-logistics-cv',
            title: 'Logistics Vision AI (SmartLoad) · Offline Carton Auditor',
            tagline: 'Offline-first Flutter mobile prototype running on-device vision AI to count stacked warehouse cartons without Wi-Fi (-40% counting errors in lab benchmarks).',
            metrics: [
                '-40% Lab Counting Errors',
                'Tuned Overlap Filtering',
                '100% Offline On-Device'
            ],
            baselineNote: 'Note: SmartLoad is the mobile app inside the Logistics Vision AI repository. Metrics reflect calibrated carton test benchmarks (2026), not live client warehouse volume.',
            flow: ['Phone Camera Frame', 'On-Device Vision AI', 'Offline Sync Queue'],
            bottleneck: 'Weak warehouse dock Wi-Fi stalls cloud camera uploads, while default AI detector settings double-count closely stacked cartons.',
            architecture: [
                'Compressed YOLOv8 object detector running directly on mobile devices with zero cloud roundtrips.',
                'Tuned detection and overlap thresholds to stop tightly stacked boxes from being counted twice.',
                'Cleanly separated Flutter mobile app, FastAPI backend, and React admin dashboard so offline scanning works even when internet drops.'
            ],
            stack: ['Flutter Mobile', 'YOLOv8', 'Offline AI', 'FastAPI', 'React Admin'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            relatedService: {
                label: 'Specialized: Offline Warehouse Vision AI',
                href: 'services.html#svc-edge-computer-vision'
            },
            trackOption: 'Full Production Build',
            trackLabel: 'Similar to Logistics Vision Offline AI'
        },
        {
            id: 'gita-ai',
            enabled: true,
            featured: false,
            domain: 'ai-agents',
            code: 'CASE 04 · ARCHITECTURE BENCHMARK · CITED RETRIEVAL API',
            kindLabel: 'Architecture Benchmark',
            badge: 'sys-gita-rag',
            title: 'Cited Semantic Retrieval Engine (Gita AI Benchmark)',
            tagline: 'Open-source Python/FastAPI retrieval benchmark proving sub-30ms local semantic lookup (~500–1200ms end-to-end with external AI APIs) without heavy agent frameworks.',
            metrics: [
                '<30ms Local Search',
                '~500–1200ms End-to-End',
                'Dockerized FastAPI + Tests'
            ],
            baselineNote: 'Benchmark note (Mar 2025): Validated on a structured 700-passage text corpus (Gita AI API). Local vector lookup completes in under 30ms; same lean retrieval pattern powers our enterprise RFP and SOP search sprints.',
            flow: ['Natural Language Query', 'Semantic Vector Ranking', 'Cited Passage JSON'],
            bottleneck: 'Standard keyword searches miss paraphrased questions, while bloated orchestration wrappers add seconds of latency and ungrounded answers.',
            architecture: [
                'Lean FastAPI search endpoints matching user questions by meaning across pre-indexed passages with exact citation anchors.',
                'Packaged in Docker and protected by automated pre-launch syntax and accuracy test checks.',
                'Designed to swap external embedding APIs for local models whenever sub-300ms total response time is needed.'
            ],
            stack: ['Python 3.11', 'FastAPI', 'Vector Search', 'Docker', 'Pytest'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            relatedService: {
                label: 'Core 02: Cited Knowledge Search & Proposal Automation',
                href: 'services.html#svc-rag-microservices'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Cited Semantic Search API'
        }
    ];

    const BENCHMARK_LEDGER = [
        {
            system: 'Fintura PDF Parser (Studio Product)',
            metric: '400x Faster Parsing · ~45ms API (Jun 2026)',
            method: 'Baseline: bulk layout-based table extraction vs. standard row-by-row processing across multi-page bank statements',
            invariant: 'Double-entry balance check (Debits = Credits) + per-company PostgreSQL isolation'
        },
        {
            system: 'Vinayak Analytics (Prior Engagement · 2025)',
            metric: '+25% Fleet Accuracy · -15% Fuel Projected (Aug 2025)',
            method: 'Baseline: time-series forecasting + optimized SQL routes across 50,000+ shipment records vs. static averages (fuel saving is a model projection)',
            invariant: 'Strict chronological train/test split (no future data leakage)'
        },
        {
            system: 'Logistics Vision AI / SmartLoad (R&D Prototype)',
            metric: '-40% Counting Errors in Lab Test Set (2026)',
            method: 'Baseline: tuned on-device YOLOv8 vision model vs. default uncalibrated thresholds on stacked carton test frames',
            invariant: '100% local on-device inference without cloud Wi-Fi dependency'
        },
        {
            system: 'Cited Semantic Retrieval Engine (Gita AI Benchmark)',
            metric: '<30ms Local Search · ~500–1200ms Total (Mar 2025)',
            method: 'Baseline: in-memory semantic vector search on 700-passage corpus; end-to-end time includes external AI embedding API network call',
            invariant: 'Automated pre-launch test checks before every Docker release'
        }
    ];

    window.OFLSystemsCatalog = {
        DOMAINS,
        SYSTEMS,
        BENCHMARK_LEDGER
    };
})();
