/* ==========================================================================
   OPENFRONTIER LABS · SHIPPED SYSTEMS & CASE STUDIES CATALOG
   Strictly ordered 01..07, explicitly classified (Studio Product / Personal
   Build / Prior Industry Engagement), verified baselines + methods + dates, accurate repo
   tags, and ZERO fake live login walls or portfolio-homepage mislinks.
   ========================================================================== */

(function () {
    const DOMAINS = [
        { id: 'all', label: 'All Systems' },
        { id: 'doc-fintech', label: 'PDF & FinTech' },
        { id: 'ai-agents', label: 'AI & RAG' },
        { id: 'data-bi', label: 'SQL & BI' },
        { id: 'vision-native', label: 'Edge CV & Native' },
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
            title: 'Fintura · Financial PDF & RLS Platform',
            tagline: 'Vectorized Python/FastAPI bank statement extraction delivering 400x parsing speedup over row-by-row .iterrows() (~45ms local parser API latency) with PostgreSQL RLS.',
            metrics: [
                '400x Parse Speedup (vs .iterrows, Jun 2026)',
                '~45ms Local Parser API',
                'PostgreSQL RLS Policies'
            ],
            baselineNote: 'Baseline: multi-page statement PDF fixtures comparing vectorized Pandas slicing vs. row-by-row .iterrows(); Next.js + Supabase preview app sits behind account auth so public reviewers inspect full architecture in the un-archived GitHub repo.',
            flow: ['Multi-Bank Statements', 'Vectorized Pandas + OCR', 'Validated QBO / CSV / JSON'],
            bottleneck: 'Manual entry and naive regex or per-page LLM loops misalign columns and silently flip debit/credit signs across multi-page bank tables.',
            architecture: [
                'Deterministic two-stage parser using vectorized Pandas coordinate slicing with selective OCR fallback on scanned pages.',
                'Multi-tenant isolation enforced inside PostgreSQL Row-Level Security policies tied to verified tenant JWT claims.',
                'Automated Pytest balance assertions (Total Debits == Credits) checked prior to QBO, CSV, and JSON export.'
            ],
            stack: ['Next.js 15', 'TypeScript', 'Python', 'FastAPI', 'Pandas', 'PostgreSQL RLS'],
            repo: 'https://github.com/anuragpareek016/fintura',
            relatedService: {
                label: 'Core 02: Vectorized Financial PDF Engines',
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
            code: 'CASE 02 · STUDIO R&D PROTOTYPE · EDGE VISION',
            kindLabel: 'Studio R&D Prototype',
            badge: 'sys-logistics-cv',
            title: 'Logistics Vision AI (SmartLoad) · Edge Carton Auditor',
            tagline: 'Offline-first Flutter DDD mobile prototype running quantized YOLOv8/ONNX inference at calibrated IoU 0.70 / conf 0.27 (-40% counting variance in lab dataset benchmarks).',
            metrics: [
                '-40% Lab Variance (vs Uncalibrated)',
                'IoU 0.70 / Conf 0.27',
                'Offline ONNX Inference'
            ],
            baselineNote: 'Note: SmartLoad is the internal app identity inside the Logistics-Vision-AI monorepo; the Vercel admin web portal is login-protected and metrics reflect calibrated carton test benchmarks (2026), not live client deployment volume.',
            flow: ['Device Camera Frame', 'On-Device YOLOv8 ONNX', 'Offline Sync Queue'],
            bottleneck: 'Unreliable warehouse dock connectivity blocks cloud vision calls while uncalibrated NMS settings double-count stacked cardboard cartons.',
            architecture: [
                'Quantized YOLOv8 object detector exported to ONNX Runtime for on-device camera frame inference.',
                'Swept NMS Intersection-over-Union (0.70) and confidence (0.27) curves to curb duplicate boxes on tight pallets.',
                'Structured monorepo decoupling Flutter Riverpod DDD mobile client, FastAPI auth backend, and React admin console.'
            ],
            stack: ['Flutter DDD', 'YOLOv8', 'ONNX Runtime', 'FastAPI', 'Next/React Admin'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            relatedService: {
                label: 'Core 05: Offline Edge Computer Vision',
                href: 'services.html#svc-edge-computer-vision'
            },
            trackOption: 'Full Production Build',
            trackLabel: 'Similar to Logistics Vision Edge CV'
        },
        {
            id: 'gita-ai',
            enabled: true,
            featured: false,
            domain: 'ai-agents',
            code: 'CASE 03 · PERSONAL BUILD · EDUCATIONAL RAG API',
            kindLabel: 'Personal Build',
            badge: 'sys-gita-rag',
            title: 'Gita AI API · Semantic RAG Microservice',
            tagline: 'Personal educational REST API built with Python/FastAPI using Cosine Similarity & KNN vector embeddings in Docker (local vector math <30ms; ~500–1200ms e2e with external embed API).',
            metrics: [
                '<30ms Local Vector Lookup',
                '~500–1200ms E2E (External Embed)',
                'Dockerized FastAPI + AST Tests'
            ],
            baselineNote: 'Measurement context (Mar 2025 suite): <30ms local cosine/KNN vector lookup; 500–1200ms end-to-end when calling external embedding APIs. Personal educational build with no public SLA.',
            flow: ['Natural Language Query', 'Cosine / KNN Ranking', 'Grounded Passage JSON'],
            bottleneck: 'Literal SQL WHERE substring queries miss paraphrased questions; direct embedding vectors match conceptual context without heavy agent frameworks.',
            architecture: [
                'Lean FastAPI retrieval endpoints computing Cosine Similarity & K-Nearest Neighbors across pre-embedded text.',
                'Containerized via Docker and validated with recursive AST Pytest syntax checks prior to boot.',
                'Designed to swap upstream embedding API calls cleanly for local models (e.g., MiniLM) when sub-300ms total latency is required.'
            ],
            stack: ['Python 3.11', 'FastAPI', 'Cosine / KNN', 'Docker', 'Pytest'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            relatedService: {
                label: 'Core 01: Semantic Search & RAG APIs',
                href: 'services.html#svc-rag-microservices'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Gita AI Semantic RAG API'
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
            tagline: 'Prior logistics analytics engagement modeling 50,000+ historical shipment records with Statsmodels ARIMA and SQL route CTEs (+25% allocation accuracy; -15% projected fuel model).',
            metrics: [
                '50,000+ Rows Modeled (Aug 2025)',
                '+25% Fleet Allocation Accuracy',
                '-15% Fuel (Projected Model)'
            ],
            baselineNote: 'Completed during Jun–Aug 2025 analytics engagement at Vinayak Logistics. Fuel saving (-15%) is an analytical model projection vs. historical baseline, not metered pump telemetry; internal datasets/workbooks are proprietary.',
            flow: ['50K+ Dispatch Records', 'ARIMA + SQL Route CTEs', 'Power BI / Tableau KPI'],
            bottleneck: 'Manual spreadsheet averages masked seasonal hub surges, increasing vehicle idle time across regional corridors.',
            architecture: [
                'Constructed Python Pandas & PostgreSQL CTE pipelines over 50,000+ shipment records using chronological train/test splits.',
                'Modeled corridor dispatch volumes with Statsmodels ARIMA/SARIMA and geospatial route distance matrices.',
                'Built interactive Power BI DAX and Tableau LOD operational views for dispatch oversight.'
            ],
            stack: ['Prior Engagement', 'Python', 'Statsmodels ARIMA', 'PostgreSQL CTEs', 'Power BI DAX'],
            extraLink: {
                label: 'Studio Provenance →',
                href: 'https://anurag.openfrontierlabs.tech/#experience'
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
            tagline: 'Local offline macOS & Windows 3D GPU PDF viewer rendering spring-damped 60fps page-curl physics, dynamic fold shadows, and pre-rendered spread caching.',
            metrics: [
                '60fps Spring Page-Curl',
                'Offline macOS + Windows Source',
                'Sliding Spread Cache'
            ],
            baselineNote: 'Open-source dual-repo desktop build (`flipbook-reader` for macOS and `flipbook-reader-windows` for Windows); runs locally offline without cloud PDF uploads.',
            flow: ['Local PDF Stream', 'Spring Mesh & Shadow Pass', 'Cached Spread Viewer'],
            bottleneck: 'Browser PDF viewers lacked physical spatial continuity and stalled on dense reference books.',
            architecture: [
                'Built spring-damped mesh deformation and dynamic fold-shadow rendering curves for realistic page flips.',
                'Cached adjacent page textures asynchronously so spread navigation feels immediate during keyboard/mouse scrolling.',
                'Published separate native macOS and Windows desktop source repositories.'
            ],
            stack: ['JavaScript', 'WebGL / GPU Shaders', 'macOS', 'Windows', 'Offline PDF'],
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
            code: 'CASE 06 · PERSONAL TOOL · MACOS ENDPOINT UTILITY',
            kindLabel: 'Personal Build',
            badge: 'sys-mac-soc',
            title: 'Mac-SOC · Endpoint Telemetry Utility',
            tagline: 'macOS security workstation desktop utility built in Electron, Node.js, C/EndpointSecurity helpers, and pf packet filtering for LaunchAgent & TCC inspection.',
            metrics: [
                'Electron + Node.js + C Helper',
                'TCC & LaunchAgent Audit',
                'pf Packet Filter Controls'
            ],
            baselineNote: 'Tech stack corrected from Python to Electron + Node.js + Express/WebSockets + C helper to match actual GitHub source; production Apple EndpointSecurity daemon requires paid Apple developer entitlements.',
            flow: ['macOS TCC & Plists', 'Node.js / WebSocket Feed', 'pf Firewall Controls'],
            bottleneck: 'Heavy commercial SIEM agents burden developer machines while quick manual Terminal inspection overlooks LaunchAgents and TCC databases.',
            architecture: [
                'Electron desktop glass UI backed by Node.js (Express & WebSockets) streaming live system process and plist state.',
                'Reads key macOS forensic artifacts: TCC permission DB, Gatekeeper Quarantine Events, and KnowledgeC entries.',
                'Exposes operator toggles for pf stealth filtering, Delayed ACK tweaks, and mDNS resets.'
            ],
            stack: ['Electron', 'JavaScript', 'Node.js', 'C / EndpointSec', 'pf Firewall'],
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
            code: 'CASE 07 · PERSONAL BUILD · UN-ARCHIVED ASYNC BOT',
            kindLabel: 'Personal Build',
            badge: 'sys-telegram-bot',
            title: 'Telegram AI Bot · Async Agentic Assistant',
            tagline: 'Asynchronous Python Telegram bot powered by aiogram 2.x, Google Gemini API, persistent SQLite3 conversation history (`db_init.py`), and Pytest handler mocks.',
            metrics: [
                'aiogram 2.x + AsyncIO',
                'SQLite3 History Store',
                'Pytest Handler Suite'
            ],
            baselineNote: 'Un-archived on GitHub; built natively with Python 3.11 + aiogram 2.25.1 long-polling, Gemini API, and SQLite3 (repo metadata aligned cleanly with README).',
            flow: ['Telegram Client', 'aiogram 2.x Router', 'SQLite3 + Gemini API'],
            bottleneck: 'Basic single-file bots block concurrent chat turns and lose conversational history across restarts.',
            architecture: [
                'Decoupled command and chat routers (`app/handlers/start.py`, `app/handlers/ai_chat.py`) inside Python AsyncIO.',
                'Persists multi-turn user message state cleanly inside SQLite3 (`db_init.py`, `view_logs.py`).',
                'Includes unit test mocks (`unittest.mock` / `pytest`) verifying command handler formatting.'
            ],
            stack: ['Python 3.11', 'aiogram 2.x', 'Gemini API', 'SQLite3', 'Pytest'],
            repo: 'https://github.com/anuragpareek016/telegram-ai-bot',
            relatedService: {
                label: 'Async Telegram & WhatsApp Workers',
                href: 'services.html#svc-async-channel-bots'
            },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Similar to Async Telegram AI Bot'
        }
    ];

    const BENCHMARK_LEDGER = [
        {
            system: 'Fintura PDF Parser (Studio Product)',
            metric: '400x Parse Speedup · ~45ms API (Jun 2026)',
            method: 'Baseline: vectorized Pandas X/Y table extraction vs. row-by-row .iterrows() across multi-page statement PDFs',
            invariant: 'Double-entry balance check (Debits == Credits) + PostgreSQL RLS policies'
        },
        {
            system: 'Gita AI API (Personal Build)',
            metric: '<30ms Local KNN · ~500–1200ms E2E (2026)',
            method: 'Baseline: in-memory normalized Cosine/KNN matrix lookup; E2E bound by upstream external embedding API HTTP call (no live uptime SLA claimed)',
            invariant: 'Recursive AST Pytest check prior to Docker container boot'
        },
        {
            system: 'Vinayak Analytics (Prior Engagement · 2025)',
            metric: '+25% Fleet Accuracy · -15% Fuel Projected (Aug 2025)',
            method: 'Baseline: Statsmodels ARIMA/SARIMA + PostgreSQL route CTEs across 50,000+ historical shipment rows vs. static average allocation (fuel figure is a model projection)',
            invariant: 'Chronological train/validation cutoff (zero future data leakage)'
        },
        {
            system: 'Logistics Vision AI / SmartLoad (R&D Prototype)',
            metric: '-40% Counting Variance in Lab Test Set (2026)',
            method: 'Baseline: quantized YOLOv8 ONNX at calibrated IoU 0.70 / conf 0.27 vs. uncalibrated threshold baseline on stacked carton test frames',
            invariant: '100% local on-device inference without cloud frame dependency'
        }
    ];

    window.OFLSystemsCatalog = {
        DOMAINS,
        SYSTEMS,
        BENCHMARK_LEDGER
    };
})();
