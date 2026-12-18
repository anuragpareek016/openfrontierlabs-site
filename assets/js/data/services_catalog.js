/* ==========================================================================
   OPENFRONTIER LABS — MODULAR SERVICES CATALOG (5 CORE + 7 ALSO AVAILABLE)
   Zero internal strategy labels; every capability leads with a plain-English
   client outcome sentence, honest baselines, and unified "Fit Call -> Sprint" pricing.
   ========================================================================== */

(function () {
    const PRACTICES = [
        {
            id: 'ai-agents',
            code: '01 // DETERMINISTIC AI & RETRIEVAL',
            title: 'AI Agents & <em>Semantic Search</em>',
            subtitle: 'Agents where unstructured judgment is needed; deterministic Python, strict Pydantic schemas, and vector search where correctness matters.',
            tone: 'cream'
        },
        {
            id: 'doc-fintech',
            code: '02 // DOCUMENT & LEDGER PIPELINES',
            title: 'Financial PDF & <em>Extraction Engines</em>',
            subtitle: 'Vectorized coordinate parsers transforming multi-page bank statements and invoices into double-entry checked QBO, CSV, and JSON records.',
            tone: 'ink'
        },
        {
            id: 'backends-rescue',
            code: '03 // POSTGRES RLS & AI APP RESCUE',
            title: 'Tenant Isolation & <em>Wrapper Rescue</em>',
            subtitle: 'Database-engine PostgreSQL Row-Level Security plus latency and token refactors for slow or hallucinating LLM MVPs.',
            tone: 'cream'
        },
        {
            id: 'data-bi',
            code: '04 // FORECASTING, SQL & BI SCORECARDS',
            title: 'Time-Series & <em>Executive Dashboards</em>',
            subtitle: 'Chronological forecasting (ARIMA/SARIMA), indexed SQL CTEs, and automated Power BI DAX / Tableau LOD executive scorecards.',
            tone: 'sand'
        },
        {
            id: 'vision-native',
            code: '05 // EDGE COMPUTER VISION',
            title: 'Offline Edge YOLO <em>Prototypes</em>',
            subtitle: 'Quantized ONNX inference inside local-first mobile clients built to operate on warehouse floors without continuous cloud Wi-Fi.',
            tone: 'cream'
        }
    ];

    const SCENARIOS = [
        {
            id: 'manual-pdfs',
            label: 'Manual PDFs & Ledger Reconciliation',
            practice: 'doc-fintech',
            note: 'Core 02: Vectorized Bank Statement Engine (400x faster parse vs. .iterrows)'
        },
        {
            id: 'brittle-ai',
            label: 'Slow / Expensive / Hallucinating AI MVP',
            practice: 'backends-rescue',
            note: 'Core 03: PostgreSQL RLS & AI App Rescue Sprint (3–7 Days)'
        },
        {
            id: 'rag-agents',
            label: 'Unsearchable Docs & Private RAG API',
            practice: 'ai-agents',
            note: 'Core 01: Semantic Search & Grounded RAG FastAPI Service'
        },
        {
            id: 'sql-bi',
            label: 'Slow Reporting & Spreadsheet Merges',
            practice: 'data-bi',
            note: 'Core 04: SQL CTE Optimization + Executive Power BI DAX Suite'
        },
        {
            id: 'vision-apps',
            label: 'Offline Warehouse Vision / Custom Edge',
            practice: 'vision-native',
            note: 'Core 05: Offline YOLOv8/ONNX Edge Build (1–2 Weeks)'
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
            title: 'Semantic Search & Grounded RAG APIs',
            outcome: 'Your team gets cited answers from manuals, specs, and catalogs on the first query instead of digging through folders or chasing AI hallucinations.',
            tagline: 'Lean FastAPI vector retrieval with Pydantic source citations and automated Pytest recall checks — built without heavy framework bloat.',
            sla: 'Cited JSON · No Wrapper Bloat',
            timeline: '5–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Exact keyword filters miss paraphrased questions, while multi-hop agent chains add 2–4 seconds of latency and ungrounded outputs.',
            architecture: 'Stateless FastAPI service pairing normalized Cosine/KNN vector lookup with strict Pydantic citation contracts (benchmark note: Gita AI local vector math <30ms; ~500–1200ms e2e when calling external embed APIs).',
            flow: ['Indexed Corpus Chunks', 'Cosine / KNN Lookup', 'Cited Pydantic Output'],
            deliverables: [
                'Containerized FastAPI + OpenAPI spec',
                'Document chunking & embedding pipeline',
                'Automated Pytest top-k retrieval eval fixtures',
                'Grounded source IDs on every answer'
            ],
            antiPatterns: [
                'LLMs never invent citations not present in retrieved chunks',
                'No multi-step wrapper abstractions where single lookup suffices'
            ],
            stack: ['Python', 'FastAPI', 'pgvector / KNN', 'Docker', 'Pytest'],
            proof: { name: 'Gita AI API Repo', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 01: Semantic Search & RAG API'
        },
        {
            id: 'financial-pdf-engines',
            tier: 'core',
            enabled: true,
            practice: 'doc-fintech',
            code: 'CORE 02 · FLAGSHIP TRACK',
            badge: 'svc-pdf-ledger',
            title: 'Vectorized Bank Statement & Invoice Engines',
            outcome: 'Your finance team stops fixing broken CSV exports and negative-sign typos by hand — statements parse cleanly into balance-checked accounting rows.',
            tagline: 'Deterministic X/Y coordinate parsing with Pandas vectorization and selective OCR fallback into QBO, CSV, and JSON.',
            sla: '400x Parse Speedup (vs .iterrows)',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Fragile regex scripts break when bank layouts shift, while sending 50-page digital PDFs to vision LLMs adds steep latency and silent debit/credit errors.',
            architecture: 'Two-stage extractor tested on Fintura fixtures (Jun 2026): vectorized Pandas coordinate slicing achieves 400x throughput over row-by-row .iterrows(), plus selective OCR fallback on scans and Debits == Credits balance assertions.',
            flow: ['Multi-Bank Statements', 'Pandas Coords + OCR', 'Balance-Checked QBO/JSON'],
            deliverables: [
                'Deterministic PDF table parser microservice',
                'Double-entry math validator (Debits == Credits)',
                'QBO, CSV & strict Pydantic JSON exports',
                'Multi-tenant PostgreSQL RLS table isolation'
            ],
            antiPatterns: [
                'No sending confidential digital tables to raw vision prompts',
                'Zero silent currency rounding or sign inversion'
            ],
            stack: ['Python', 'Pandas', 'FastAPI', 'PostgreSQL RLS', 'pdfplumber', 'Docker'],
            proof: { name: 'Fintura Repo & Architecture', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 02: Vectorized Financial PDF Engine'
        },
        {
            id: 'postgres-rls-rescue',
            tier: 'core',
            enabled: true,
            practice: 'backends-rescue',
            code: 'CORE 03 · SECURITY & RESCUE',
            badge: 'svc-rls-vault',
            title: 'PostgreSQL RLS Backends & AI App Rescue',
            outcome: 'Eliminate cross-tenant data leak exposure inside the database itself and strip out slow, expensive prompt chains hurting your SaaS margins.',
            tagline: 'Engine-enforced PostgreSQL Row-Level Security paired with SQL EXPLAIN ANALYZE indexing and deterministic Python refactoring.',
            sla: 'Engine RLS + Cost Refactor',
            timeline: '3–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'MVPs rush out with app-layer WHERE org_id filters (one missed query exposes client data) and bloated LLM calls doing simple parsing/routing work.',
            architecture: 'Bind verified JWT tenant IDs via transaction-scoped PostgreSQL policies (CREATE POLICY + FORCE ROW LEVEL SECURITY), backed by cross-tenant Pytest intrusion fixtures and replacing deterministic tasks in LLM loops with pure Python/SQL.',
            flow: ['Auth Claim / Slow Chain', 'Engine RLS + Profiling', 'Tested Fast Backend'],
            deliverables: [
                'PostgreSQL RLS migrations & Alembic scripts',
                'Cross-tenant Pytest intrusion regression tests',
                'Prompt routing & deterministic Python refactor',
                'SQL EXPLAIN ANALYZE before/after timing log'
            ],
            antiPatterns: [
                'Never rely solely on ORM filter predicates for multi-tenancy',
                'Never burn LLM tokens on tasks deterministic code handles faster'
            ],
            stack: ['FastAPI', 'PostgreSQL RLS', 'SQLAlchemy', 'EXPLAIN ANALYZE', 'Pytest'],
            proof: { name: 'Fintura RLS Policy', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 03: Postgres RLS & AI App Rescue'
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
            tagline: 'Indexed PostgreSQL CTE star schemas, chronological ARIMA/SARIMA demand models, and automated Power BI DAX / Tableau LOD workbooks.',
            sla: '50K+ Rows Benchmarked',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Spreadsheets break past tens of thousands of rows, static averages miss seasonality, and unindexed analytical views stall Power BI refreshes.',
            architecture: 'Materialized PostgreSQL CTE views with strict chronological train/test splits (zero look-ahead leakage) feeding live DAX measures or Tableau LOD scorecards — pattern proved on 50,000+ logistics records (+25% allocation accuracy; Aug 2025 internship).',
            flow: ['Operational DB / CSVs', 'Indexed SQL CTE + ARIMA', 'Automated Power BI / Tableau'],
            deliverables: [
                'Clean PostgreSQL views / star schema SQL',
                'Power BI .pbix (DAX) or Tableau LOD workbook',
                'Chronological forecast backtest metrics (no leakage)',
                'Scheduled refresh setup & KPI definitions'
            ],
            antiPatterns: [
                'Never run random K-fold splits on time-series demand data',
                'Never calculate heavy row-by-row DAX over unindexed wide tables'
            ],
            stack: ['PostgreSQL CTEs', 'Power BI DAX', 'Tableau LOD', 'Statsmodels', 'Pandas'],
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
            title: 'Offline Edge Computer Vision (YOLOv8 / ONNX)',
            outcome: 'Warehouse operators scan pallets on-device without waiting for weak dock Wi-Fi or paying per-frame cloud vision bills.',
            tagline: 'Quantized YOLOv8/ONNX inference integrated into local-first Flutter DDD mobile tools. Requires 1–2 weeks for model calibration (longer than API sprints).',
            sla: '-40% Variance (Lab Bench)',
            timeline: '1–2 Weeks Scoped',
            entryTier: '$2,500–$6,000 Milestone',
            bottleneck: 'Spotty warehouse connectivity drops cloud vision calls while default detector thresholds double-count densely stacked cartons.',
            architecture: 'Custom-calibrated YOLOv8 ONNX weights (IoU 0.70 / conf 0.27 benchmarked -40% counting variance in lab datasets vs. uncalibrated baseline) paired with offline Flutter Riverpod persistence; scoped at 1–2 weeks due to dataset & lighting calibration.',
            flow: ['Device Camera Feed', 'On-Device YOLOv8 ONNX', 'Offline Sync Queue'],
            deliverables: [
                'Quantized ONNX/TFLite model + threshold sweep log',
                'Local-first Flutter inspection app client',
                'Offline queue & FastAPI reconciliation sync endpoint',
                'Operator lighting & calibration runbook'
            ],
            antiPatterns: [
                'No fragile live frame roundtrips over unreliable warehouse Wi-Fi',
                'Transparent separation between dataset lab metrics and production rollout'
            ],
            stack: ['YOLOv8', 'ONNX Runtime', 'Flutter DDD', 'FastAPI', 'OpenCV'],
            proof: { name: 'Logistics Vision Repo', url: 'https://github.com/anuragpareek016/Logistics-Vision-AI' },
            trackOption: 'Full Production Build',
            trackLabel: 'Core 05: Offline Edge Computer Vision'
        },

        // ────────────────────── 7 ALSO-AVAILABLE CAPABILITIES ──────────────────────
        {
            id: 'mcp-workflow-agents',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'ADDITIONAL · TOOL INTEGRATIONS',
            badge: 'svc-mcp-bridge',
            title: 'Typed MCP Tool Servers & Workflow Agents',
            outcome: 'Connect internal databases and CRMs to Claude or Gemini with idempotent write locks and human approval gates instead of risky raw SQL prompts.',
            tagline: 'Scoped Model Context Protocol connectors enforcing parameter validation, audit trails, and explicit approval before write actions.',
            sla: 'Approval-Gated Writes',
            timeline: '1–2 Weeks',
            entryTier: 'From $1,200 · Scoped',
            bottleneck: 'Unmanaged tool-calling agents risk corrupting production database state when write tools lack idempotency or schema checks.',
            architecture: 'Agents decide which typed MCP tool to invoke; deterministic Python handlers enforce OAuth scopes, read/write boundaries, and JSON execution telemetry.',
            flow: ['Natural Intent', 'Typed MCP Validation', 'Audited DB / CRM Write'],
            deliverables: ['Typed MCP server', 'Write-approval gate', 'Audit logs', 'Pytest fixtures'],
            antiPatterns: ['Never pass raw SQL strings from prompts into DB cursors'],
            stack: ['Python', 'MCP SDK', 'FastAPI', 'PostgreSQL', 'OAuth2'],
            proof: { name: 'Studio GitHub', url: 'https://github.com/anuragpareek016' },
            trackOption: 'Full Production Build',
            trackLabel: 'Typed MCP Tool Server Integration'
        },
        {
            id: 'async-channel-bots',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'ADDITIONAL · MESSAGING OPS',
            badge: 'svc-async-bot',
            title: 'Async Telegram & WhatsApp Support Workers',
            outcome: 'Customer status checks and triage replies go out 24/7 with rate limiting instead of piling up overnight in manual queues.',
            tagline: 'Non-blocking aiogram / webhook workers backed by SQLite/Postgres session persistence and clean human handoff.',
            sla: 'AsyncIO · Rate-Limited',
            timeline: '3–6 Day Sprint',
            entryTier: '$750–$1,500 · Sprint',
            bottleneck: 'Synchronous bot scripts block under burst concurrency and forget conversation history across restarts.',
            architecture: 'Async Python event loops with per-user rate throttling, SQLite/Postgres session storage, and structured escalation routes.',
            flow: ['Telegram / WhatsApp', 'Async Router + State', 'Logged Escalation'],
            deliverables: ['Async bot worker', 'Per-user throttling', 'SQL session store', 'Pytest handler mocks'],
            antiPatterns: ['No blocking network calls inside bot event loops'],
            stack: ['Python', 'aiogram', 'Gemini API', 'SQLite / Postgres', 'Pytest'],
            proof: { name: 'Telegram Bot Repo', url: 'https://github.com/anuragpareek016/telegram-ai-bot' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Async Telegram / WhatsApp Bot'
        },
        {
            id: 'ai-app-rescue',
            tier: 'secondary',
            enabled: true,
            practice: 'backends-rescue',
            code: 'ADDITIONAL · LATENCY & TOKEN AUDIT',
            badge: 'svc-wrapper-rescue',
            title: 'LLM Cost Reduction & Prompt Refactor',
            outcome: 'Lower runaway API token bills and stabilize broken prompt flows by moving math, formatting, and classification into deterministic Python.',
            tagline: 'Step-by-step latency and cost teardown turning multi-call LLM chains into testable microservices.',
            sla: 'Baseline Delta Logged',
            timeline: '3–5 Day Sprint',
            entryTier: '$750–$1,400 · Sprint',
            bottleneck: 'Prototype agent chains trigger multiple redundant LLM calls per request for trivial string/validation tasks.',
            architecture: 'Replace deterministic steps with Pydantic parsers, caching layers, and smaller/routed models backed by regression tests.',
            flow: ['Wrapper Trace', 'Deterministic Replacement', 'Verified Delta'],
            deliverables: ['Token & SQL bottleneck report', 'Lean FastAPI refactor', 'Caching layer', 'Pytest regression checks'],
            antiPatterns: ['Never pay flagship LLM pricing for regex/classification work'],
            stack: ['Python', 'FastAPI', 'Redis', 'Pydantic', 'Pytest'],
            proof: { name: 'Anti-Wrapper Note', url: 'research.html#dispatch-wrapper-rescue' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'LLM Cost & Latency Rescue Sprint'
        },
        {
            id: 'contract-kyc-parsing',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'ADDITIONAL · COMPLIANCE EXTRACTION',
            badge: 'svc-contract-kyc',
            title: 'Contract, KYC & Document Clause Parsing',
            outcome: 'Procurement teams extract vendor renewal dates, entity IDs, and clause references with clickable page numbers for quick verification.',
            tagline: 'Structured Pydantic extraction with explicit source page anchors and confidence routing for human signoff.',
            sla: 'Source Page Anchored',
            timeline: '4–7 Day Sprint',
            entryTier: '$900–$1,800 · Sprint',
            bottleneck: 'Staff manually skim multi-page onboarding PDFs and vendor agreements to copy key dates into ERP fields.',
            architecture: 'Deterministic layout segmentation + typed schema validation returning page spans and flagging uncertain fields for review.',
            flow: ['PDF / Scan Input', 'Anchored Extractor', 'Reviewed ERP JSON'],
            deliverables: ['Typed extraction endpoint', 'Page-span citations', 'Low-confidence review queue', 'CRM / DB push'],
            antiPatterns: ['Never auto-commit low-confidence KYC values blindly'],
            stack: ['Python', 'FastAPI', 'Pydantic', 'PyMuPDF', 'PostgreSQL'],
            proof: { name: 'Coordinate Parsing Note', url: 'research.html#dispatch-fintura' },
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
            outcome: 'Accountants catch supplier bill mismatches in minutes using balanced voucher dry-runs and formatted Excel exception packs.',
            tagline: 'Automated Python double-entry reconciliation scripts outputting clean XLSX variance sheets and ERP import XML.',
            sla: 'Debits == Credits Checked',
            timeline: '1–2 Weeks',
            entryTier: 'From $900 · Scoped',
            bottleneck: 'Reconciling supplier purchase registers and GST sheets manually across Excel files creates late-filing discrepancies.',
            architecture: 'Balanced voucher validator enforcing Total Debits == Credits plus dry-run preview logs before writing ERP vouchers.',
            flow: ['Purchase CSV / Bills', 'Double-Entry Rule Engine', 'XLSX Variance + XML'],
            deliverables: ['Voucher dry-run validator', 'Mismatch Excel workbook', 'XML / CSV export scripts', 'Operator guide'],
            antiPatterns: ['Never post unbalanced entries or touch closed FY locks'],
            stack: ['Python', 'Pandas', 'OpenPyXL', 'Double-Entry QA', 'XML'],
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
            outcome: 'Dispatch planners replace rough intuition with chronologically backtested route and shipment volume models.',
            tagline: 'Statsmodels ARIMA/SARIMA forecasting pipelines with clean ETL backtests built without future data leakage.',
            sla: 'Leak-Free Backtests',
            timeline: '1–2 Weeks',
            entryTier: 'From $1,200 · Scoped',
            bottleneck: 'Ad-hoc spreadsheet averages hide regional demand swings and misallocate fleet capacity across hubs.',
            architecture: 'Strict chronological split validation + SMOTE handling where applicable + automated PostgreSQL prediction tables.',
            flow: ['Historical CSV / SQL', 'Leak-Free Backtest', 'Forecast Feed'],
            deliverables: ['Historical ETL script', 'Backtested forecast notebooks & API', 'Projected scenario table', 'Documentation'],
            antiPatterns: ['Never mix validation period rows into feature scaling'],
            stack: ['Python', 'Statsmodels', 'Scikit-Learn', 'PostgreSQL', 'Pandas'],
            proof: { name: 'Vinayak Analytics', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: 'Full Production Build',
            trackLabel: 'Demand Forecasting & SQL Route Pipeline'
        },
        {
            id: 'native-apps-tooling',
            tier: 'secondary',
            enabled: true,
            practice: 'vision-native',
            code: 'ADDITIONAL · DESKTOP & MOBILE CLIENT',
            badge: 'svc-native-desktop',
            title: 'React Portals, Flutter Apps & Desktop Tools',
            outcome: 'Clean operator portals, offline-capable mobile utilities, and local desktop tools wired directly to tested backends.',
            tagline: 'Focused client apps (React/Vite, Flutter DDD, Android Compose, or Electron/macOS desktop helpers) built when an internal workflow needs custom software.',
            sla: 'Clean State + API Specs',
            timeline: '2–4 Weeks',
            entryTier: '$2,500–$6,000 Milestone',
            bottleneck: 'Off-the-shelf templates fail when field ops or local OS tasks need offline queues, PDF rendering, or custom permissions.',
            architecture: 'Decoupled presentation layers backed by typed API clients, offline local queues, and automated smoke tests.',
            flow: ['User / Local Event', 'Typed Client State', 'Synced Backend'],
            deliverables: ['Frontend / desktop build', 'API integration', 'Test harness', 'Release packaging'],
            antiPatterns: ['No coupling business rules purely inside UI click handlers'],
            stack: ['React + Vite', 'Flutter DDD', 'Electron / macOS', 'FastAPI'],
            proof: { name: 'FlipBook & Mac-SOC', url: 'systems.html#case-flipbook-reader' },
            trackOption: 'Full Production Build',
            trackLabel: 'Custom Client / Portal / Desktop Build'
        }
    ];

    const FIT_MATRIX = [
        {
            tier: '01 · 20-Min Technical Fit Call',
            bestFor: 'Triaging manual PDFs, slow SQL queries, or AI reliability bottlenecks',
            timeline: '20 Min Live',
            entry: 'Free · No Obligation',
            artifacts: 'Direct feasibility review, honest build vs. simplify advice & fixed sprint quote within 48 hours'
        },
        {
            tier: '02 · 3–7 Day Focused Sprint',
            bestFor: 'Shipping one Core service (RAG API, PDF engine, RLS + AI Rescue, or BI suite)',
            timeline: '3–7 Days',
            entry: '$750–$1,800 (50% / 50%)',
            artifacts: 'Production code in your Git repo, Docker setup, Pytest suite, measured delta & Loom walkthrough'
        },
        {
            tier: '03 · 2–4 Week Production Build',
            bestFor: 'Multi-milestone SaaS RLS backends, Edge YOLOv8 apps, or React/Flutter portals',
            timeline: '2–4 Weeks',
            entry: '$2,500–$6,000 Milestone',
            artifacts: 'PostgreSQL RLS schema, API + client app, CI checks & 4+ hrs daily US Eastern / UK / EU live overlap'
        }
    ];

    window.OFLServicesCatalog = {
        PRACTICES,
        SCENARIOS,
        SERVICES,
        FIT_MATRIX
    };
})();
