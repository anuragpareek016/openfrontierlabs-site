/* ==========================================================================
   OPENFRONTIER LABS — MODULAR SERVICES & ARCHITECTURE CATALOG
   12 productized engineering services across 5 deterministic practices.
   Edit, reorder, or toggle `enabled: false` here without touching HTML.
   ========================================================================== */

(function () {
    const PRACTICES = [
        {
            id: 'ai-agents',
            code: '01 // AI AGENTS, RAG & LLM RELIABILITY',
            title: 'Autonomous Agents & <em>Semantic Retrieval</em>',
            subtitle: 'Deterministic FastAPI microservices, production vector search, MCP tool connectors, and multi-channel ops bots with strict Pydantic schemas and eval suites.',
            tone: 'cream'
        },
        {
            id: 'doc-fintech',
            code: '02 // DOCUMENT INTELLIGENCE, FINTECH & ERP',
            title: 'Financial PDF & <em>Ledger Pipelines</em>',
            subtitle: 'High-speed vectorized extraction transforming multi-page bank statements, invoices, contracts, and GST/Tally records into reconciled double-entry schemas.',
            tone: 'ink'
        },
        {
            id: 'backends-rescue',
            code: '03 // SAAS BACKENDS, POSTGRES RLS & AI RESCUE',
            title: 'Database Isolation & <em>App Rescue</em>',
            subtitle: 'Engine-enforced PostgreSQL Row-Level Security plus deep refactoring for slow LLM wrappers, broken token budgets, and unindexed analytical queries.',
            tone: 'cream'
        },
        {
            id: 'data-bi',
            code: '04 // PREDICTIVE ANALYTICS & EXECUTIVE BI',
            title: 'Time-Series Forecasting & <em>Scorecards</em>',
            subtitle: 'Production ARIMA/SARIMA demand models, SQL route optimization, and automated Power BI DAX / Tableau LOD executive command centers.',
            tone: 'sand'
        },
        {
            id: 'vision-native',
            code: '05 // EDGE COMPUTER VISION & NATIVE SYSTEMS',
            title: 'Offline Edge YOLO & <em>Native Tooling</em>',
            subtitle: 'Zero-cloud ONNX warehouse computer vision, Flutter DDD offline mobile apps, Android Kotlin/Compose utilities, and macOS endpoint security tools.',
            tone: 'cream'
        }
    ];

    const SCENARIOS = [
        {
            id: 'manual-pdfs',
            label: 'Manual PDFs & Bank Reconciliation',
            practice: 'doc-fintech',
            note: 'Recommended: Vectorized Financial PDF Engine (400x speedup)'
        },
        {
            id: 'brittle-ai',
            label: 'Slow / Expensive / Hallucinating AI',
            practice: 'backends-rescue',
            note: 'Recommended: AI App Rescue + Semantic RAG Refactor'
        },
        {
            id: 'rag-agents',
            label: 'Need Private RAG Search or AI Bots',
            practice: 'ai-agents',
            note: 'Recommended: Production RAG API (<300ms) & MCP Agents'
        },
        {
            id: 'sql-bi',
            label: 'Broken Spreadsheets & Slow SQL',
            practice: 'data-bi',
            note: 'Recommended: Forecasting Models + Power BI / Tableau Suite'
        },
        {
            id: 'vision-apps',
            label: 'Warehouse Vision or Custom App',
            practice: 'vision-native',
            note: 'Recommended: Edge YOLO/ONNX or Flutter/Native Build'
        }
    ];

    const SERVICES = [
        {
            id: 'rag-microservices',
            enabled: true,
            practice: 'ai-agents',
            code: '01.A · CORE PROVEN',
            badge: 'svc-rag-search',
            title: 'Production Semantic Search & RAG APIs',
            tagline: 'Sub-300ms vector retrieval microservices with grounded source citations and Pytest eval harnesses.',
            sla: '<300ms P95 · 99.9% Uptime',
            timeline: '3–7 Days Sprint',
            entryTier: 'Sprint / 48-Hr Audit',
            bottleneck: 'Keyword queries miss intent across policies, catalogs, and docs, while bloated agent chains stall for 2–5 seconds.',
            architecture: 'Stateless FastAPI service using normalized Cosine Similarity & KNN indexing (pgvector/Qdrant), strict Pydantic citation validation, and Dockerized Google Cloud Run scaling.',
            flow: ['Clean Corpus Chunks', 'Cosine / KNN FastAPI', 'Cited <300ms JSON'],
            deliverables: [
                'Containerized FastAPI + OpenAPI spec',
                'Chunking & hybrid embedding pipeline',
                'Top-k retrieval Pytest eval fixtures',
                'Cited response guardrails against hallucinations'
            ],
            antiPatterns: [
                'No unindexed full-table scans on user queries',
                'No multi-hop framework wrappers hiding latency'
            ],
            stack: ['Python', 'FastAPI', 'pgvector', 'Docker', 'Cloud Run', 'Pytest'],
            proof: { name: 'Gita AI API', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Production Semantic Search & RAG API'
        },
        {
            id: 'mcp-workflow-agents',
            enabled: true,
            practice: 'ai-agents',
            code: '01.B · HIGH-DEMAND EXPANSION',
            badge: 'svc-mcp-bridge',
            title: 'Autonomous Multi-Agent & MCP Connectors',
            tagline: 'Reliable tool-using AI agents wired securely into Postgres, Slack, Gmail, Notion, and CRMs via Model Context Protocol.',
            sla: 'Deterministic Tool Contracts',
            timeline: '1–2 Weeks',
            entryTier: '48-Hr Audit → Build',
            bottleneck: 'Teams want Claude or Gemini to take real operational actions across internal databases and tools without risking destructive writes.',
            architecture: 'Scoped MCP tool servers and typed state machines with idempotent mutations, role-based approval gates for sensitive writes, and structured audit logs.',
            flow: ['Intent & Auth Context', 'Typed MCP Tool Router', 'Audited DB / CRM Sync'],
            deliverables: [
                'Custom MCP server & typed tool definitions',
                'Human-in-the-loop gate for write actions',
                'Structured JSON execution telemetry logs',
                'Fallback retry & rate-limit protection'
            ],
            antiPatterns: [
                'Never allow unconstrained raw SQL execution from prompts',
                'Never hardcode API keys in client config'
            ],
            stack: ['Python', 'MCP SDK', 'Claude / Gemini', 'FastAPI', 'PostgreSQL', 'OAuth2'],
            proof: { name: 'Studio Workflows', url: 'https://github.com/anuragpareek016' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Autonomous Multi-Agent & MCP Integration'
        },
        {
            id: 'async-channel-bots',
            enabled: true,
            practice: 'ai-agents',
            code: '01.C · CORE PROVEN',
            badge: 'svc-async-bot',
            title: 'Async Telegram, WhatsApp & Support Agents',
            tagline: 'High-concurrency conversational assistants handling customer triage, invoice lookup, and booking workflows 24/7.',
            sla: 'AsyncIO · Rate-Limited',
            timeline: '3–6 Days',
            entryTier: '3–7 Day Sprint',
            bottleneck: 'Manual support queues and repetitive Telegram/WhatsApp inquiries burn staff hours and drop international leads overnight.',
            architecture: 'Asynchronous aiogram / Flask + Twilio webhook workers backed by Redis state, per-user throttling, semantic FAQ lookup, and clean human escalation.',
            flow: ['Telegram / WhatsApp', 'Async Bot + Guardrails', 'CRM Ticket / Answer'],
            deliverables: [
                'Async bot worker (aiogram or Flask webhook)',
                'Per-tenant quota & abuse rate limiter',
                'CRM / Google Sheets / Postgres sync hooks',
                'Automated Pytest message-flow test suite'
            ],
            antiPatterns: [
                'No synchronous blocking I/O inside event loops',
                'No leaking stack traces to end-user chat'
            ],
            stack: ['Python', 'aiogram', 'Gemini API', 'Twilio', 'AsyncIO', 'Pytest'],
            proof: { name: 'Telegram AI Bot', url: 'https://github.com/anuragpareek016/telegram-ai-bot' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Async Telegram / WhatsApp Ops Bot'
        },
        {
            id: 'financial-pdf-engines',
            enabled: true,
            practice: 'doc-fintech',
            code: '02.A · CORE PROVEN',
            badge: 'svc-pdf-ledger',
            title: 'Vectorized Bank Statement & Invoice Engines',
            tagline: '400x faster deterministic extraction from multi-bank PDFs into validated QBO, CSV, and JSON schemas.',
            sla: '400x Speedup · 45ms API',
            timeline: '5–10 Days',
            entryTier: 'Sprint / Milestone',
            bottleneck: 'Finance teams spend 10+ hrs/week fixing malformed PDF copy-pastes or hallucinated negative numbers from vision LLMs.',
            architecture: 'Two-stage deterministic pipeline: vectorized Pandas column geometry + coordinate rules first, calibrated OCR fallback only on scanned pages, double-entry invariant verification.',
            flow: ['Multi-Bank PDFs', 'Pandas + OCR Fallback', 'Validated QBO / JSON'],
            deliverables: [
                'Vectorized PDF table extraction microservice',
                'Double-entry assertion validator (Debits == Credits)',
                'QBO, CSV & strict JSON export formatters',
                'Multi-tenant Postgres RLS tenant storage'
            ],
            antiPatterns: [
                'No sending entire confidential ledgers to slow per-page LLM prompts',
                'No silent rounding errors on currency decimals'
            ],
            stack: ['Python', 'Pandas', 'FastAPI', 'PostgreSQL RLS', 'pdfplumber', 'Docker'],
            proof: { name: 'Fintura Engine', url: 'https://fintura-eight.vercel.app' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Vectorized Financial PDF Pipeline'
        },
        {
            id: 'tally-gst-erp',
            enabled: true,
            practice: 'doc-fintech',
            code: '02.B · NICHE EXPANSION',
            badge: 'svc-tally-erp',
            title: 'Tally / Accounting & GST Reconciliation Tools',
            tagline: 'Automated voucher posting, ledger auto-matching, and Excel/PDF GSTR variance reconciliation pipelines.',
            sla: 'Zero Manual Voucher Entry',
            timeline: '1–2 Weeks',
            entryTier: '48-Hr Audit → Build',
            bottleneck: 'Chartered accountants and SMB finance ops manually key in hundreds of purchase bills and hunt for GST mismatches across sheets.',
            architecture: 'Python bridge parsing supplier PDFs/Excel exports against balanced double-entry accounting rules (Total Debits == Credits), generating formatted .xlsx mismatch packs and ERP XML/API payloads.',
            flow: ['Bills & Bank CSV', 'Double-Entry Rule Engine', 'ERP Vouchers + Audit .xlsx'],
            deliverables: [
                'Balanced voucher parser & auto-ledger mapper',
                'Bank & GSTR mismatch reconciliation engine',
                'Clean formatted Excel & PDF audit workbooks',
                'Dry-run preview mode before ledger commit'
            ],
            antiPatterns: [
                'Never post unbalanced vouchers',
                'Never overwrite historical FY closed periods'
            ],
            stack: ['Python', 'XML / HTTP Bridge', 'Pandas', 'OpenPyXL', 'Double-Entry QA'],
            proof: { name: 'Financial Automation', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Tally / Accounting & GST Automation'
        },
        {
            id: 'contract-kyc-parsing',
            enabled: true,
            practice: 'doc-fintech',
            code: '02.C · HIGH-DEMAND EXPANSION',
            badge: 'svc-contract-kyc',
            title: 'Contract, KYC & Compliance Document Parsing',
            tagline: 'Extract structured clauses, entity IDs, renewal dates, and risk flags from vendor agreements with full source audit.',
            sla: '100% Traceable Spans',
            timeline: '4–8 Days',
            entryTier: '3–7 Day Sprint',
            bottleneck: 'Legal and procurement teams manually read 40-page contracts and onboarding packets to populate ERP fields and expiry reminders.',
            architecture: 'Page-anchored layout segmentation paired with strict Pydantic clause extraction returning bounding coordinates/page citations alongside confidence thresholds.',
            flow: ['Contracts & KYC Scans', 'Anchored Schema Extractor', 'Flagged Risk & ERP JSON'],
            deliverables: [
                'Typed clause, date & entity extraction API',
                'Confidence score routing for human review',
                'Page-number citation links for every field',
                'Webhook push to CRM, Notion, or Postgres'
            ],
            antiPatterns: [
                'No silent unverified acceptance of low-confidence fields',
                'No storing PII unencrypted in temp buckets'
            ],
            stack: ['Python', 'FastAPI', 'Pydantic', 'OCR / LayoutParser', 'PostgreSQL'],
            proof: { name: 'Doc Intelligence', url: 'https://github.com/anuragpareek016' },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Contract / KYC Extraction Pipeline'
        },
        {
            id: 'postgres-rls-saas',
            enabled: true,
            practice: 'backends-rescue',
            code: '03.A · CORE PROVEN',
            badge: 'svc-rls-vault',
            title: 'Multi-Tenant FastAPI & PostgreSQL RLS Backends',
            tagline: 'Rock-solid multi-tenant API foundations where cross-tenant isolation is enforced mathematically inside the database engine.',
            sla: '45ms P95 · Engine RLS',
            timeline: '1–3 Weeks',
            entryTier: 'Milestone / Sprint',
            bottleneck: 'Early SaaS MVPs rely on fragile WHERE org_id = ... application filters that create catastrophic cross-tenant leak risk.',
            architecture: 'FastAPI async SQLAlchemy/asyncpg layered over strict PostgreSQL Row-Level Security (CREATE POLICY ...) activated per transaction from verified JWT tenant claims.',
            flow: ['JWT Tenant Claim', 'FastAPI Async Session', 'Postgres RLS Engine Lock'],
            deliverables: [
                'PostgreSQL RLS schema & Alembic migrations',
                'Async FastAPI RBAC & JWT auth middleware',
                'Cross-tenant intrusion Pytest regression suite',
                'Production Docker + CI/CD deployment pipeline'
            ],
            antiPatterns: [
                'Zero reliance on developer remembering WHERE filters',
                'Zero connection-pool session state bleed'
            ],
            stack: ['FastAPI', 'PostgreSQL RLS', 'SQLAlchemy', 'Docker', 'Pytest', 'GitHub Actions'],
            proof: { name: 'Fintura Backend', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Multi-Tenant FastAPI + Postgres RLS Backend'
        },
        {
            id: 'ai-app-rescue',
            enabled: true,
            practice: 'backends-rescue',
            code: '03.B · MENTOR HIGH-ROI',
            badge: 'svc-wrapper-rescue',
            title: 'AI App Rescue, Cost Cutting & Latency Tuning',
            tagline: 'Refactor brittle LangChain/no-code AI wrappers, cut monthly LLM token spend 50–80%, and unlock 10x response speed.',
            sla: '48-Hr Audit · 50–80% Savings',
            timeline: '3–7 Days',
            entryTier: '48-Hr Audit → Rescue',
            bottleneck: 'Startups hit a wall after MVP: prompts break silently in production, OpenAI/Anthropic bills spike, and Postgres queries lock up under 50 users.',
            architecture: 'Teardown profiling of token traces + SQL EXPLAIN ANALYZE, replacing LLM guesswork with deterministic Python/SQL, prompt caching, model routing, and batch workers.',
            flow: ['Slow Brittle Wrapper', 'Trace & SQL Profiling', 'Deterministic Fast System'],
            deliverables: [
                '48-hr latency & LLM cost audit scorecard',
                'Refactored lean Python backend (wrapper removed)',
                'Indexed SQL queries + Redis caching layer',
                'Automated regression test lock against drift'
            ],
            antiPatterns: [
                'No giant Frontier model calls for simple regex/classification work',
                'No N+1 ORM loops under high concurrency'
            ],
            stack: ['Python', 'EXPLAIN ANALYZE', 'Prompt Caching', 'Redis', 'FastAPI', 'Pytest'],
            proof: { name: 'Performance Tuning', url: '//anurag.openfrontierlabs.tech' },
            trackOption: '48-Hr System Audit',
            trackLabel: 'AI App Rescue & Latency Optimization'
        },
        {
            id: 'forecasting-optimization',
            enabled: true,
            practice: 'data-bi',
            code: '04.A · CORE PROVEN',
            badge: 'svc-arima-forecast',
            title: 'Demand Forecasting & Route Optimization',
            tagline: 'Statistical time-series models (ARIMA/SARIMA) and SQL routing pipelines validated over 50,000+ operational records.',
            sla: '+25% Accuracy · -15% Cost',
            timeline: '1–2 Weeks',
            entryTier: 'Sprint / Milestone',
            bottleneck: 'Operations managers guess stock levels and vehicle routes from static averages, causing fuel waste and stockouts.',
            architecture: 'Automated SQL feature engineering, seasonal stationarity testing, Statsmodels ARIMA/SARIMA + SMOTE imbalance calibration, and scheduled batch predictions.',
            flow: ['50K+ Historical Rows', 'ARIMA / SQL Feature Engine', 'Automated Forecast Feed'],
            deliverables: [
                'Clean historical ETL & outlier pipeline',
                'Validated forecasting model + backtest metrics',
                'Scheduled CSV/Postgres prediction outputs',
                'Scenario & sensitivity model documentation'
            ],
            antiPatterns: [
                'No data leakage between future and training splits',
                'No opaque deep models when classical time-series beats them'
            ],
            stack: ['Python', 'Pandas', 'Statsmodels', 'Scikit-Learn', 'PostgreSQL', 'SMOTE'],
            proof: { name: 'Logistics Analytics', url: '//anurag.openfrontierlabs.tech' },
            trackOption: 'Power BI / SQL Analytics Suite',
            trackLabel: 'Demand Forecasting & Route Optimization'
        },
        {
            id: 'powerbi-tableau-wh',
            enabled: true,
            practice: 'data-bi',
            code: '04.B · CORE PROVEN',
            badge: 'svc-powerbi-dax',
            title: 'Executive BI Scorecards (Power BI DAX & Tableau)',
            tagline: 'Automated SQL star-schema warehouses powering live drill-down executive KPI dashboards with zero spreadsheet manual refresh.',
            sla: '+20% Ops Throughput',
            timeline: '4–8 Days',
            entryTier: '3–7 Day Sprint',
            bottleneck: 'Founders wait until Friday afternoon for someone to merge 6 CSVs in Excel just to know unit margins and churn.',
            architecture: 'PostgreSQL materialized CTE star schemas wired into semantic Power BI DAX measures or Tableau LOD expressions with scheduled refresh and anomaly alerts.',
            flow: ['Raw Ops Databases', 'SQL CTE Star Schema', 'Live Power BI / Tableau'],
            deliverables: [
                'Clean SQL views / materialized KPI tables',
                'Interactive Power BI .pbix or Tableau workbook',
                'DAX / LOD formula library & metric dictionary',
                'Scheduled auto-refresh + export templates'
            ],
            antiPatterns: [
                'No slow nested row-by-row DAX calculators',
                'No unnormalized wide flat tables crashing BI refresh'
            ],
            stack: ['Power BI DAX', 'Tableau LOD', 'PostgreSQL CTEs', 'SQL Tuning', 'Python ETL'],
            proof: { name: 'BI Dashboards', url: '//anurag.openfrontierlabs.tech' },
            trackOption: 'Power BI / SQL Analytics Suite',
            trackLabel: 'Executive BI & SQL Warehouse Suite'
        },
        {
            id: 'edge-computer-vision',
            enabled: true,
            practice: 'vision-native',
            code: '05.A · CORE PROVEN',
            badge: 'svc-yolo-edge',
            title: 'Offline-First Edge Computer Vision (YOLOv8)',
            tagline: 'Zero-cloud quantized YOLO/ONNX mobile & edge inspection cutting manual warehouse counting variance by 40%.',
            sla: '-40% Errors · Zero Cloud Cost',
            timeline: '1–3 Weeks',
            entryTier: 'Milestone Build',
            bottleneck: 'Warehouses and factory floors have spotty Wi-Fi, high camera latency, and per-frame cloud vision API fees.',
            architecture: 'Quantized YOLOv8/ONNX model calibrated at domain IoU/confidence thresholds running locally inside an offline-first Flutter (Riverpod DDD) app with background sync.',
            flow: ['Device Camera Feed', 'On-Device YOLO + ONNX', 'Offline Count & Sync'],
            deliverables: [
                'Calibrated ONNX / TFLite vision model + IoU report',
                'Offline-first Flutter inspection mobile app',
                'Local queue + FastAPI telemetry sync endpoint',
                'Field lighting & confidence threshold guide'
            ],
            antiPatterns: [
                'No roundtrip cloud frame uploads on shaky warehouse Wi-Fi',
                'No shipping uncalibrated confidence cutoffs'
            ],
            stack: ['YOLOv8', 'ONNX Runtime', 'Flutter DDD', 'FastAPI', 'OpenCV'],
            proof: { name: 'Logistics Vision AI', url: 'https://logistics-vision-ai.vercel.app' },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Offline Edge Computer Vision System'
        },
        {
            id: 'native-apps-tooling',
            enabled: true,
            practice: 'vision-native',
            code: '05.B · PROVEN & EXPANSION',
            badge: 'svc-native-desktop',
            title: 'Native Android, Desktop Utilities & Admin Portals',
            tagline: 'Production Kotlin/Compose Android apps, Flutter cross-platform tools, React/Vite portals, and low-latency desktop security software.',
            sla: '60fps Native · Clean UI',
            timeline: '1–4 Weeks',
            entryTier: '48-Hr Audit → Build',
            bottleneck: 'Cookie-cutter templates and heavy cross-platform wrappers feel sluggish when businesses need custom hardware, PDF, or ops control.',
            architecture: 'Clean Architecture (MVVM / DDD): Jetpack Compose on Android, React + Vite dark-glass admin dashboards, or native macOS/Windows system tooling with automated UI testing.',
            flow: ['User / Hardware Event', 'Native State Architecture', 'Fast Offline/Synced UI'],
            deliverables: [
                'Responsive React/Vite web app, Android Compose APK, or Flutter build',
                'End-to-end API & offline persistence integration',
                'Automated UI & unit test harness',
                'App store / binary release packaging & docs'
            ],
            antiPatterns: [
                'No bloated Electron memory hogs for lightweight utilities',
                'No tight coupling of UI state to raw network calls'
            ],
            stack: ['Kotlin Compose', 'Flutter', 'React + Vite', 'macOS / Windows', 'FastAPI'],
            proof: { name: 'FlipBook & Mac-SOC', url: 'https://github.com/anuragpareek016/flipbook-reader' },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Native Mobile / Desktop / Portal Build'
        }
    ];

    const FIT_MATRIX = [
        {
            tier: '01 · 48-Hr System Audit',
            bestFor: 'Slow APIs, unclear AI architecture, broken PDF/SQL bottlenecks',
            timeline: '48 Hours',
            entry: 'From $30/hr · Scoped Fixed Audit',
            artifacts: 'Teardown report, bottleneck benchmarks, SQL/code diff recommendations & 60-sec Loom plan'
        },
        {
            tier: '02 · 3–7 Day Automation Sprint',
            bestFor: 'Shipping one high-ROI microservice (RAG, PDF parser, BI scorecard, MCP agent)',
            timeline: '3–7 Days',
            entry: 'Custom Fixed Sprint Quote',
            artifacts: 'Production repo, Docker container, Pytest regression suite, clean OpenAPI/README & handoff video'
        },
        {
            tier: '03 · AI Rescue & Cost Refactor',
            bestFor: 'Apps suffering high OpenAI/Anthropic bills, slow wrappers, or hallucination bugs',
            timeline: '3–7 Days',
            entry: 'Scoped After 48-Hr Trace',
            artifacts: 'Lean Python/SQL replacement, prompt caching, latency benchmark delta & test safety net'
        },
        {
            tier: '04 · Full Production Milestone Build',
            bestFor: 'End-to-end multi-tenant SaaS backends, Edge YOLO apps, or native client software',
            timeline: '2–4+ Weeks',
            entry: 'Milestone-Based Delivery',
            artifacts: 'Postgres RLS DB, API, UI client (React/Flutter/Compose), CI/CD & 4+ hr daily US/UK/EU live overlap'
        }
    ];

    window.OFLServicesCatalog = {
        PRACTICES,
        SCENARIOS,
        SERVICES,
        FIT_MATRIX
    };
})();
