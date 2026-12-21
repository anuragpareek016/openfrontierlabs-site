/* ==========================================================================
   OPENFRONTIER LABS · SHIPPED SYSTEMS & CASE STUDIES CATALOG
   Clear, plain-English project dossiers with honest provenance & baselines.
   ========================================================================== */

(function () {
    const DOMAINS = [
        { id: 'all', label: 'All Systems' },
        { id: 'doc-fintech', label: 'PDF & FinTech' },
        { id: 'ai-agents', label: 'AI & Search' },
        { id: 'data-bi', label: 'SQL & Dashboards' },
        { id: 'vision-native', label: 'Offline Vision & Apps' },
        { id: 'security', label: 'Security Tooling' }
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
            stack: ['Next.js 15', 'TypeScript', 'Python', 'FastAPI', 'Pandas', 'PostgreSQL Security'],
            repo: 'https://github.com/anuragpareek016/fintura',
            relatedService: {
                label: 'Core 02: High-Speed Financial PDF Engines',
                href: 'services.html#svc-financial-pdf-engines'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Fintura Financial PDF Engine'
        },
        {
            id: 'logistics-vision',
            enabled: true,
            featured: true,
            domain: 'vision-native',
            code: 'CASE 02 · STUDIO R&D PROTOTYPE · OFFLINE VISION',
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
                label: 'Core 05: Offline Mobile Vision AI',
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
            code: 'CASE 03 · PERSONAL BUILD · EDUCATIONAL SEARCH API',
            kindLabel: 'Personal Build',
            badge: 'sys-gita-rag',
            title: 'Gita AI API · Semantic Search Microservice',
            tagline: 'Personal educational REST API built with Python/FastAPI that searches passages by meaning instead of exact keywords (<30ms local search; ~500–1200ms end-to-end with external AI APIs).',
            metrics: [
                '<30ms Local Search',
                '~500–1200ms End-to-End',
                'Dockerized FastAPI + Tests'
            ],
            baselineNote: 'Benchmark note (Mar 2025): Local vector search completes in under 30ms; end-to-end time is ~500–1200ms when calling external embedding APIs. Personal educational build.',
            flow: ['Natural Language Query', 'Semantic Vector Ranking', 'Cited Passage JSON'],
            bottleneck: 'Standard keyword searches miss paraphrased questions; semantic embeddings match conceptual meaning without heavy agent frameworks.',
            architecture: [
                'Lean FastAPI search endpoints matching user questions by meaning across pre-indexed passages.',
                'Packaged in Docker and protected by automated pre-launch syntax and test checks.',
                'Designed to swap external embedding APIs for local models whenever sub-300ms total response time is needed.'
            ],
            stack: ['Python 3.11', 'FastAPI', 'Vector Search', 'Docker', 'Automated Tests'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            relatedService: {
                label: 'Core 01: Semantic Search & AI APIs',
                href: 'services.html#svc-rag-microservices'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Gita AI Semantic Search API'
        },
        {
            id: 'vinayak-forecasting',
            enabled: true,
            featured: false,
            domain: 'data-bi',
            code: 'CASE 04 · PRIOR INDUSTRY ENGAGEMENT · VINAYAK LOGISTICS (2025)',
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
                label: 'Core 04: SQL, Forecasting & Executive BI',
                href: 'services.html#svc-powerbi-forecasting-suite'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to 50K+ Fleet Forecasting & BI'
        },
        {
            id: 'flipbook-reader',
            enabled: true,
            featured: false,
            domain: 'vision-native',
            code: 'CASE 05 · STUDIO PRODUCT · NATIVE DESKTOP READER',
            kindLabel: 'Studio Build',
            badge: 'sys-flipbook-3d',
            title: 'FlipBook Reader · Native 3D PDF Engine',
            tagline: 'Local offline macOS & Windows 3D GPU PDF viewer rendering smooth 60fps page-curl physics, dynamic fold shadows, and instant page pre-loading.',
            metrics: [
                '60fps Spring Page-Curl',
                'Offline macOS + Windows',
                'Instant Page Pre-Loading'
            ],
            baselineNote: 'Open-source macOS and Windows desktop builds; runs 100% offline with zero cloud PDF uploads.',
            flow: ['Local PDF Stream', '3D Page-Curl & Shadows', 'Cached Spread Viewer'],
            bottleneck: 'Standard browser PDF viewers lacked smooth physical page feel and lagged on dense multi-hundred-page books.',
            architecture: [
                'Built smooth 3D page-curl physics and dynamic fold shadows for natural reading.',
                'Pre-loads adjacent pages in the background so flipping through long books feels instant.',
                'Published clean open-source desktop builds for both macOS and Windows.'
            ],
            stack: ['JavaScript', '3D GPU Graphics', 'macOS', 'Windows', 'Offline PDF'],
            repo: 'https://github.com/anuragpareek016/flipbook-reader',
            extraLink: {
                label: 'Windows Source ↗',
                href: 'https://github.com/anuragpareek016/flipbook-reader-windows'
            },
            relatedService: {
                label: 'React, Flutter & Desktop Tooling',
                href: 'services.html#svc-native-apps-tooling'
            },
            trackOption: 'Full Production Build',
            trackLabel: 'Similar to FlipBook Native Desktop Build'
        },
        {
            id: 'mac-soc',
            enabled: true,
            featured: false,
            domain: 'security',
            code: 'CASE 06 · PERSONAL TOOL · MACOS SECURITY UTILITY',
            kindLabel: 'Personal Build',
            badge: 'sys-mac-soc',
            title: 'Mac-SOC · macOS Security Monitor',
            tagline: 'Lightweight macOS desktop security monitor built in Electron and Node.js for inspecting app privacy permissions, startup items, and firewall rules.',
            metrics: [
                'Electron + Node.js',
                'Permissions & Startup Audit',
                'Built-In Firewall Controls'
            ],
            baselineNote: 'Built with Electron, Node.js, and native macOS helpers; production Apple system-extension signing requires paid Apple Developer entitlements.',
            flow: ['macOS System Logs', 'Local Live Monitor', 'Firewall Controls'],
            bottleneck: 'Heavy enterprise security agents slow down developer laptops, while manual Terminal commands leave privacy permissions and startup items hard to inspect.',
            architecture: [
                'Clean Electron desktop interface connected to a local Node.js collector for real-time process and startup visibility.',
                'Inspects key macOS security records including app privacy permissions, download quarantine logs, and startup daemons.',
                'Provides quick operator toggles for macOS firewall protection.'
            ],
            stack: ['Electron', 'JavaScript', 'Node.js', 'macOS Security', 'Firewall'],
            repo: 'https://github.com/anuragpareek016/Mac-SOC',
            relatedService: {
                label: 'Desktop & Security Utilities',
                href: 'services.html#svc-native-apps-tooling'
            },
            trackOption: 'Full Production Build',
            trackLabel: 'Similar to Mac-SOC Security Utility'
        },
        {
            id: 'telegram-ai-bot',
            enabled: true,
            featured: false,
            domain: 'ai-agents',
            code: 'CASE 07 · PERSONAL BUILD · AUTOMATED CHAT BOT',
            kindLabel: 'Personal Build',
            badge: 'sys-telegram-bot',
            title: 'Telegram AI Bot · Automated Assistant',
            tagline: 'High-concurrency Python Telegram assistant powered by Google Gemini, persistent SQLite conversation history, and automated tests.',
            metrics: [
                'High-Concurrency Async',
                'Saved Chat History',
                'Automated Test Suite'
            ],
            baselineNote: 'Public GitHub repository built with Python 3.11, Google Gemini API, and SQLite conversation storage.',
            flow: ['Telegram Message', 'Async Message Router', 'Saved History + Gemini'],
            bottleneck: 'Basic single-file bots stall when multiple users message at once and forget conversation history on restart.',
            architecture: [
                'Modular async Python handlers keep replies fast even during concurrent chat bursts.',
                'Stores multi-turn conversation history cleanly in a local SQLite database.',
                'Includes automated unit tests verifying command responses before deployment.'
            ],
            stack: ['Python 3.11', 'Telegram Bot', 'Gemini API', 'SQLite', 'Automated Tests'],
            repo: 'https://github.com/anuragpareek016/telegram-ai-bot',
            relatedService: {
                label: 'Automated Telegram & WhatsApp Workers',
                href: 'services.html#svc-async-channel-bots'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Automated Telegram AI Bot'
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
            system: 'Gita AI API (Personal Build)',
            metric: '<30ms Local Search · ~500–1200ms Total (2026)',
            method: 'Baseline: in-memory semantic vector search; end-to-end time includes external AI embedding API network call',
            invariant: 'Automated pre-launch test checks before every Docker release'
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
        }
    ];

    window.OFLSystemsCatalog = {
        DOMAINS,
        SYSTEMS,
        BENCHMARK_LEDGER
    };
})();
