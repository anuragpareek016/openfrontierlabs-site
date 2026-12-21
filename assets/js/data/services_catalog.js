/* ==========================================================================
   OPENFRONTIER LABS · MODULAR SERVICES CATALOG (5 CORE + 7 ALSO AVAILABLE)
   Every capability leads with a clear, plain-English client outcome, honest
   benchmarks, and transparent Fit Call -> Sprint pricing.
   ========================================================================== */

(function () {
    const PRACTICES = [
        {
            id: 'ai-agents',
            code: '01 // RELIABLE AI & SMART SEARCH',
            title: 'AI Agents & <em>Semantic Search</em>',
            subtitle: 'AI where unstructured language judgment helps; reliable Python and fast vector search where accuracy and citations matter.',
            tone: 'cream'
        },
        {
            id: 'doc-fintech',
            code: '02 // DOCUMENT & LEDGER PIPELINES',
            title: 'Financial PDF & <em>Extraction Engines</em>',
            subtitle: 'High-speed layout parsers turning multi-page bank statements and invoices into balance-checked QuickBooks, CSV, and JSON records.',
            tone: 'ink'
        },
        {
            id: 'backends-rescue',
            code: '03 // DATABASE SECURITY & AI RESCUE',
            title: 'Customer Isolation & <em>AI Rescue</em>',
            subtitle: 'Database-level PostgreSQL security plus speed and cost refactors for slow, expensive, or hallucinating AI apps.',
            tone: 'cream'
        },
        {
            id: 'data-bi',
            code: '04 // FORECASTING, SQL & DASHBOARDS',
            title: 'Forecasting & <em>Executive Dashboards</em>',
            subtitle: 'Leak-free demand forecasting, optimized SQL queries, and automated Power BI and Tableau executive dashboards.',
            tone: 'sand'
        },
        {
            id: 'vision-native',
            code: '05 // OFFLINE VISION AI',
            title: 'Offline Mobile Vision <em>Prototypes</em>',
            subtitle: 'On-device mobile vision tools built to count and inspect items on warehouse floors without relying on cloud Wi-Fi.',
            tone: 'cream'
        }
    ];

    const SCENARIOS = [
        {
            id: 'manual-pdfs',
            label: 'Manual PDFs & Ledger Reconciliation',
            practice: 'doc-fintech',
            note: 'Core 02: High-Speed Bank Statement Engine (400x faster PDF parsing)'
        },
        {
            id: 'brittle-ai',
            label: 'Slow / Expensive / Hallucinating AI MVP',
            practice: 'backends-rescue',
            note: 'Core 03: Database Security & AI App Rescue Sprint (3–7 Days)'
        },
        {
            id: 'rag-agents',
            label: 'Unsearchable Docs & Private AI Search',
            practice: 'ai-agents',
            note: 'Core 01: Semantic Search & Cited AI API'
        },
        {
            id: 'sql-bi',
            label: 'Slow Reporting & Spreadsheet Merges',
            practice: 'data-bi',
            note: 'Core 04: SQL Speed Optimization + Executive Power BI Suite'
        },
        {
            id: 'vision-apps',
            label: 'Offline Warehouse Vision / Custom Edge',
            practice: 'vision-native',
            note: 'Core 05: Offline Mobile Vision AI Build (1–2 Weeks)'
        }
    ];

    const SERVICES = [
        // ────────────────────── 5 CORE FLAGSHIP SERVICES ──────────────────────
        {
            id: 'rag-microservices',
            tier: 'core',
            enabled: true,
            practice: 'ai-agents',
            code: 'CORE 01 · MOST REQUESTED',
            badge: 'svc-rag-search',
            title: 'Semantic Search & Cited AI APIs',
            outcome: 'Your team gets cited answers from manuals, specs, and catalogs on the first query instead of digging through folders or chasing AI hallucinations.',
            tagline: 'Fast, lean FastAPI search with verified source citations and automated accuracy tests — built without heavy framework bloat.',
            sla: 'Cited Answers · No Bloat',
            timeline: '5–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Basic keyword search misses paraphrased questions, while complex AI agent chains add 2–4 seconds of delay and ungrounded answers.',
            architecture: 'Clean FastAPI service pairing direct vector search with strict source-citation rules (benchmark note: <30ms local search math; ~500–1200ms end-to-end when calling external AI APIs).',
            flow: ['Indexed Documents', 'Fast Vector Search', 'Cited JSON Answer'],
            deliverables: [
                'Containerized FastAPI service + API docs',
                'Document chunking & indexing pipeline',
                'Automated search accuracy test suite',
                'Clickable source citations on every answer'
            ],
            antiPatterns: [
                'AI never invents citations not present in source documents',
                'No multi-step wrapper bloat where a single fast lookup works'
            ],
            stack: ['Python', 'FastAPI', 'Vector Search', 'Docker', 'Automated Tests'],
            proof: { name: 'Gita AI API Repo', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 01: Semantic Search & Cited AI API'
        },
        {
            id: 'financial-pdf-engines',
            tier: 'core',
            enabled: true,
            practice: 'doc-fintech',
            code: 'CORE 02 · FLAGSHIP TRACK',
            badge: 'svc-pdf-ledger',
            title: 'High-Speed Bank Statement & Invoice Engines',
            outcome: 'Your finance team stops fixing broken CSV exports and negative-sign typos by hand — statements parse cleanly into balance-checked accounting rows.',
            tagline: 'Bulk page-layout PDF extraction with smart OCR fallback for scans, exporting directly into QuickBooks (QBO), CSV, and JSON.',
            sla: '400x Faster PDF Parsing',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Fragile scripts break when bank layouts shift, while sending 50-page digital PDFs to vision AI adds steep delays and silent debit/credit errors.',
            architecture: 'Two-stage extractor tested on Fintura benchmarks (Jun 2026): bulk layout parsing runs 400x faster than standard row-by-row processing, with automatic OCR fallback for scans and Debits = Credits balance checks.',
            flow: ['Multi-Bank Statements', 'Layout Parser + OCR', 'Balanced QBO / JSON'],
            deliverables: [
                'High-speed PDF table extraction service',
                'Double-entry accounting check (Debits = Credits)',
                'QuickBooks (QBO), CSV & clean JSON exports',
                'Per-company PostgreSQL database isolation'
            ],
            antiPatterns: [
                'No sending confidential digital tables to raw vision AI prompts',
                'Zero silent currency rounding or debit/credit sign flips'
            ],
            stack: ['Python', 'Pandas', 'FastAPI', 'PostgreSQL Security', 'PDF Extraction', 'Docker'],
            proof: { name: 'Fintura Repo & Architecture', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 02: High-Speed Financial PDF Engine'
        },
        {
            id: 'postgres-rls-rescue',
            tier: 'core',
            enabled: true,
            practice: 'backends-rescue',
            code: 'CORE 03 · SECURITY & RESCUE',
            badge: 'svc-rls-vault',
            title: 'PostgreSQL Multi-Tenant Security & AI Rescue',
            outcome: 'Eliminate cross-customer data leak risks inside the database itself and strip out slow, expensive AI chains hurting your SaaS margins.',
            tagline: 'Database-level PostgreSQL customer isolation paired with SQL speed optimization and clean Python refactoring.',
            sla: 'DB Isolation + Cost Cut',
            timeline: '3–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Early MVPs rely on manual app-layer filters (where one missed query exposes another client’s data) and burn AI tokens on simple formatting or routing.',
            architecture: 'Enforce per-company access rules directly inside PostgreSQL for every user session, backed by automated cross-customer leak tests and replacing unnecessary AI loops with fast Python/SQL.',
            flow: ['Auth Session / Slow AI', 'DB Lock + Speed Profiling', 'Tested Fast Backend'],
            deliverables: [
                'PostgreSQL security policies & migrations',
                'Automated cross-customer leak tests',
                'AI cost & speed refactoring in Python',
                'Before/after SQL query speed report'
            ],
            antiPatterns: [
                'Never rely only on app-layer filters for multi-tenant security',
                'Never pay AI token costs for math or formatting code handles faster'
            ],
            stack: ['FastAPI', 'PostgreSQL Security', 'SQLAlchemy', 'Query Tuning', 'Automated Tests'],
            proof: { name: 'Fintura Security Policy', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 03: Database Security & AI Rescue'
        },
        {
            id: 'powerbi-forecasting-suite',
            tier: 'core',
            enabled: true,
            practice: 'data-bi',
            code: 'CORE 04 · ANALYTICS & BI',
            badge: 'svc-powerbi-dax',
            title: 'SQL Optimization, Forecasting & Executive BI',
            outcome: 'Your weekly operations dashboards refresh automatically from clean SQL models in seconds instead of waiting all day for manual spreadsheet merges.',
            tagline: 'Indexed PostgreSQL reporting views, leak-free demand forecasting, and automated Power BI & Tableau executive dashboards.',
            sla: '50K+ Rows Benchmarked',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Spreadsheets break past tens of thousands of rows, static averages miss seasonal demand, and unindexed SQL views stall Power BI refreshes.',
            architecture: 'Clean indexed PostgreSQL reporting tables with strict chronological backtesting (no future data leakage) feeding live Power BI or Tableau dashboards — proved on 50,000+ logistics records (+25% allocation accuracy).',
            flow: ['Operational DB / CSVs', 'Fast SQL + Forecasting', 'Live Power BI / Tableau'],
            deliverables: [
                'Clean, indexed PostgreSQL reporting views',
                'Power BI or Tableau executive workbook',
                'Leak-free forecast accuracy backtest report',
                'Scheduled refresh setup & KPI guide'
            ],
            antiPatterns: [
                'Never mix future dates into historical forecast tests',
                'Never run slow dashboard formulas over unindexed tables'
            ],
            stack: ['PostgreSQL', 'Power BI', 'Tableau', 'Time-Series Forecasting', 'Pandas'],
            proof: { name: 'Vinayak Analytics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 04: SQL Optimization & Executive BI'
        },
        {
            id: 'edge-computer-vision',
            tier: 'core',
            enabled: true,
            practice: 'vision-native',
            code: 'CORE 05 · SPECIALIST BUILD',
            badge: 'svc-yolo-edge',
            title: 'Offline Mobile Vision AI (On-Device)',
            outcome: 'Warehouse operators scan pallets directly on their phone without waiting for weak dock Wi-Fi or paying per-frame cloud vision bills.',
            tagline: 'On-device YOLOv8 vision AI inside an offline-first Flutter mobile app. Scoped at 1–2 weeks to allow proper model tuning and lighting calibration.',
            sla: '-40% Errors (Lab Test)',
            timeline: '1–2 Weeks Scoped',
            entryTier: '$2,500–$6,000 Milestone',
            bottleneck: 'Spotty warehouse Wi-Fi drops cloud vision calls, while default detector settings double-count densely stacked cartons.',
            architecture: 'Compressed on-device YOLOv8 model tuned to cut stacked-box counting errors by 40% in lab benchmarks, paired with an offline-first Flutter app that syncs automatically when back online.',
            flow: ['Phone Camera Feed', 'On-Device Vision AI', 'Offline Sync Queue'],
            deliverables: [
                'Tuned on-device vision model + accuracy log',
                'Offline-first Flutter inspection mobile app',
                'Background sync API for central reporting',
                'Operator lighting & camera calibration guide'
            ],
            antiPatterns: [
                'No fragile live camera uploads over weak warehouse Wi-Fi',
                'Clear separation between lab test metrics and live rollout'
            ],
            stack: ['YOLOv8', 'Offline AI', 'Flutter Mobile', 'FastAPI', 'OpenCV'],
            proof: { name: 'Logistics Vision Repo', url: 'https://github.com/anuragpareek016/Logistics-Vision-AI' },
            trackOption: 'Full Production Build',
            trackLabel: 'Core 05: Offline Mobile Vision AI'
        },

        // ────────────────────── 7 ALSO-AVAILABLE CAPABILITIES ──────────────────────
        {
            id: 'mcp-workflow-agents',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'ADDITIONAL · TOOL INTEGRATIONS',
            badge: 'svc-mcp-bridge',
            title: 'Safe AI Tool Connectors & Workflow Agents',
            outcome: 'Connect your internal databases and CRMs to Claude or Gemini with strict permission checks and human approval gates instead of risky raw database prompts.',
            tagline: 'Structured AI connectors enforcing input validation, audit logs, and human signoff before any database write.',
            sla: 'Approval-Gated Writes',
            timeline: '1–2 Weeks',
            entryTier: 'From $1,200 · Scoped',
            bottleneck: 'Unchecked AI agents can corrupt live database records when write actions lack validation or human approval steps.',
            architecture: 'AI decides which approved action to request; strict Python handlers verify permissions, validate inputs, and log every change.',
            flow: ['User Request', 'Validated AI Tool', 'Audited DB / CRM Write'],
            deliverables: ['Typed AI tool server', 'Human write-approval gate', 'Full audit logs', 'Automated tests'],
            antiPatterns: ['Never let raw AI prompts execute unchecked SQL writes'],
            stack: ['Python', 'MCP Tools', 'FastAPI', 'PostgreSQL', 'OAuth2'],
            proof: { name: 'Studio GitHub', url: 'https://github.com/anuragpareek016' },
            trackOption: 'Full Production Build',
            trackLabel: 'Safe AI Tool Connector Integration'
        },
        {
            id: 'async-channel-bots',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'ADDITIONAL · MESSAGING OPS',
            badge: 'svc-async-bot',
            title: 'Automated Telegram & WhatsApp Support Bots',
            outcome: 'Customer status checks and triage replies go out 24/7 with spam protection instead of piling up overnight in manual inboxes.',
            tagline: 'High-concurrency Telegram and WhatsApp workers with saved chat history and smooth handoff to human staff.',
            sla: '24/7 · Rate-Limited',
            timeline: '3–6 Day Sprint',
            entryTier: '$750–$1,500 · Sprint',
            bottleneck: 'Basic bot scripts freeze under traffic spikes and lose conversation context whenever servers restart.',
            architecture: 'Non-blocking Python workers with per-user rate limits, persistent SQL chat history, and structured escalation to your team.',
            flow: ['Telegram / WhatsApp', 'Fast Router + Memory', 'Human Handoff'],
            deliverables: ['High-concurrency bot worker', 'Spam & rate limiting', 'Saved chat history DB', 'Automated tests'],
            antiPatterns: ['No blocking scripts that freeze during busy hours'],
            stack: ['Python', 'Telegram / WhatsApp', 'Gemini API', 'SQLite / Postgres', 'Automated Tests'],
            proof: { name: 'Telegram Bot Repo', url: 'https://github.com/anuragpareek016/telegram-ai-bot' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Automated Telegram / WhatsApp Bot'
        },
        {
            id: 'ai-app-rescue',
            tier: 'secondary',
            enabled: true,
            practice: 'backends-rescue',
            code: 'ADDITIONAL · SPEED & COST AUDIT',
            badge: 'svc-wrapper-rescue',
            title: 'AI Cost Reduction & Speed Refactor',
            outcome: 'Lower runaway AI API bills and stabilize flaky prompt flows by moving math, formatting, and sorting into fast Python.',
            tagline: 'Focused cost and latency teardown turning slow multi-call AI chains into clean, testable services.',
            sla: 'Before/After Delta Logged',
            timeline: '3–5 Day Sprint',
            entryTier: '$750–$1,400 · Sprint',
            bottleneck: 'Prototype AI apps fire multiple redundant API calls per request for simple formatting and validation tasks.',
            architecture: 'Replaces predictable steps with fast Python validation, smart caching, and routed models backed by regression tests.',
            flow: ['Cost & Speed Audit', 'Clean Python Refactor', 'Verified Savings'],
            deliverables: ['Token & speed bottleneck report', 'Lean FastAPI refactor', 'Caching layer', 'Automated regression tests'],
            antiPatterns: ['Never pay premium AI pricing for simple sorting or formatting'],
            stack: ['Python', 'FastAPI', 'Redis Cache', 'Validation', 'Automated Tests'],
            proof: { name: 'Anti-Wrapper Note', url: 'research.html#dispatch-wrapper-rescue' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'AI Cost & Speed Rescue Sprint'
        },
        {
            id: 'contract-kyc-parsing',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'ADDITIONAL · COMPLIANCE EXTRACTION',
            badge: 'svc-contract-kyc',
            title: 'Contract, KYC & Document Clause Parsing',
            outcome: 'Procurement and ops teams extract vendor renewal dates, entity IDs, and key clauses with exact page numbers for quick human verification.',
            tagline: 'Structured document extraction with clickable page anchors and automatic flagging when a field needs human review.',
            sla: 'Exact Page Citations',
            timeline: '4–7 Day Sprint',
            entryTier: '$900–$1,800 · Sprint',
            bottleneck: 'Staff waste hours skimming multi-page onboarding PDFs and vendor contracts to copy dates into ERP fields.',
            architecture: 'Layout-based extraction with strict field validation that returns exact page numbers and flags uncertain items for quick review.',
            flow: ['PDF / Scan Input', 'Anchored Extractor', 'Reviewed ERP Data'],
            deliverables: ['Document extraction API', 'Exact page citations', 'Low-confidence review queue', 'CRM / DB push'],
            antiPatterns: ['Never auto-approve uncertain compliance fields without review'],
            stack: ['Python', 'FastAPI', 'PDF Parsing', 'PostgreSQL', 'Automated Tests'],
            proof: { name: 'PDF Parsing Note', url: 'research.html#dispatch-fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Contract / KYC Document Extractor'
        },
        {
            id: 'tally-gst-erp',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'ADDITIONAL · ACCOUNTING TOOLING',
            badge: 'svc-tally-erp',
            title: 'Tally / ERP & GST Variance Workbooks',
            outcome: 'Accountants spot supplier bill mismatches in minutes using balanced voucher dry-runs and clean Excel exception sheets.',
            tagline: 'Automated Python accounting reconciliation scripts outputting formatted Excel variance sheets and ready-to-import ERP XML.',
            sla: 'Debits = Credits Verified',
            timeline: '1–2 Weeks',
            entryTier: 'From $900 · Scoped',
            bottleneck: 'Reconciling supplier purchase registers and GST sheets manually across Excel files causes slow closes and filing errors.',
            architecture: 'Double-entry voucher validator enforcing Total Debits = Total Credits with dry-run preview logs before writing ERP vouchers.',
            flow: ['Purchase CSV / Bills', 'Balance Rule Engine', 'Excel Variance + XML'],
            deliverables: ['Voucher dry-run validator', 'Mismatch Excel workbook', 'XML / CSV export scripts', 'Operator guide'],
            antiPatterns: ['Never post unbalanced entries or modify closed fiscal periods'],
            stack: ['Python', 'Pandas', 'Excel Automation', 'Accounting QA', 'XML'],
            proof: { name: 'Fintura Repo', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Accounting / ERP Reconciliation Tooling'
        },
        {
            id: 'forecasting-optimization',
            tier: 'secondary',
            enabled: true,
            practice: 'data-bi',
            code: 'ADDITIONAL · PREDICTIVE MODELING',
            badge: 'svc-arima-forecast',
            title: 'Demand Forecasting & SQL Route Modeling',
            outcome: 'Dispatch planners replace rough guesswork with chronologically tested route and shipment volume forecasts.',
            tagline: 'Time-series demand forecasting pipelines with clean backtests built without future data leakage.',
            sla: 'Leak-Free Backtests',
            timeline: '1–2 Weeks',
            entryTier: 'From $1,200 · Scoped',
            bottleneck: 'Simple spreadsheet averages miss regional demand swings and leave fleet capacity in the wrong hubs.',
            architecture: 'Strict chronological split validation paired with automated PostgreSQL prediction tables.',
            flow: ['Historical CSV / SQL', 'Leak-Free Backtest', 'Forecast Feed'],
            deliverables: ['Automated data pipeline', 'Backtested forecast model & API', 'Scenario comparison table', 'Documentation'],
            antiPatterns: ['Never mix future validation dates into historical training data'],
            stack: ['Python', 'Time-Series ML', 'PostgreSQL', 'Pandas', 'Dashboards'],
            proof: { name: 'Vinayak Analytics', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: 'Full Production Build',
            trackLabel: 'Demand Forecasting & Route Pipeline'
        },
        {
            id: 'native-apps-tooling',
            tier: 'secondary',
            enabled: true,
            practice: 'vision-native',
            code: 'ADDITIONAL · DESKTOP & MOBILE APPS',
            badge: 'svc-native-desktop',
            title: 'React Portals, Flutter Apps & Desktop Tools',
            outcome: 'Clean operator portals, offline-capable mobile apps, and local desktop utilities wired directly to tested backends.',
            tagline: 'Focused web, mobile, and desktop apps (React, Flutter, Android, or macOS/Windows) built when off-the-shelf templates fall short.',
            sla: 'Clean UI + Tested APIs',
            timeline: '2–4 Weeks',
            entryTier: '$2,500–$6,000 Milestone',
            bottleneck: 'Generic no-code tools break when field teams need offline queues, fast PDF rendering, or custom permissions.',
            architecture: 'Clean frontend interfaces backed by tested APIs, offline local sync, and automated smoke tests.',
            flow: ['User / Field Action', 'Clean App State', 'Synced Backend'],
            deliverables: ['Web, mobile, or desktop build', 'Backend API integration', 'Automated smoke tests', 'Release packaging'],
            antiPatterns: ['No fragile business logic buried inside UI click handlers'],
            stack: ['React Web', 'Flutter Mobile', 'macOS / Windows', 'FastAPI'],
            proof: { name: 'FlipBook & Mac-SOC', url: 'systems.html#case-flipbook-reader' },
            trackOption: 'Full Production Build',
            trackLabel: 'Custom Client / Portal / Desktop Build'
        }
    ];

    const FIT_MATRIX = [
        {
            tier: '01 · 20-Min Technical Fit Call',
            bestFor: 'Reviewing manual PDFs, slow SQL reports, or unreliable AI workflows',
            timeline: '20 Min Live',
            entry: 'Free · No Obligation',
            artifacts: 'Direct feasibility review, honest build vs. simplify advice & fixed sprint quote within 48 hours'
        },
        {
            tier: '02 · 3–7 Day Focused Sprint',
            bestFor: 'Shipping one Core service (AI search, PDF engine, DB security + rescue, or BI suite)',
            timeline: '3–7 Days',
            entry: '$750–$1,800 (50% / 50%)',
            artifacts: 'Production code in your Git repo, Docker setup, automated tests, measured speedup & Loom walkthrough'
        },
        {
            tier: '03 · 2–4 Week Production Build',
            bestFor: 'Full multi-tenant SaaS backends, offline vision apps, or custom web/mobile portals',
            timeline: '2–4 Weeks',
            entry: '$2,500–$6,000 Milestone',
            artifacts: 'Database-level security, backend + client app, automated CI tests & 4+ hrs daily US Eastern / UK / EU overlap'
        }
    ];

    window.OFLServicesCatalog = {
        PRACTICES,
        SCENARIOS,
        SERVICES,
        FIT_MATRIX
    };
})();
