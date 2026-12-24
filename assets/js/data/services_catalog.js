/* ==========================================================================
   OPENFRONTIER LABS · MODULAR SERVICES CATALOG (4 CORE + 8 SPECIALIZED)
   Every capability leads with a clear, plain-English client outcome, honest
   benchmarks, and transparent Fit Call -> Sprint pricing.
   ========================================================================== */

(function () {
    const PRACTICES = [
        {
            id: 'doc-fintech',
            code: '01 · FINANCIAL & PROCUREMENT AUTOMATION',
            title: 'Financial Ledger & <em>Procurement Engines</em>',
            subtitle: 'High-speed layout parsers and deterministic reconciliation rules turning bank statements, POs, and vendor contracts into balance-checked ERP records.',
            tone: 'ink'
        },
        {
            id: 'ai-agents',
            code: '02 · CITED KNOWLEDGE & PROPOSAL AI',
            title: 'Cited Search & <em>Bid Automation</em>',
            subtitle: 'AI where unstructured language judgment helps; deterministic Python and sub-30ms vector search where citations, freshness, and auditability matter.',
            tone: 'cream'
        },
        {
            id: 'data-bi',
            code: '03 · LOGISTICS, SQL & EXECUTIVE BI',
            title: 'Logistics Ops, Forecasting & <em>Executive BI</em>',
            subtitle: 'Carrier invoice audits, leak-free demand forecasting, optimized PostgreSQL views, and automated Power BI and Tableau dashboards.',
            tone: 'sand'
        },
        {
            id: 'backends-rescue',
            code: '04 · MULTI-TENANT SECURITY & AI RESCUE',
            title: 'Database Isolation & <em>AI Rescue</em>',
            subtitle: 'Database-level PostgreSQL Row-Level Security, usage-billing QA, and speed/cost refactors for slow or hallucinating AI stacks.',
            tone: 'cream'
        }
    ];

    const SCENARIOS = [
        {
            id: 'manual-pdfs',
            label: 'Manual Bank PDFs, POs & Ledger Mismatches',
            practice: 'doc-fintech',
            note: 'Core 01: Bank Statement & Ledger Reconciliation Engines (400x faster PDF parsing)'
        },
        {
            id: 'rag-agents',
            label: 'Slow RFPs, Unsearchable Docs & Stale Answers',
            practice: 'ai-agents',
            note: 'Core 02: Cited Knowledge Search & Proposal Automation (<30ms local retrieval)'
        },
        {
            id: 'sql-bi',
            label: 'Freight Billing Leaks, Slow SQL & Broken BI',
            practice: 'data-bi',
            note: 'Core 03: SQL Tuning, Demand Forecasting & Carrier Billing Audits'
        },
        {
            id: 'brittle-ai',
            label: 'Expensive AI Stack, Tenant Risk or Billing Drift',
            practice: 'backends-rescue',
            note: 'Core 04: PostgreSQL Multi-Tenant Isolation & AI Rescue Sprint (3–7 Days)'
        }
    ];

    const SERVICES = [
        // ────────────────────── 4 CORE FLAGSHIP SERVICES ──────────────────────
        {
            id: 'financial-pdf-engines',
            tier: 'core',
            enabled: true,
            practice: 'doc-fintech',
            code: 'CORE 01 · FLAGSHIP TRACK',
            badge: 'svc-pdf-ledger',
            title: 'Bank Statement & Ledger Reconciliation Engines',
            outcome: 'Your finance team stops fixing broken CSV exports and unmatched statement rows by hand — multi-page statements parse into balance-checked accounting queues.',
            tagline: 'Bulk page-layout PDF extraction with OCR fallback, Debits = Credits validation, and human-review exception queues exporting cleanly to QuickBooks (QBO), CSV, and JSON.',
            sla: '400x Faster PDF Parsing',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Fragile scripts break when bank layouts shift, while sending 50-page digital PDFs to vision AI adds steep delays, silent sign flips, and manual exception hunting.',
            architecture: 'Two-stage extractor benchmarked on Fintura (Jun 2026): bulk layout parsing runs 400x faster than row-by-row processing, paired with automatic OCR fallback, Debits = Credits balance checks, and a focused exception queue for unmatched ledger rows.',
            flow: ['Bank PDFs & Ledgers', 'Layout Parser + Balance Rules', 'Review Queue → QBO / ERP'],
            deliverables: [
                'High-speed PDF table extraction service',
                'Double-entry accounting check (Debits = Credits)',
                'Unmatched transaction exception queue',
                'QuickBooks (QBO), CSV & clean JSON exports'
            ],
            antiPatterns: [
                'No sending confidential digital tables to raw vision AI prompts',
                'Zero silent currency rounding or debit/credit sign flips'
            ],
            stack: ['Python', 'Pandas', 'FastAPI', 'PostgreSQL RLS', 'PDF Extraction', 'Docker'],
            proof: { name: 'Fintura Repo & Architecture', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 01: Bank Statement & Ledger Reconciliation Engine'
        },
        {
            id: 'rag-microservices',
            tier: 'core',
            enabled: true,
            practice: 'ai-agents',
            code: 'CORE 02 · MOST REQUESTED',
            badge: 'svc-rag-search',
            title: 'Cited Knowledge Search & Proposal Automation',
            outcome: 'Your sales, bid, and operations teams answer complex RFPs and internal policy queries with page-cited proof instead of digging through folders or risking AI hallucinations.',
            tagline: 'Lean FastAPI semantic search with strict source citations, stale-answer expiry flags, and automated accuracy tests — zero heavy framework bloat.',
            sla: 'Cited Answers · <30ms Index',
            timeline: '5–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Keyword search misses paraphrased RFP requirements, while bloated agent wrappers add 2–4 seconds of latency and recycle outdated approved answers.',
            architecture: 'Clean FastAPI retrieval pairing direct vector search (<30ms local search math; ~500–1200ms end-to-end with external AI APIs) with strict document-anchor citations, expiry metadata checks, and side-by-side human signoff.',
            flow: ['RFPs / Manuals / SOPs', 'Vector Retrieval + Freshness Check', 'Cited Review Draft'],
            deliverables: [
                'Containerized FastAPI search & bid extraction API',
                'Clickable source & page citations on every answer',
                'Stale-answer expiry & coverage gap flags',
                'Automated retrieval accuracy test suite'
            ],
            antiPatterns: [
                'AI never invents citations not present in approved source docs',
                'No multi-step wrapper bloat where a single fast lookup works'
            ],
            stack: ['Python', 'FastAPI', 'Vector Search', 'Docker', 'Pytest'],
            proof: { name: 'Semantic Search Benchmark Repo', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 02: Cited Knowledge Search & Proposal Automation'
        },
        {
            id: 'powerbi-forecasting-suite',
            tier: 'core',
            enabled: true,
            practice: 'data-bi',
            code: 'CORE 03 · ANALYTICS & BI',
            badge: 'svc-powerbi-dax',
            title: 'SQL Tuning, Demand Forecasting & Executive BI',
            outcome: 'Your weekly operations dashboards refresh in seconds from clean, consistent SQL models instead of stalling on manual spreadsheet merges or conflicting KPI formulas.',
            tagline: 'Indexed PostgreSQL reporting views, leak-free demand forecasting, KPI definition audits, and automated Power BI & Tableau executive suites.',
            sla: '50K+ Rows Benchmarked',
            timeline: '4–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Spreadsheets break past tens of thousands of rows, static averages miss seasonal demand swings, and unindexed SQL views silently stall BI refreshes and inflate query bills.',
            architecture: 'Clean indexed PostgreSQL reporting tables with strict chronological backtesting (no future data leakage) feeding live Power BI or Tableau dashboards — proved on 50,000+ logistics records (+25% allocation accuracy).',
            flow: ['Operational DB / CSVs', 'Indexed SQL + Forecasting', 'Live Power BI / Tableau'],
            deliverables: [
                'Clean, indexed PostgreSQL reporting views',
                'Power BI or Tableau executive workbook',
                'Leak-free forecast accuracy backtest report',
                'KPI consistency audit & scheduled refresh setup'
            ],
            antiPatterns: [
                'Never mix future dates into historical forecast backtests',
                'Never run slow dashboard formulas over unindexed tables'
            ],
            stack: ['PostgreSQL', 'Power BI', 'Tableau', 'Time-Series Forecasting', 'Pandas'],
            proof: { name: 'Vinayak Analytics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 03: SQL Tuning, Forecasting & Executive BI'
        },
        {
            id: 'postgres-rls-rescue',
            tier: 'core',
            enabled: true,
            practice: 'backends-rescue',
            code: 'CORE 04 · SECURITY & RESCUE',
            badge: 'svc-rls-vault',
            title: 'PostgreSQL Multi-Tenant Isolation & AI Rescue',
            outcome: 'Eliminate cross-customer data leak risks inside PostgreSQL itself and cut runaway AI API costs by moving deterministic logic back into fast Python.',
            tagline: 'Database-enforced Row-Level Security paired with SQL query profiling and clean Python refactoring for flaky or overpriced AI prototypes.',
            sla: 'DB Isolation + Cost Cut',
            timeline: '3–7 Day Sprint',
            entryTier: '$750–$1,800 · Fixed Sprint',
            bottleneck: 'Early MVPs rely on manual app-layer filters (where one missed WHERE clause exposes another tenant’s data) and burn LLM tokens on simple math, routing, or formatting.',
            architecture: 'Enforce per-tenant access policies directly inside PostgreSQL for every session, backed by automated cross-tenant leak tests and replacing unnecessary LLM loops with fast Python and SQL.',
            flow: ['Auth Session / Slow AI', 'RLS Lock + Cost Profiling', 'Tested Fast Backend'],
            deliverables: [
                'PostgreSQL RLS security policies & migrations',
                'Automated cross-tenant leak test suite',
                'AI token & latency refactor in Python',
                'Before/after SQL query & API cost report'
            ],
            antiPatterns: [
                'Never rely only on app-layer filters for multi-tenant isolation',
                'Never pay AI token costs for math or formatting code handles faster'
            ],
            stack: ['FastAPI', 'PostgreSQL RLS', 'SQLAlchemy', 'Query Tuning', 'Pytest'],
            proof: { name: 'Fintura Security Policy', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Core 04: PostgreSQL Multi-Tenant Isolation & AI Rescue'
        },

        // ────────────────────── 8 SPECIALIZED B2B WORKFLOW MODULES ──────────────────────
        {
            id: 'procurement-po-audit',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'SPECIALIZED · PROCUREMENT OPS',
            badge: 'svc-tally-erp',
            title: 'PO Variance, Landed Cost & Rebate Auditors',
            outcome: 'Catch supplier price drift, quantity mismatches, and missed volume rebates before invoices clear accounts payable.',
            tagline: 'Deterministic Python reconciliation comparing purchase orders, vendor confirmations, freight splits, and distributor rebate tiers with human-verified exception queues.',
            sla: 'Line-Item Math Verified',
            timeline: '5–7 Day Sprint',
            entryTier: '$1,200–$2,400 · Sprint',
            bottleneck: 'Procurement teams manually cross-check multi-page vendor PDFs against ERP purchase orders, letting quiet unit-price hikes and landed-cost errors slip through.',
            architecture: 'Layout-aware PDF extraction paired with exact Pandas/SQL line-item diffing for PO vs. invoice variance, inbound landed-cost allocation, and tiered rebate tracking.',
            flow: ['POs + Vendor PDFs', 'Deterministic Line Diff', 'Approved Variance Sheet'],
            deliverables: ['PO vs. confirmation diff engine', 'Landed-cost & rebate calculator', 'Exception review queue', 'ERP-ready CSV/Excel export'],
            antiPatterns: ['Never let LLMs calculate unit costs, freight splits, or rebate math'],
            stack: ['Python', 'Pandas', 'PDF Extraction', 'PostgreSQL', 'Excel Automation'],
            proof: { name: 'Fintura Repo', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'PO Variance, Landed Cost & Rebate Auditor'
        },
        {
            id: 'contract-kyc-parsing',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'SPECIALIZED · COMPLIANCE & RENEWALS',
            badge: 'svc-contract-kyc',
            title: 'Contract Renewal, Compliance & Vendor Audits',
            outcome: 'Ops and legal teams track auto-renewal windows, expiring supplier certificates, and duplicate vendor records with exact page citations.',
            tagline: 'Page-anchored clause and certificate extraction paired with deterministic entity deduplication and renewal alert calendars.',
            sla: 'Exact Page Citations',
            timeline: '4–7 Day Sprint',
            entryTier: '$900–$1,800 · Sprint',
            bottleneck: 'Auto-renewal deadlines and expired vendor insurance certificates hide inside scattered PDF folders while duplicate vendor IDs corrupt ERP reporting.',
            architecture: 'Anchored PDF extractor returning exact page coordinates for renewal dates and compliance terms, plus deterministic fuzzy-matching queues for vendor master cleanup.',
            flow: ['Contracts / Certificates', 'Anchored Extractor + Dedup', 'Renewal Calendar + ERP'],
            deliverables: ['Page-cited clause & expiry API', 'Duplicate vendor review queue', 'Low-confidence human signoff gate', 'ERP / calendar sync export'],
            antiPatterns: ['Never auto-approve low-confidence legal or compliance dates without human review'],
            stack: ['Python', 'FastAPI', 'PDF Parsing', 'PostgreSQL', 'Pytest'],
            proof: { name: 'PDF Parsing Note', url: 'research.html#dispatch-fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Contract Renewal & Compliance Auditor'
        },
        {
            id: 'freight-carrier-audit',
            tier: 'secondary',
            enabled: true,
            practice: 'data-bi',
            code: 'SPECIALIZED · FREIGHT & 3PL OPS',
            badge: 'svc-arima-forecast',
            title: 'Carrier Billing, Surcharge & Detention Audits',
            outcome: 'Freight brokers, shippers, and 3PLs recover overbilled carrier surcharges, reweigh disputes, and unbilled warehouse work tickets automatically.',
            tagline: 'Automated invoice and BOL auditing that cross-checks carrier bills against contracted fuel tables, detention timestamps, and port free-day cutoffs.',
            sla: 'Direct Margin Recovery',
            timeline: '1–2 Weeks',
            entryTier: '$1,500–$3,500 · Scoped',
            bottleneck: 'Small carrier surcharges, reweigh penalties, and missed detention or 3PL work-ticket charges silently drain 3–8% of freight margins every month.',
            architecture: 'Deterministic rule engine matching carrier CSV/PDF invoices against contracted rate tables, timestamp logs, and delivery packets to assemble dispute-ready evidence.',
            flow: ['Carrier Bills + BOLs', 'Rate & Timestamp Audit', 'Dispute Evidence Packet'],
            deliverables: ['Surcharge & fuel-table reconciler', 'Detention & reweigh dispute builder', 'Demurrage & cutoff alert view', 'Audit-ready export packets'],
            antiPatterns: ['Never file carrier disputes without timestamped source evidence'],
            stack: ['Python', 'PostgreSQL', 'Pandas', 'PDF Parsing', 'Power BI'],
            proof: { name: 'Vinayak Logistics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: 'Full Production Build',
            trackLabel: 'Carrier Billing, Surcharge & Detention Audit'
        },
        {
            id: 'revenue-evidence-pipelines',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'SPECIALIZED · REVENUE & BID OPS',
            badge: 'svc-rag-search',
            title: 'Account Renewal & Deal-Audit Knowledge Pipelines',
            outcome: 'B2B revenue and customer success teams walk into renewals, QBRs, and case-study approvals with source-linked proof instead of scrambled spreadsheets.',
            tagline: 'Structured synthesis across CRM records, support tickets, and call transcripts with verifiable quotes and stage-gate evidence checks.',
            sla: 'Source-Linked Claims',
            timeline: '4–7 Day Sprint',
            entryTier: '$900–$1,800 · Sprint',
            bottleneck: 'Account managers lose hours stitching together usage metrics, support history, and customer quotes before renewals, while unverified claims stall approvals.',
            architecture: 'Permissioned CRM/transcript ingestion using deterministic SQL for usage metrics and cited LLM synthesis for quote extraction with inline source links.',
            flow: ['CRM + Tickets + Calls', 'SQL Metrics + Cited Synthesis', 'Verified Renewal Brief'],
            deliverables: ['Renewal & QBR evidence builder', 'Lost-deal pattern analyzer', 'Quote-verified case-study pipeline', 'CRM / Slack digest export'],
            antiPatterns: ['Never surface unverified customer quotes or hallucinated usage stats'],
            stack: ['Python', 'FastAPI', 'PostgreSQL', 'Vector Search', 'Pytest'],
            proof: { name: 'Semantic Search Repo', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Account Renewal & Deal-Audit Pipeline'
        },
        {
            id: 'saas-billing-data-qa',
            tier: 'secondary',
            enabled: true,
            practice: 'backends-rescue',
            code: 'SPECIALIZED · DATA & BILLING QA',
            badge: 'svc-wrapper-rescue',
            title: 'Usage Billing Audits, Schema QA & Import Pipelines',
            outcome: 'Stop metered-billing disputes, broken client CSV imports, and runaway warehouse SQL bills before they erode SaaS margins.',
            tagline: 'Deterministic SQL invoice explainers, automated schema validation, messy-CSV import mappers, and warehouse query-spend audits.',
            sla: 'Zero Silent Data Drift',
            timeline: '3–7 Day Sprint',
            entryTier: '$900–$1,800 · Sprint',
            bottleneck: 'Usage-based invoices trigger support escalations when customers cannot trace line items, while ad-hoc client CSV uploads break production schemas.',
            architecture: 'Strict Pydantic/SQL validation layers that reconcile metered usage against raw event logs, map incoming CSV columns safely, and flag expensive warehouse scans.',
            flow: ['Raw Events / Client CSVs', 'Schema + Billing SQL Engine', 'Audited Invoice / Clean DB'],
            deliverables: ['Metered invoice breakdown API', 'Guided CSV-to-Postgres import mapper', 'Warehouse query-spend audit', 'Automated regression tests'],
            antiPatterns: ['Never ingest unvalidated client CSVs directly into production tables'],
            stack: ['Python', 'FastAPI', 'PostgreSQL', 'Pydantic', 'Query Tuning'],
            proof: { name: 'Anti-Wrapper Note', url: 'research.html#dispatch-wrapper-rescue' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Usage Billing Audit & Schema QA Pipeline'
        },
        {
            id: 'mcp-workflow-agents',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-agents',
            code: 'SPECIALIZED · TOOL INTEGRATIONS',
            badge: 'svc-mcp-bridge',
            title: 'Approval-Gated AI Tool Connectors (MCP)',
            outcome: 'Connect your internal PostgreSQL databases and CRMs to Claude or Gemini with strict permission checks and human approval gates instead of risky raw prompts.',
            tagline: 'Structured AI tool servers enforcing typed input validation, full audit logs, and mandatory human signoff before any database write.',
            sla: 'Approval-Gated Writes',
            timeline: '1–2 Weeks',
            entryTier: 'From $1,200 · Scoped',
            bottleneck: 'Unchecked AI agents can corrupt live database records when write actions lack schema validation or human approval steps.',
            architecture: 'AI selects which approved tool action to request; strict Python handlers verify tenant permissions, validate inputs, and log every state change.',
            flow: ['User Request', 'Validated AI Tool', 'Audited DB / CRM Write'],
            deliverables: ['Typed MCP tool server', 'Human write-approval gate', 'Full audit logs', 'Automated tests'],
            antiPatterns: ['Never let raw AI prompts execute unchecked SQL writes'],
            stack: ['Python', 'MCP Tools', 'FastAPI', 'PostgreSQL', 'OAuth2'],
            proof: { name: 'Studio GitHub', url: 'https://github.com/anuragpareek016' },
            trackOption: 'Full Production Build',
            trackLabel: 'Approval-Gated AI Tool Connector (MCP)'
        },
        {
            id: 'tally-gst-erp',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: 'SPECIALIZED · ACCOUNTING & ERP',
            badge: 'svc-tally-erp',
            title: 'ERP, Tally & Tax Reconciliation Workbooks',
            outcome: 'Accountants spot supplier bill and tax mismatches in minutes using balanced voucher dry-runs and clean Excel exception sheets.',
            tagline: 'Automated Python accounting reconciliation outputting formatted Excel variance workbooks and ready-to-import ERP XML.',
            sla: 'Debits = Credits Verified',
            timeline: '1–2 Weeks',
            entryTier: 'From $900 · Scoped',
            bottleneck: 'Reconciling supplier purchase registers and tax sheets manually across Excel files causes slow closes and filing errors.',
            architecture: 'Double-entry voucher validator enforcing Total Debits = Total Credits with dry-run preview logs before writing ERP vouchers.',
            flow: ['Purchase CSV / Bills', 'Balance Rule Engine', 'Excel Variance + XML'],
            deliverables: ['Voucher dry-run validator', 'Mismatch Excel workbook', 'XML / CSV export scripts', 'Operator guide'],
            antiPatterns: ['Never post unbalanced entries or modify closed fiscal periods'],
            stack: ['Python', 'Pandas', 'Excel Automation', 'Accounting QA', 'XML'],
            proof: { name: 'Fintura Repo', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'ERP, Tally & Tax Reconciliation Tooling'
        },
        {
            id: 'edge-computer-vision',
            tier: 'secondary',
            enabled: true,
            practice: 'data-bi',
            code: 'SPECIALIZED · R&D / EDGE VISION',
            badge: 'svc-yolo-edge',
            title: 'Offline Warehouse Vision AI (On-Device)',
            outcome: 'Warehouse operators scan stacked pallets directly on their phone without waiting for weak dock Wi-Fi or paying per-frame cloud vision bills.',
            tagline: 'Specialist R&D build: on-device YOLOv8 vision AI inside an offline-first Flutter mobile app, scoped at 1–2 weeks for lighting calibration.',
            sla: '-40% Errors (Lab Test)',
            timeline: '1–2 Weeks Scoped',
            entryTier: '$2,500–$6,000 Milestone',
            bottleneck: 'Spotty warehouse Wi-Fi drops cloud vision calls, while default detector settings double-count densely stacked cartons.',
            architecture: 'Compressed on-device YOLOv8 model tuned to cut stacked-box counting errors by 40% in lab benchmarks, paired with an offline-first Flutter sync queue.',
            flow: ['Phone Camera Feed', 'On-Device Vision AI', 'Offline Sync Queue'],
            deliverables: ['Tuned on-device vision model + accuracy log', 'Offline-first Flutter inspection app', 'Background sync API', 'Lighting & camera calibration guide'],
            antiPatterns: ['No fragile live camera uploads over weak warehouse Wi-Fi'],
            stack: ['YOLOv8', 'Offline AI', 'Flutter Mobile', 'FastAPI', 'OpenCV'],
            proof: { name: 'Logistics Vision Repo', url: 'https://github.com/anuragpareek016/Logistics-Vision-AI' },
            trackOption: 'Full Production Build',
            trackLabel: 'Offline Warehouse Vision AI Build'
        }
    ];

    const FIT_MATRIX = [
        {
            tier: '01 · 20-Min Technical Fit Call',
            bestFor: 'Auditing manual PDF/PO workflows, freight billing leaks, slow SQL, or flaky AI stacks',
            timeline: '20 Min Live',
            entry: 'Free · No Obligation',
            artifacts: 'Direct feasibility review, honest build vs. simplify advice & fixed sprint quote within 48 hours'
        },
        {
            tier: '02 · 3–7 Day Focused Sprint',
            bestFor: 'Shipping one Core engine or Specialized audit workflow (Ledger PDFs, Cited RFPs, RLS/Rescue, or BI)',
            timeline: '3–7 Days',
            entry: '$750–$1,800 (50% / 50%)',
            artifacts: 'Production code in your Git repo, Docker setup, automated tests, measured speedup & Loom walkthrough'
        },
        {
            tier: '03 · 2–4 Week Production Build',
            bestFor: 'Full multi-tenant PostgreSQL RLS backends, end-to-end carrier/procurement suites, or offline vision',
            timeline: '2–4 Weeks',
            entry: '$2,500–$6,000 Milestone',
            artifacts: 'Database-level security, backend + review queue UI, automated CI tests & 4+ hrs daily US Eastern / UK / EU overlap'
        }
    ];

    window.OFLServicesCatalog = {
        PRACTICES,
        SCENARIOS,
        SERVICES,
        FIT_MATRIX
    };
})();
