/* ==========================================================================
   OPENFRONTIER LABS · FULL SERVICES CATALOG (5 CORE + 20 SPECIALIZED = 25)
   Detailed scope, deliverables, transparent INR & USD pricing, guardrails,
   and 1-click WhatsApp / Email inquiry routing.
   ========================================================================== */

(function () {
    const STUDIO_CONTACT = {
        whatsappNumber: '916900438634',
        email: 'anuragpareek@openfrontierlabs.tech',
        location: 'Guwahati, Assam, India · Global Remote'
    };

    const PRACTICES = [
        {
            id: 'ai-automation',
            code: '01 · AI AGENTS, BOTS & AUTOMATION',
            title: 'AI Agents, Bots & <em>Workflow Automation</em>',
            subtitle: '24/7 WhatsApp, Telegram, and Tally copilots that eliminate repetitive back-office typing, qualify leads automatically, and run with human approval gates.',
            tone: 'ink'
        },
        {
            id: 'doc-fintech',
            code: '02 · FINANCE, DOCUMENTS & COMPLIANCE',
            title: 'Financial Ledger & <em>Document Intelligence</em>',
            subtitle: 'High-speed layout parsers and deterministic accounting rules turning bank PDFs, e-commerce settlements, invoices, and contracts into audited spreadsheets and ERP records.',
            tone: 'cream'
        },
        {
            id: 'rag-knowledge',
            code: '03 · CITED AI, KNOWLEDGE & APIS',
            title: 'Cited Knowledge, APIs & <em>Proposal Systems</em>',
            subtitle: 'Private company Q&A grounded strictly in your PDFs, production micro-SaaS APIs built for global USD billing, and executive proposal/pitch-deck engines.',
            tone: 'sand'
        },
        {
            id: 'media-voice',
            code: '04 · VIDEO, INDIC VOICE & 3D AI',
            title: 'Indic Voice, Video & <em>3D Creative Systems</em>',
            subtitle: 'Broadcast-mastered Hindi, Hinglish, Assamese, and Bengali voiceovers, dual-language documentary pipelines, 3D product cutaways, and automated Shorts repurposing.',
            tone: 'cream'
        },
        {
            id: 'growth-intel',
            code: '05 · MARKET INTEL, LEADS & GROWTH',
            title: 'Market Intelligence, Alerts & <em>Growth Engines</em>',
            subtitle: '24/7 public tender and price monitoring, compliant financial filing summaries, D2C competitor radars, and founder LinkedIn content pipelines.',
            tone: 'sand'
        },
        {
            id: 'data-engineering',
            code: '06 · DATA, APPS, SECURITY & EDUCATION',
            title: 'Data, Custom Apps, Security & <em>Team Systems</em>',
            subtitle: 'PostgreSQL security and AI cost rescues, executive BI dashboards, custom Android field apps, authorized pre-launch security audits, HR screening, and institute automation.',
            tone: 'ink'
        }
    ];

    const SCENARIOS = [
        {
            id: 'tally-whatsapp',
            label: 'Manual Invoices, GST/Tally & WhatsApp Follow-Ups',
            practice: 'ai-automation',
            note: 'Practice 01: WhatsApp → GST/Tally Copilot, 24/7 AI Receptionist & n8n Automation'
        },
        {
            id: 'pdfs-recon',
            label: 'Bank PDFs, Marketplace Losses & Contract Risks',
            practice: 'doc-fintech',
            note: 'Practice 02: Ledger Reconciliation (400x faster), E-Commerce Audits & Contract Review'
        },
        {
            id: 'rag-apis',
            label: 'Unsearchable SOPs, Slow RFPs & Custom APIs',
            practice: 'rag-knowledge',
            note: 'Practice 03: Cited Search (<30ms), Private Team Knowledge Bases & Micro-SaaS APIs'
        },
        {
            id: 'video-voice',
            label: 'Hindi/Indic Voice, Video Factory & 3D Product Ads',
            practice: 'media-voice',
            note: 'Practice 04: Dual-Language Documentaries, Indic TTS Studio, 3D X-Ray Ads & Shorts'
        },
        {
            id: 'leads-market',
            label: 'Missing Tenders, Competitor Moves & LinkedIn Growth',
            practice: 'growth-intel',
            note: 'Practice 05: Tender Alerts, Public Filings Terminal, D2C Radar & Founder Content'
        },
        {
            id: 'data-apps-sec',
            label: 'Slow SQL, App Security, Android Apps & Hiring/Campus',
            practice: 'data-engineering',
            note: 'Practice 06: BI/SQL Tuning, RLS Security, Pre-Launch Audits, Android & Campus Packs'
        }
    ];

    const SERVICES = [
        // ────────────────────── 01 · AI AGENTS, BOTS & AUTOMATION (4) ──────────────────────
        {
            id: 'whatsapp-gst-tally-copilot',
            tier: 'core',
            enabled: true,
            practice: 'ai-automation',
            code: 'CORE 01 · FLAGSHIP B2B',
            badge: 'svc-tally-erp',
            title: 'WhatsApp → GST / Tally Accounting Copilot',
            bestFor: 'Indian traders, distributors, wholesalers & CA firms',
            outcome: 'Staff forward a bill photo or bank statement PDF on WhatsApp — it automatically extracts line items, checks GSTIN/HSN math, and outputs balanced Tally-ready entries.',
            tagline: 'Automated invoice OCR, GST validation, balanced double-entry JSON (Debits = Credits), and Excel/Tally XML push with human review before posting.',
            sla: 'Debits = Credits Verified',
            timeline: '5–10 Days Setup',
            priceINR: '₹15,000 setup + ₹1,500–₹5,000/mo',
            priceUSD: '$180 setup + $25–$65/mo',
            entryTier: '₹1,500–₹5,000/mo',
            bottleneck: 'Accountants waste hours every week manually typing PDF/photo purchase bills and bank entries into Tally, creating filing mismatches and delayed closes.',
            architecture: 'WhatsApp webhook → Blob archive → OCR & layout-aware PDF extraction → strict Python GSTIN/HSN/double-entry validator → dry-run exception sheet → Tally XML push or reconciled Excel delivery.',
            flow: ['WhatsApp Bill / PDF', 'OCR + GST & Balance Rules', 'Tally XML / Clean .xlsx'],
            deliverables: [
                'WhatsApp/Telegram intake bot & secure invoice archive',
                'OCR + PDF table extraction with GSTIN & HSN checks',
                'Balanced double-entry validator (Total Debits = Credits)',
                'Mismatch exception queue + ready-to-import Tally XML & Excel',
                'Operator walkthrough & cloud hosting configuration'
            ],
            antiPatterns: [
                'Never auto-posts unbalanced vouchers or modifies closed fiscal periods',
                'Always keeps low-confidence scanned totals in a human-review queue'
            ],
            stack: ['Python', 'Tally XML', 'WhatsApp Webhook', 'Azure Functions', 'OCR', 'Excel'],
            proof: { name: 'Fintura Accounting Engine', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'WhatsApp → GST / Tally Accounting Copilot'
        },
        {
            id: 'ai-receptionist-lead-qualifier',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-automation',
            code: '01B · CONVERSION BOT',
            badge: 'svc-async-bot',
            title: '24/7 AI Receptionist & Lead Qualifier',
            bestFor: 'Clinics, real estate, travel/tour operators, coaching & dealers',
            outcome: 'Never lose a late-night inquiry again — answers FAQs instantly, qualifies budget/dates, books appointments, and hands hot leads directly to your team.',
            tagline: 'WhatsApp and web lead-capture assistant with structured intake forms, calendar booking, multilingual replies (English/Hindi/Hinglish), and live CRM/Sheet sync.',
            sla: '<5s Reply · 24/7',
            timeline: '4–7 Days',
            priceINR: '₹10,000–₹35,000 setup + ₹3,000–₹8,000/mo',
            priceUSD: '$150–$450 setup + $40–$100/mo',
            entryTier: '₹10K–₹35K + Retainer',
            bottleneck: 'High-ticket local businesses spend on ads and referrals, but slow manual replies cause warm leads to message the next competitor within minutes.',
            architecture: 'Webhook router paired with approved FAQ/pricing knowledge, deterministic budget/date slot collection, human-handoff triggers, and automatic Google Sheets/CRM logging.',
            flow: ['Customer Message', 'FAQ + Lead Qualification', 'Booked Slot + CRM Sync'],
            deliverables: [
                '24/7 WhatsApp / web inquiry bot in English & Hindi/Hinglish',
                'Custom FAQ, pricing & service guardrails (no made-up discounts)',
                'Budget, location & date qualification flow',
                'Instant human handoff alert + Google Sheet / CRM lead sync',
                'Monthly conversation analytics & prompt tuning'
            ],
            antiPatterns: [
                'Never invents prices, medical advice, or availability outside approved rules',
                'Always routes edge cases or angry customers to a human immediately'
            ],
            stack: ['WhatsApp API', 'FastAPI', 'Azure Functions', 'Cosmos DB', 'CRM Webhooks'],
            proof: { name: 'Studio Systems', url: 'systems.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: '24/7 AI Receptionist & Lead Qualifier'
        },
        {
            id: 'ai-automation-agency-retainer',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-automation',
            code: '01C · FULL AGENCY SETUP',
            badge: 'tier-sprint',
            title: 'End-to-End AI Automation Agency (n8n + Bots)',
            bestFor: 'SMBs, agencies, D2C brands & founders',
            outcome: 'Replace 10–20 hours/week of copy-paste busywork across email, Sheets, CRM, invoicing, and team alerts with reliable, monitored automations you own 100%.',
            tagline: 'Dedicated isolated n8n + custom Python workflows connecting WhatsApp, Slack/Telegram, Google Workspace, Notion, HubSpot, and accounting tools with uptime monitoring.',
            sla: 'Monitored · 100% IP',
            timeline: '1–3 Weeks',
            priceINR: '₹15,000–₹80,000 setup + ₹2,000–₹10,000/mo',
            priceUSD: '$250–$1,200 setup + $50–$180/mo',
            entryTier: '₹15K–₹80K + Retainer',
            bottleneck: 'Growing teams glue operations together with fragile spreadsheets, forgotten follow-ups, and disconnected SaaS apps paying per-seat subscription bloat.',
            architecture: 'Private containerized n8n + custom FastAPI microservices deployed on client-owned cloud with retry queues, Uptime Kuma monitoring, and documented runbooks.',
            flow: ['Your Existing Tools', 'n8n + Python Workflows', 'Alerts, Sync & Dashboards'],
            deliverables: [
                'Full workflow audit mapping highest-ROI automations first',
                'Client-isolated n8n + custom webhook/bot deployment',
                'Automated error alerts & Uptime Kuma health monitoring',
                'Live staging demo link + team handoff Loom video',
                'Optional monthly retainer for fixes & new workflow additions'
            ],
            antiPatterns: [
                'No fragile no-code spaghetti without retry logic or failure alerts',
                'Zero vendor lock-in — 100% workflow JSON & code transferred to you'
            ],
            stack: ['n8n', 'Python', 'FastAPI', 'Docker', 'Azure / VPS', 'Uptime Kuma'],
            proof: { name: 'Studio Process', url: 'process.html' },
            trackOption: 'Full Production Build',
            trackLabel: 'End-to-End AI Automation Agency Setup'
        },
        {
            id: 'mcp-workflow-agents',
            tier: 'secondary',
            enabled: true,
            practice: 'ai-automation',
            code: '01D · TOOL CONNECTORS',
            badge: 'svc-mcp-bridge',
            title: 'Approval-Gated AI Tool Connectors (MCP)',
            bestFor: 'Tech teams, SaaS companies & ops leads using Claude / Gemini',
            outcome: 'Connect your internal PostgreSQL databases, ERPs, and CRMs directly to AI assistants with strict permission checks and mandatory human signoff before any write.',
            tagline: 'Custom typed Model Context Protocol (MCP) servers with tenant scoping, full audit trails, and reversible dry-run actions.',
            sla: 'Approval-Gated Writes',
            timeline: '1–2 Weeks',
            priceINR: '₹45,000–₹1,20,000 · Scoped',
            priceUSD: '$600–$1,800 · Scoped',
            entryTier: 'From ₹45K / $600',
            bottleneck: 'Unchecked AI agents can corrupt live database records or trigger irreversible external API calls when write paths lack schema checks and human gates.',
            architecture: 'AI chooses which typed tool to request; strict Python/Pydantic handlers enforce role permissions, preview mutations, require explicit approval, and log every execution.',
            flow: ['AI Assistant Request', 'Validated MCP Tool + Gate', 'Audited DB / CRM Action'],
            deliverables: [
                'Production-typed MCP tool server (Python / Node)',
                'Mandatory human approval gate on destructive/write actions',
                'Read/write RBAC & per-action audit log table',
                'Automated Pytest verification & integration guide'
            ],
            antiPatterns: [
                'Never let raw AI prompts execute unchecked SQL DELETE/UPDATE writes'
            ],
            stack: ['Python', 'MCP', 'FastAPI', 'PostgreSQL', 'OAuth2', 'Docker'],
            proof: { name: 'Studio GitHub', url: 'https://github.com/anuragpareek016' },
            trackOption: 'Full Production Build',
            trackLabel: 'Approval-Gated AI Tool Connectors (MCP)'
        },

        // ────────────────────── 02 · FINANCE, DOCUMENTS & COMPLIANCE (4) ──────────────────────
        {
            id: 'financial-pdf-engines',
            tier: 'core',
            enabled: true,
            practice: 'doc-fintech',
            code: 'CORE 02 · FLAGSHIP TRACK',
            badge: 'svc-pdf-ledger',
            title: 'Bank Statement & Ledger Reconciliation Engines',
            bestFor: 'Fintechs, bookkeeping firms, CFO teams & ERP builders',
            outcome: 'Stop fixing broken CSV exports and unmatched statement rows by hand — multi-page bank PDFs parse into balance-checked accounting queues in seconds.',
            tagline: 'Bulk layout-aware PDF extraction with OCR fallback, Debits = Credits verification, and clean exports to QuickBooks (QBO), Tally, CSV, and JSON.',
            sla: '400x Faster Parsing',
            timeline: '4–7 Day Sprint',
            priceINR: '₹60,000–₹1,45,000 · Fixed Sprint',
            priceUSD: '$750–$1,800 · Fixed Sprint',
            entryTier: '$750–$1,800 · Sprint',
            bottleneck: 'Fragile regex scripts break when bank layouts shift, while sending 50-page digital PDFs to vision AI causes slow latency, silent sign flips, and missed discrepancies.',
            architecture: 'Two-stage extractor benchmarked on Fintura (Jun 2026): coordinate layout parsing runs 400x faster than row-by-row processing, backed by OCR fallback and Debits = Credits invariant checks.',
            flow: ['Bank PDFs & Ledgers', 'Layout Parser + Balance Rules', 'Review Queue → QBO / ERP'],
            deliverables: [
                'High-speed multi-bank PDF table extraction service',
                'Automated Debits = Credits balance & sign-flip verifier',
                'Unmatched transaction exception queue API',
                'QuickBooks (QBO), CSV, JSON & Excel exports',
                'Dockerized deployment + automated test suite'
            ],
            antiPatterns: [
                'No sending confidential digital tables to raw vision AI prompts',
                'Zero silent currency rounding or debit/credit sign flips'
            ],
            stack: ['Python', 'Pandas', 'FastAPI', 'PostgreSQL RLS', 'PDF Extraction', 'Docker'],
            proof: { name: 'Fintura Repo & Benchmark', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Bank Statement & Ledger Reconciliation Engines'
        },
        {
            id: 'ecommerce-settlement-reconciliation',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: '02B · E-COMMERCE PROFIT',
            badge: 'fleet-forecast',
            title: 'E-Commerce Settlement & Fee Reconciliation',
            bestFor: 'Amazon, Flipkart, Meesho & Shopify D2C sellers',
            outcome: 'Recover 2–5% silent margin leakage caused by wrong weight-slab shipping charges, missed return reimbursements, fee overcharges, and GST mismatches.',
            tagline: 'Automated CSV/PDF settlement analyzer matching marketplace payouts against order reports, returns, shipping slabs, and tax sheets — outputs claim-ready Excel proof.',
            sla: 'Claim-Ready Discrepancies',
            timeline: '3–7 Days',
            priceINR: '₹2,500–₹10,000/mo or % recovered',
            priceUSD: '$49–$199/mo',
            entryTier: '₹2.5K–₹10K/mo',
            bottleneck: 'Sellers doing hundreds of monthly orders rarely have time to cross-check every payout line, losing thousands every month to unrecovered return & weight-tier errors.',
            architecture: 'DuckDB/Pandas reconciliation engine joining orders, dispatch weights, return scans, commission tables, and payout settlements into a line-by-line claim sheet.',
            flow: ['Orders + Payout CSVs', 'Fee, Weight & Return Audit', 'Claim-Ready .xlsx Report'],
            deliverables: [
                'Automated multi-marketplace report ingestion (Amazon/Flipkart/Meesho/Shopify)',
                'Weight-slab overcharge & unreturned-inventory detector',
                'GST & commission mismatch breakdown by SKU',
                'Formatted Excel workbook ready for marketplace seller-support claims',
                'Monthly summary dashboard with net leakage trend'
            ],
            antiPatterns: [
                'Never raises disputes without exact order-ID and settlement-line proof',
                'Never mixes gross sales with net settled payout calculations'
            ],
            stack: ['Python', 'DuckDB', 'Pandas', 'Excel Automation', 'Azure Blob'],
            proof: { name: 'Vinayak Analytics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'E-Commerce Settlement & Fee Reconciliation'
        },
        {
            id: 'contract-vendor-risk-audit',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: '02C · RISK SCREENING',
            badge: 'svc-contract-kyc',
            title: 'Contract, Vendor Quote & Invoice Risk Audit',
            bestFor: 'SMEs, startups, procurement teams & freelancers',
            outcome: 'Catch hidden penalty clauses, auto-renewal traps, missing deliverables, and GST/TDS mismatches before you sign or pay — delivered as a clear red-flag report.',
            tagline: 'Page-cited contract, MSA, lease, offer-letter, and vendor-quote review paired with certificate expiry tracking and duplicate-vendor checks (screening aid, not legal advice).',
            sla: 'Exact Page Citations',
            timeline: '24–48 Hrs / Doc · Sprint 5d',
            priceINR: '₹499–₹2,500/doc · ₹4,000–₹15,000/mo',
            priceUSD: '$15–$59/doc · $79–$249/mo',
            entryTier: 'From ₹499/doc',
            bottleneck: 'Small teams sign 20-page vendor MSAs, leases, or purchase quotes without spotting 90-day auto-renewals, uncapped liability, or tax discrepancies.',
            architecture: 'Anchored PDF extractor indexing clause coordinates and renewal dates + deterministic price/GST/TDS verification → branded .docx/.xlsx red-flag memo.',
            flow: ['MSA / Quote / Invoice PDF', 'Clause + Tax Verification', 'Cited Red-Flag .docx / .xlsx'],
            deliverables: [
                'Executive red-flag summary with exact page & clause citations',
                'Auto-renewal, lock-in, termination & penalty clause extraction',
                'GST/TDS/quantity/price cross-check on vendor quotes & invoices',
                'Optional expiry calendar & duplicate vendor deduplication setup',
                'Branded Word/Excel review deliverable (clear non-legal-advice notice)'
            ],
            antiPatterns: [
                'Always positioned as a screening aid — flags final signoff for a lawyer/CA',
                'Never invents obligations not present on the cited PDF page'
            ],
            stack: ['Python', 'OCR', 'FastAPI', 'PDF Parsing', 'GenOffice Docs'],
            proof: { name: 'PDF Parsing Field Note', url: 'research.html#dispatch-fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Contract, Vendor Quote & Invoice Risk Audit'
        },
        {
            id: 'procurement-po-audit',
            tier: 'secondary',
            enabled: true,
            practice: 'doc-fintech',
            code: '02D · PROCUREMENT & 3PL',
            badge: 'svc-arima-forecast',
            title: 'PO Variance, Landed Cost & Freight Audits',
            bestFor: 'Distributors, manufacturers, importers & 3PL logistics teams',
            outcome: 'Catch supplier unit-price drift, landed-cost errors, missed volume rebates, and carrier surcharge overbilling before invoices clear accounts payable.',
            tagline: 'Deterministic Python reconciliation cross-checking purchase orders, vendor bills, freight splits, BOL timestamps, and rebate tiers with dispute-ready evidence.',
            sla: 'Line-Item Math Verified',
            timeline: '1–2 Weeks',
            priceINR: '₹45,000–₹1,60,000 · Scoped',
            priceUSD: '$900–$2,400 · Scoped',
            entryTier: '$900–$2,400 · Scoped',
            bottleneck: 'Small unit-price hikes, missed distributor rebates, and carrier detention/reweigh surcharges quietly drain 3–8% of gross margin every month.',
            architecture: 'Layout-aware PDF parsing paired with exact Pandas/SQL line-item diffing against contracted rate tables and timestamp logs.',
            flow: ['POs + Carrier / Vendor Bills', 'Deterministic Rate Diff', 'Dispute Packet + ERP CSV'],
            deliverables: [
                'PO vs. vendor invoice unit-price & quantity variance engine',
                'Landed-cost, freight-split & tiered rebate calculator',
                'Carrier surcharge, reweigh & detention dispute builder',
                'ERP-ready CSV/Excel export & exception review queue'
            ],
            antiPatterns: [
                'Never lets LLMs calculate unit costs, freight splits, or rebate math'
            ],
            stack: ['Python', 'Pandas', 'PostgreSQL', 'PDF Extraction', 'Power BI'],
            proof: { name: 'Vinayak Logistics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: 'Full Production Build',
            trackLabel: 'PO Variance, Landed Cost & Freight Audit'
        },

        // ────────────────────── 03 · CITED AI, KNOWLEDGE & APIS (4) ──────────────────────
        {
            id: 'rag-microservices',
            tier: 'core',
            enabled: true,
            practice: 'rag-knowledge',
            code: 'CORE 03 · MOST REQUESTED',
            badge: 'svc-rag-search',
            title: 'Cited Knowledge Search & Proposal Automation',
            bestFor: 'B2B sales, bid/RFP teams & compliance-heavy ops',
            outcome: 'Answer complex RFPs and internal policy queries with page-cited proof in under a second instead of hunting through folders or risking hallucinated drafts.',
            tagline: 'Lean FastAPI semantic search (<30ms local index lookup) with strict source anchors, stale-answer expiry flags, and automated accuracy regression tests.',
            sla: '<30ms Local Lookup',
            timeline: '5–7 Day Sprint',
            priceINR: '₹60,000–₹1,45,000 · Fixed Sprint',
            priceUSD: '$750–$1,800 · Fixed Sprint',
            entryTier: '$750–$1,800 · Sprint',
            bottleneck: 'Keyword search misses paraphrased RFP questions while heavy agent frameworks add 2–4s latency and recycle expired approved answers.',
            architecture: 'Direct vector search (<30ms local math; ~500–1200ms end-to-end with external AI APIs) paired with strict document-anchor citations and expiry metadata checks.',
            flow: ['RFPs / Manuals / SOPs', 'Vector Search + Freshness Gate', 'Page-Cited Review Draft'],
            deliverables: [
                'Containerized FastAPI search & bid-drafting API',
                'Clickable source & page citations on every answer',
                'Stale-answer expiry & coverage-gap flags',
                'Automated retrieval accuracy evaluation test suite'
            ],
            antiPatterns: [
                'AI never fabricates citations missing from approved source docs',
                'Zero multi-step wrapper bloat where one fast lookup works'
            ],
            stack: ['Python', 'FastAPI', 'Vector Search', 'Docker', 'Pytest'],
            proof: { name: 'Semantic Search Benchmark', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Cited Knowledge Search & Proposal Automation'
        },
        {
            id: 'private-company-knowledge-base',
            tier: 'secondary',
            enabled: true,
            practice: 'rag-knowledge',
            code: '03B · INTERNAL AI BRAIN',
            badge: 'res-rls-policy',
            title: 'Private Company AI Knowledge Base (SOP Q&A)',
            bestFor: 'CA/law firms, hospitals, logistics, NGOs & multi-branch coaching',
            outcome: 'Your staff ask questions on WhatsApp or a private web app and get instant, cited answers strictly from your 500+ internal SOPs, PDFs, and policy manuals.',
            tagline: 'Role-scoped private document assistant hosted on your own cloud — zero model training on client data, document permissions, and full audit history.',
            sla: 'Zero Data Training',
            timeline: '1–3 Weeks',
            priceINR: '₹20,000–₹75,000 setup + ₹3,000–₹10,000/mo',
            priceUSD: '$350–$1,200 setup + $60–$160/mo',
            entryTier: '₹20K–₹75K + Hosting',
            bottleneck: 'New hires and branch staff constantly ping senior partners for rules buried in scattered PDFs, Google Drives, and old WhatsApp messages.',
            architecture: 'Azure Blob / S3 private ingestion → incremental chunking + metadata tags → PostgreSQL pgvector / Cosmos DB with role filtering → WhatsApp or web Q&A UI with exact citations.',
            flow: ['500+ Internal PDFs & SOPs', 'Private Index + Role Guard', 'Cited Team Q&A Portal'],
            deliverables: [
                'Bulk PDF/DOCX/XLSX ingestion & auto-reindexing pipeline',
                'Private web chat + optional WhatsApp staff Q&A bot',
                'Role-based access control (HR/Finance/Ops separation)',
                'Strict citation mode (“Not found in docs” instead of guessing)',
                'Source upload admin guide & backup setup'
            ],
            antiPatterns: [
                'Never mixes confidential HR/finance docs into general staff answers',
                'Never sends private archives to public training pipelines'
            ],
            stack: ['Azure Blob', 'PostgreSQL pgvector', 'FastAPI', 'WhatsApp', 'Docker'],
            proof: { name: 'Security & NDA Posture', url: 'security.html' },
            trackOption: 'Full Production Build',
            trackLabel: 'Private Company AI Knowledge Base (SOP Q&A)'
        },
        {
            id: 'micro-saas-utility-apis',
            tier: 'secondary',
            enabled: true,
            practice: 'rag-knowledge',
            code: '03C · API ENGINEERING',
            badge: 'sys-fintura',
            title: 'Micro-SaaS “Boring Pain” APIs (Global USD)',
            bestFor: 'Indie founders, dev teams & SaaS builders',
            outcome: 'Turn one high-pain manual utility — invoice PDF-to-JSON, Hindi caption alignment, or contract clause extraction — into a monetizable, usage-billed REST API.',
            tagline: 'Low-cost serverless APIs on Azure Functions / FastAPI with API-key metering, rate limits, clean OpenAPI docs, and Stripe/Razorpay billing hooks.',
            sla: 'High-Margin Serverless',
            timeline: '1–2 Weeks',
            priceINR: '₹25,000–₹90,000 build · API plans ₹500–₹3K/mo',
            priceUSD: '$350–$1,200 build · $9–$49/mo SaaS',
            entryTier: 'From ₹25K / $350',
            bottleneck: 'Great automation scripts stay trapped on laptops instead of becoming clean, metered endpoints that developers pay monthly subscriptions for.',
            architecture: 'Serverless Azure Functions / containerized FastAPI behind OpenAPI schema validation, usage metering table, rate limiting, and webhook-driven Stripe/Razorpay tiers.',
            flow: ['Client API Request', 'Metered Auth + Fast Engine', 'Structured JSON / Excel'],
            deliverables: [
                'Production REST API with strict Pydantic request/response schemas',
                'API key issuing, usage metering & per-tier rate limits',
                'Interactive Swagger/OpenAPI docs & RapidAPI listing pack',
                'Stripe / Razorpay subscription webhook integration',
                'Automated smoke tests & low-cost serverless deploy script'
            ],
            antiPatterns: [
                'Never ships unmetered AI-backed endpoints vulnerable to runaway bills'
            ],
            stack: ['Azure Functions', 'FastAPI', 'Cosmos DB', 'OpenAPI', 'Razorpay / Stripe'],
            proof: { name: 'Gita AI API Repo', url: 'https://github.com/anuragpareek016/gita-ai-api' },
            trackOption: 'Full Production Build',
            trackLabel: 'Micro-SaaS Utility API Build'
        },
        {
            id: 'proposal-rfp-pitch-deck-studio',
            tier: 'secondary',
            enabled: true,
            practice: 'rag-knowledge',
            code: '03D · B2B DELIVERABLES',
            badge: 'tier-audit',
            title: 'RFP, Proposal & Executive Pitch Deck Studio',
            bestFor: 'Agencies, consultants, contractors & seed-stage startups',
            outcome: 'Turn messy client briefs, RFP PDFs, or voice notes into board-ready Word proposals, Excel budgets/BOQs, and executive PowerPoint decks in 24–48 hours.',
            tagline: 'Structured, formula-verified `.docx`, `.xlsx`, and `.pptx` deliverable packs crafted with consistent visual branding, Pyramid answer-first narrative, and risk checklists.',
            sla: '24–48 Hr Turnaround',
            timeline: '1–3 Days',
            priceINR: '₹5,000–₹30,000 / pack',
            priceUSD: '$99–$499 / pack',
            entryTier: '₹5K–₹30K / pack',
            bottleneck: 'Founders and sales leads delay sending quotes for days while struggling with broken Excel pricing tables, ugly Word formatting, and unfocused pitch slides.',
            architecture: 'Voice/brief extraction → scope & assumption matrix → live-formula Excel BOQ/budget → branded Word proposal + executive PPTX deck.',
            flow: ['Voice Note / RFP PDF', 'Structured Scope + Formulas', '.docx + .xlsx + .pptx Pack'],
            deliverables: [
                'Branded editable Word proposal / RFP response (.docx)',
                'Live-formula budget, BOQ or financial projection sheet (.xlsx)',
                'Answer-first executive pitch / client deck (.pptx)',
                'PDF export ready for email/WhatsApp submission',
                '1 fast revision cycle included'
            ],
            antiPatterns: [
                'Never ships hardcoded spreadsheet totals without live audit formulas',
                'Never invents unverified client metrics or fake case studies'
            ],
            stack: ['Word (.docx)', 'Excel (.xlsx)', 'PowerPoint (.pptx)', 'PDF', 'Brand Systems'],
            proof: { name: 'Studio Process', url: 'process.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'RFP, Proposal & Pitch Deck Pack'
        },

        // ────────────────────── 04 · VIDEO, INDIC VOICE & 3D AI (4) ──────────────────────
        {
            id: 'dual-language-video-factory',
            tier: 'core',
            enabled: true,
            practice: 'media-voice',
            code: 'CORE 04 · CREATOR & BRAND STUDIO',
            badge: 'sys-flipbook-3d',
            title: 'Dual-Language Documentary & Video Factory',
            bestFor: 'YouTube channels, tech/finance brands & media startups',
            outcome: 'Turn one researched script into high-craft English AND Hindi/Indic documentary videos or Shorts — engineered for retention, not generic AI slideshow spam.',
            tagline: 'End-to-end production pipeline combining researched scripting, neural narration, photorealistic 2K/4K plates, animated overlays, and broadcast loudness mastering.',
            sla: '-14 LUFS · Broadcast Ready',
            timeline: '2–3 High-Craft Videos / Wk',
            priceINR: '₹15,000–₹45,000/video · Retainer plans',
            priceUSD: '$250–$900/video · Retainer plans',
            entryTier: 'From ₹15K / $250',
            bottleneck: 'Producing cinema-grade explainers in both English (higher RPM) and Hindi/Indic (massive reach) normally takes separate writers, voice actors, and editors.',
            architecture: 'Azure job queue + researched script pipeline → Hindi/Indic TTS (Modal GPU) & English voice → 3D/vector animated plates → FFmpeg mux & -14 LUFS mastering.',
            flow: ['Researched Script', 'Dual Voice + 3D/Motion Plates', 'EN + HI Mastered MP4s'],
            deliverables: [
                'Original research-backed script + visual style preview approval',
                'English & Hindi/Indic mastered voice tracks (-14.0 LUFS)',
                'Custom motion overlays, animated captions & safe-zone layout (9:16 / 16:9)',
                'Final verified MP4 exports + thumbnail concept + metadata pack'
            ],
            antiPatterns: [
                'Zero low-effort daily spam templates that hurt channel reach',
                'Zero visual renders started before style preview signoff'
            ],
            stack: ['Blender', 'FFmpeg', 'HyperFrames', 'Indic TTS (Modal)', 'Kaggle 4K'],
            proof: { name: 'OpenFrontier Studio', url: 'systems.html' },
            trackOption: 'Full Production Build',
            trackLabel: 'Dual-Language Documentary & Video Factory'
        },
        {
            id: 'regional-indic-voice-studio',
            tier: 'secondary',
            enabled: true,
            practice: 'media-voice',
            code: '04B · INDIC SPEECH & TTS',
            badge: 'pillar-ai',
            title: 'Regional & Indic Voice AI Studio',
            bestFor: 'D2C brands, edtechs, YouTube creators & NE/pan-India businesses',
            outcome: 'Natural, idiomatic Hindi, Hinglish, Assamese, and Bengali voiceovers, channel dubs, and crisp IVR audio delivered fast at a fraction of studio booth costs.',
            tagline: 'Human-reviewed regional phrasing + native 48 kHz neural speech synthesis, Broadcast EQ, and RMS sidechain music ducking (-14 LUFS / -1.0 dBTP).',
            sla: '48 kHz · Clean Hindi/Indic',
            timeline: '24–72 Hrs',
            priceINR: '₹1,000–₹15,000/project · ₹3,000–₹12,000/mo',
            priceUSD: '$25–$250/project · $60–$200/mo',
            entryTier: 'From ₹1,000 / $25',
            bottleneck: 'Literal machine-translated Hindi sounds robotic and awkward, ruining trust in ads, courses, and IVR greetings.',
            architecture: 'Natural spoken script adaptation (consistent nukta/Devanagari proofing) → native neural TTS on GPU → Broadcast EQ + music ducking + verified WAV/MP3 stems.',
            flow: ['Script / Source Video', 'Natural Adaptation + Neural TTS', 'Broadcast-Mastered Audio'],
            deliverables: [
                'Localized natural spoken script (proofread Devanagari/regional orthography)',
                'Studio-quality 48 kHz WAV & MP3 mastered voiceover',
                'Optional EN → HI / AS / BN course or YouTube dubbing sync',
                'Clean background music bed ducked automatically (-11.5 dB RMS)',
                'Timestamped SRT/VTT subtitle pack'
            ],
            antiPatterns: [
                'Never uses robotic literal translations or harsh sped-up playback',
                'Never clones any person’s voice without explicit written consent'
            ],
            stack: ['VoxCPM2 / Neural TTS', 'Modal GPU', 'FFmpeg Mastering', 'Whisper SRT'],
            proof: { name: 'About OpenFrontier Labs', url: 'about.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Regional & Indic Voice AI Studio'
        },
        {
            id: '3d-product-explainer-xray-ads',
            tier: 'secondary',
            enabled: true,
            practice: 'media-voice',
            code: '04C · 3D AI & BLENDER',
            badge: 'svc-yolo-edge',
            title: '3D Product Explainer & X-Ray Ad Studio',
            bestFor: 'Hardware makers, SaaS startups, medical/edtech & builders',
            outcome: 'Show how your product works from the inside out using photorealistic 3D cutaways, exploded views, and X-ray animations that stop scrollers instantly.',
            tagline: 'Blender Cycles 3D rendering combined with sharp technical callouts, sound design, and voiceover in 16:9 or 9:16 vertical ad formats.',
            sla: '2K / 4K Cinema Renders',
            timeline: '4–10 Days',
            priceINR: '₹8,000–₹50,000 / video',
            priceUSD: '$300–$1,500 / video',
            entryTier: '₹8K–₹50K / $300+',
            bottleneck: 'Physical product shoots cost lakhs and still cannot show internal electronics, airflow, mechanics, or SaaS architecture clearly.',
            architecture: 'Storyboard + still frame approval → Blender Cycles 3D modeling & cutaway lighting (offloaded to GPU cloud) → motion callouts + broadcast sound mix.',
            flow: ['Product Specs / Brief', '3D Cutaway + Still Approval', '4K Rendered Ad MP4'],
            deliverables: [
                'Pre-production storyboard & individual style-frame PNGs for approval',
                '3D cutaway / exploded-view / X-ray animated video (15s–90s)',
                'Crisp vector callout labels, SFX & mastered VO (EN or HI)',
                'Both 9:16 (Reels/Shorts) & 16:9 (YouTube/Site) deliverables'
            ],
            antiPatterns: [
                'Never renders full animation before client approves individual still frames'
            ],
            stack: ['Blender Cycles', 'Kaggle 4K GPU', 'HyperFrames', 'FFmpeg', 'Sound Design'],
            proof: { name: 'Studio Craft', url: 'systems.html' },
            trackOption: 'Full Production Build',
            trackLabel: '3D Product Explainer & X-Ray Ad'
        },
        {
            id: 'long-video-shorts-repurposing',
            tier: 'secondary',
            enabled: true,
            practice: 'media-voice',
            code: '04D · CONTENT PIPELINE',
            badge: 'rag-latency',
            title: 'Long-Video / Podcast → Viral Shorts Engine',
            bestFor: 'Founders, doctors, coaches, podcasters & finance creators',
            outcome: 'Send 1 raw YouTube video or podcast a week — receive 10–15 punchy, hook-first Shorts, Reels, and LinkedIn clips ready to post.',
            tagline: 'Automated transcription, high-retention clip selection, dynamic bilingual captions, 9:16 safe-zone framing, and thumbnail frames.',
            sla: '10–15 Clips / Week',
            timeline: 'Monthly Retainer',
            priceINR: '₹8,000–₹25,000 / month',
            priceUSD: '$180–$550 / month',
            entryTier: '₹8K–₹25K / mo',
            bottleneck: 'Great 45-minute podcasts and webinars die after one upload because manual clipping, captioning, and re-framing eats 12+ hours every week.',
            architecture: 'Upload link/drive → Whisper transcription → hook/insight scoring → 9:16 reframing + branded animated captions + loudness normalization.',
            flow: ['1 Long Video / Podcast', 'Clip Pick + Animated Captions', '10–15 Ready Vertical Clips'],
            deliverables: [
                '10–15 vertical Shorts/Reels/LinkedIn clips per week (or 40–60/mo)',
                'Animated branded captions (English, Hindi or Hinglish)',
                'Safe-zone cleared framing for YouTube Shorts & Instagram Reels',
                'Suggested hook titles, descriptions & thumbnail stills',
                'Delivery via organized cloud folder'
            ],
            antiPatterns: [
                'No random mid-sentence auto-crops or covered-up subtitle safe zones'
            ],
            stack: ['Whisper', 'FFmpeg', 'HyperFrames', 'Azure Blob Queue'],
            proof: { name: 'OpenFrontier Studio', url: 'systems.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Podcast → Viral Shorts Repurposing Engine'
        },

        // ────────────────────── 05 · MARKET INTEL, LEADS & GROWTH (4) ──────────────────────
        {
            id: 'b2b-tender-price-lead-alerts',
            tier: 'secondary',
            enabled: true,
            practice: 'growth-intel',
            code: '05A · REAL-TIME ALERTS',
            badge: 'sys-telegram-bot',
            title: 'B2B Tender, Price & Lead Alert Engine',
            bestFor: 'Contractors, exporters, agencies, suppliers & resellers',
            outcome: 'Catch high-value public tenders, buyer RFQs, or market listings within minutes of posting — filtered by your exact keywords, city, and budget.',
            tagline: '24/7 monitoring across authorized public feeds and portals with AI relevance scoring, PDF brief summaries, and instant Telegram, WhatsApp, or Email alerts.',
            sla: '24/7 Automated Alerts',
            timeline: '4–7 Days',
            priceINR: '₹999–₹4,999/mo · Custom ₹15K setup',
            priceUSD: '$29–$149/mo · Custom $250 setup',
            entryTier: '₹999–₹4,999 / mo',
            bottleneck: 'Checking dozens of public portals daily wastes hours — and discovering one relevant tender 2 days late loses the entire contract.',
            architecture: 'Scheduled cloud workers polling authorized public portals/feeds → keyword + eligibility filter → AI 4-bullet summary → instant deduped alert bot.',
            flow: ['Public Portals & Feeds', 'Keyword Filter + AI Digest', 'Instant Telegram / WA Alert'],
            deliverables: [
                '24/7 cloud monitor watching your chosen public sources',
                'Exact keyword, location, value & deadline filtering',
                'AI summary of bid eligibility & key dates',
                'Instant deduplicated alerts on Telegram, WhatsApp or Email',
                'Weekly searchable Excel/CSV archive'
            ],
            antiPatterns: [
                'Strictly authorized public feeds — zero CAPTCHA bypassing or private scraping',
                'Deduplicates alerts so your phone is never spammed with repeats'
            ],
            stack: ['Azure Free VM', 'Python', 'Cron / Queue', 'Telegram / WA Bot', 'DuckDB'],
            proof: { name: 'Telegram Automation Systems', url: 'systems.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'B2B Tender, Price & Lead Alert Engine'
        },
        {
            id: 'public-filings-research-terminal',
            tier: 'secondary',
            enabled: true,
            practice: 'growth-intel',
            code: '05B · FINANCE RESEARCH',
            badge: 'svc-powerbi-dax',
            title: 'Public Filings & Earnings Research Terminal',
            bestFor: 'Investors, analysts, finance creators & research desks',
            outcome: 'Turn 40-page quarterly result PDFs and exchange announcements into crisp 5-bullet financial snapshots with YoY/QoQ margin, debt, and red-flag deltas.',
            tagline: 'Automated data aggregation & document summarization over public NSE/BSE/SEC filings (strictly research tooling — zero buy/sell stock advice).',
            sla: 'Data-Only · SEBI Safe',
            timeline: '1–2 Weeks',
            priceINR: '₹299–₹999/mo SaaS · Custom ₹35K+',
            priceUSD: '$19–$79/mo SaaS · Custom $450+',
            entryTier: 'From ₹299/mo',
            bottleneck: 'Analysts and finance creators drown in hundreds of quarterly PDFs, press releases, and concall transcripts every earnings season.',
            architecture: 'Azure Functions timer pulling public announcements → deterministic table extractor for revenue/EBITDA/debt ratios → cited summary cards & Telegram digest.',
            flow: ['Public Filings & PDFs', 'Ratio Extraction + Diff', 'Research Card / Digest'],
            deliverables: [
                'Watchlist monitor for public exchange announcements & result PDFs',
                'Automated YoY/QoQ revenue, margin, EPS & debt delta tables',
                '5-bullet red-flag & order-win summary with source links',
                'Daily Telegram/Email research digest or web dashboard',
                'Clear educational / non-advisory compliance disclaimer'
            ],
            antiPatterns: [
                'Zero buy/sell tips, price targets, or unregistered investment advice (SEBI safe)',
                'Never guesses missing financial ratios outside the filed PDF'
            ],
            stack: ['Azure Functions', 'Python', 'PDF Extraction', 'Cosmos DB', 'Charts'],
            proof: { name: 'Fintura Benchmarks', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: 'Full Production Build',
            trackLabel: 'Public Filings & Earnings Research Terminal'
        },
        {
            id: 'd2c-competitor-review-radar',
            tier: 'secondary',
            enabled: true,
            practice: 'growth-intel',
            code: '05C · D2C INTELLIGENCE',
            badge: 'res-leakage-guard',
            title: 'D2C Competitor Price, Stockout & Review Radar',
            bestFor: 'E-commerce brands, Amazon private-label sellers & distributors',
            outcome: 'Spot competitor price drops, out-of-stock windows, and top customer complaints in real time so you can win the Buy Box and build better SKUs.',
            tagline: 'Automated weekly executive report + instant Telegram alerts mining public storefront prices, availability, and recurring 1–2 star review pain points.',
            sla: 'Weekly Excel + Alerts',
            timeline: '4–7 Days',
            priceINR: '₹3,000–₹12,000 / month',
            priceUSD: '$79–$299 / month',
            entryTier: '₹3K–₹12K / mo',
            bottleneck: 'Brands adjust pricing blindly and miss easy ad opportunities when a rival goes out of stock or suffers a spike in bad reviews.',
            architecture: 'Scheduled collector over public product feeds → historical price/stock tracker → AI clustering of 1–3 star feedback themes → Excel & Telegram digest.',
            flow: ['Public SKU Listings', 'Price Diff + Complaint Mining', 'Weekly .xlsx + Alerts'],
            deliverables: [
                'Tracking for up to 25–150 competitor SKUs',
                'Instant Telegram/Email alerts on price cuts & stockouts',
                'AI-clustered 1-star complaint & feature-gap Excel report',
                'Weekly trend chart comparing price bands & ratings'
            ],
            antiPatterns: [
                'Uses public/authorized pages only — no bypassing anti-bot gates'
            ],
            stack: ['Python', 'DuckDB', 'Azure Worker', 'GenOffice .xlsx', 'Telegram'],
            proof: { name: 'Data & BI Systems', url: 'systems.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'D2C Competitor Price & Review Radar'
        },
        {
            id: 'founder-linkedin-content-engine',
            tier: 'secondary',
            enabled: true,
            practice: 'growth-intel',
            code: '05D · B2B PIPELINE',
            badge: 'abt-direct-commit',
            title: 'Founder LinkedIn Content & Outbound Signal Engine',
            bestFor: 'SaaS founders, CEOs, agency owners & B2B consultants',
            outcome: 'Spend 10 minutes recording a weekly voice note — get 5 sharp LinkedIn posts, visual carousels, and warm DM drafts tied to real buying signals.',
            tagline: 'Voice-to-content repurposing paired with public company hiring/launch signal tracking (no robotic spam bots or fake engagement rings).',
            sla: '5 Posts + Carousels / Wk',
            timeline: 'Monthly Retainer',
            priceINR: '₹10,000–₹35,000 / month',
            priceUSD: '$300–$1,000 / month',
            entryTier: '₹10K–₹35K / $300+',
            bottleneck: 'Founders know LinkedIn drives high-ticket inbound leads, yet never find time to write consistently or research qualified prospects.',
            architecture: 'Weekly voice note → Whisper transcription → founder-voice post drafts + slide carousels → public signal shortlist → human-approved outreach queue.',
            flow: ['10-Min Voice Note', 'Posts + Carousel Slides', 'Review Queue + Signals'],
            deliverables: [
                '5 founder-voice LinkedIn posts every week (no AI-cliché fluff)',
                '1–2 branded visual carousel decks (.pptx / PDF) per week',
                'Weekly shortlist of public hiring/funding/launch buying signals',
                'Personalized human-review DM & email opener drafts'
            ],
            antiPatterns: [
                'Zero automated spam blasting or fake bot comments',
                'Zero made-up claims or fabricated client wins'
            ],
            stack: ['Whisper', 'GenOffice Slides', 'Azure Scheduler', 'Signal Tracker'],
            proof: { name: 'Studio Profile', url: 'about.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Founder LinkedIn Content & Signal Engine'
        },

        // ────────────────────── 06 · DATA, APPS, SECURITY & EDUCATION (5) ──────────────────────
        {
            id: 'powerbi-forecasting-suite',
            tier: 'core',
            enabled: true,
            practice: 'data-engineering',
            code: 'CORE 05 · ANALYTICS & BI',
            badge: 'sys-vinayak-bi',
            title: 'SQL Tuning, Demand Forecasting & Executive BI',
            bestFor: 'Operations, logistics, retail & SaaS leadership teams',
            outcome: 'Weekly dashboards refresh in seconds from clean, indexed PostgreSQL views instead of crashing spreadsheets or returning conflicting KPI formulas.',
            tagline: 'Indexed SQL reporting models, leak-free chronological demand forecasting, KPI audits, and automated Power BI / Tableau executive suites.',
            sla: '50K+ Rows Benchmarked',
            timeline: '4–7 Day Sprint',
            priceINR: '₹60,000–₹1,45,000 · Fixed Sprint',
            priceUSD: '$750–$1,800 · Fixed Sprint',
            entryTier: '$750–$1,800 · Sprint',
            bottleneck: 'Spreadsheets break past tens of thousands of rows, static averages miss seasonality, and unindexed SQL views stall refreshes and inflate cloud bills.',
            architecture: 'Indexed PostgreSQL reporting tables with strict chronological backtesting (no future leakage) feeding live Power BI or Tableau executive workbooks — proved on 50K+ logistics rows (+25% allocation accuracy).',
            flow: ['Operational DB / CSVs', 'Indexed SQL + Forecasting', 'Live Power BI / Tableau'],
            deliverables: [
                'Clean, indexed PostgreSQL reporting views & migration SQL',
                'Power BI or Tableau executive dashboard workbook',
                'Leak-free chronological forecast accuracy backtest',
                'KPI consistency audit & scheduled refresh setup'
            ],
            antiPatterns: [
                'Never leaks future dates into historical backtest validation',
                'Never runs heavy dashboard visuals over unindexed tables'
            ],
            stack: ['PostgreSQL', 'Power BI', 'Tableau', 'Forecasting', 'Pandas'],
            proof: { name: 'Vinayak Analytics Case', url: 'systems.html#case-vinayak-forecasting' },
            trackOption: 'Power BI / SQL Analytics Suite',
            trackLabel: 'SQL Tuning, Demand Forecasting & Executive BI'
        },
        {
            id: 'postgres-rls-rescue',
            tier: 'secondary',
            enabled: true,
            practice: 'data-engineering',
            code: '06B · SECURITY & COST CUT',
            badge: 'svc-rls-vault',
            title: 'PostgreSQL Multi-Tenant Isolation & AI Rescue',
            bestFor: 'SaaS startups & teams with slow, costly, or risky AI MVPs',
            outcome: 'Lock customer isolation inside PostgreSQL itself and slash runaway LLM token bills by moving deterministic logic back into fast Python and SQL.',
            tagline: 'Database-enforced Row-Level Security (RLS), automated cross-tenant leak tests, SQL query profiling, and lean Python refactoring.',
            sla: 'DB Lock + Cost Cut',
            timeline: '3–7 Day Sprint',
            priceINR: '₹60,000–₹1,45,000 · Fixed Sprint',
            priceUSD: '$750–$1,800 · Fixed Sprint',
            entryTier: '$750–$1,800 · Sprint',
            bottleneck: 'One missed app-layer WHERE clause exposes another tenant’s records, while bloated LLM loops burn API budget on simple math and formatting.',
            architecture: 'Enforce per-tenant policies directly inside PostgreSQL for every session, verify with automated cross-tenant leak tests, and replace slow LLM glue with deterministic code.',
            flow: ['Auth Session / Slow AI', 'RLS Lock + Cost Profiling', 'Tested Fast Backend'],
            deliverables: [
                'PostgreSQL RLS security policies & rollback-safe migrations',
                'Automated cross-tenant leak regression test suite',
                'AI token & latency refactor into fast Python handlers',
                'Before/after SQL query & API cost benchmark report'
            ],
            antiPatterns: [
                'Never relies solely on app-layer filters for multi-tenant isolation'
            ],
            stack: ['PostgreSQL RLS', 'FastAPI', 'SQLAlchemy', 'Query Tuning', 'Pytest'],
            proof: { name: 'Fintura Security Policy', url: 'https://github.com/anuragpareek016/fintura' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'PostgreSQL RLS & AI Cost Rescue'
        },
        {
            id: 'prelaunch-security-exposure-audit',
            tier: 'secondary',
            enabled: true,
            practice: 'data-engineering',
            code: '06C · APPSEC AUDIT',
            badge: 'sys-mac-soc',
            title: 'Pre-Launch App & API Security Exposure Audit',
            bestFor: 'Indie founders, agencies, D2C apps & SMB web launches',
            outcome: 'Find leaked API keys inside APKs/JS bundles, vulnerable dependencies, exposed endpoints, and missing security headers BEFORE real attackers do.',
            tagline: 'Authorized-only static, dependency, and exposure testing using professional tooling — delivered as a clear severity-ranked PDF + fix checklist & re-test.',
            sla: 'Written Authorization Only',
            timeline: '2–5 Days',
            priceINR: '₹5,000–₹25,000 / audit',
            priceUSD: '$150–$600 / audit',
            entryTier: '₹5K–₹25K / $150+',
            bottleneck: 'Fast AI-built prototypes routinely ship hardcoded secrets, outdated CVEs, open debug routes, and weak CORS/TLS headers straight to production.',
            architecture: 'Static APK/web bundle inspection + dependency lockfile CVE scan + header/TLS/endpoint exposure checks → prioritized remediation report + optional verification re-test.',
            flow: ['Authorized App / Repo', 'Bundle, CVE & Endpoint Audit', 'Fix Checklist PDF + Re-Test'],
            deliverables: [
                'Hardcoded secret & exposed key scan (APK, JS bundle, repo)',
                'Dependency CVE & supply-chain risk report (lockfile matched)',
                'Security headers, TLS, CORS & exposed-endpoint review',
                'Executive severity-ranked remediation PDF + developer fix snippets',
                '1 post-fix verification re-test included'
            ],
            antiPatterns: [
                'Strictly authorized targets with written permission only',
                'No destructive stress attacks or unauthorized data exfiltration'
            ],
            stack: ['REA', 'jadx', 'trivy', 'nuclei', 'httpx', 'PDF Report'],
            proof: { name: 'Security Posture', url: 'security.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Pre-Launch App & API Security Audit'
        },
        {
            id: 'custom-android-field-apps',
            tier: 'secondary',
            enabled: true,
            practice: 'data-engineering',
            code: '06D · MOBILE APPS',
            badge: 'service-android',
            title: 'Custom Android Field-Staff & SMB Utility Apps',
            bestFor: 'Distributors, warehouses, clinics, field reps & school transport',
            outcome: 'Replace messy WhatsApp photo threads and paper registers with a fast, offline-first Android app that syncs bill photos, QR scans, and attendance straight to Excel or Postgres.',
            tagline: 'Native Jetpack Compose Android apps designed for low-bandwidth field conditions with dark minimalist UX, background sync, and clean admin reporting.',
            sla: 'Offline-First Sync',
            timeline: '2–4 Weeks',
            priceINR: '₹15,000–₹60,000 build + ₹1,500–₹5,000/mo',
            priceUSD: '$300–$1,200 build + $35–$100/mo',
            entryTier: '₹15K–₹60K + Support',
            bottleneck: 'Field teams lose orders, receipts, and dispatch logs over spotty mobile data while generic ERP mobile apps feel bloated and hard to train staff on.',
            architecture: 'Native Kotlin / Jetpack Compose client with local offline queue → REST API sync → Azure Postgres / Google Sheets export + optional admin dashboard.',
            flow: ['Field Photo / QR Scan', 'Offline Local Queue', 'Cloud DB / Excel Sync'],
            deliverables: [
                'Clean native Android APK (Play Store / private APK ready)',
                'Offline-first capture queue (bill photos, QR/barcode, GPS/timestamps)',
                'Backend sync API + Google Sheets or PostgreSQL database',
                'Simple admin export view + staff quick-start guide',
                'Optional maintenance & hosting support retainer'
            ],
            antiPatterns: [
                'Never drops captured entries when field internet disconnects'
            ],
            stack: ['Kotlin', 'Jetpack Compose', 'Android', 'FastAPI', 'Azure Postgres'],
            proof: { name: 'Logistics Vision AI', url: 'https://github.com/anuragpareek016/Logistics-Vision-AI' },
            trackOption: 'Full Production Build',
            trackLabel: 'Custom Android Field-Staff App'
        },
        {
            id: 'hr-resume-campus-automation',
            tier: 'secondary',
            enabled: true,
            practice: 'data-engineering',
            code: '06E · HR & EDUCATION PACK',
            badge: 'pillar-edge',
            title: 'HR Screening & Coaching / Campus Automation Pack',
            bestFor: 'Startups, HR agencies, coaching institutes & colleges',
            outcome: 'Cut manual screening and content prep by 80% — score 200 resumes in minutes OR turn classroom lectures into notes, quizzes, regional reels, and fee reminders.',
            tagline: 'Two ready-to-deploy workflow packs: (A) rubric-ranked HR shortlist + STAR interview packs, and (B) institute lecture-to-notes, quizzes & WhatsApp reminder automation.',
            sla: 'Fast Turnkey Pack',
            timeline: '3–7 Days',
            priceINR: '₹1,500–₹4,000/role · ₹5,000–₹25,000/mo',
            priceUSD: '$49–$120/role · $120–$450/mo',
            entryTier: 'From ₹1,500 / role',
            bottleneck: 'HR teams manually skim hundreds of inconsistent PDFs per role while coaching institutes repeat the same notes, quizzes, and fee follow-up chores every batch.',
            architecture: 'Batch PDF/DOCX/audio parser → structured rubric/syllabus mapping → formatted Excel shortlists, Word test papers with answer keys, and automated WhatsApp reminders.',
            flow: ['Resumes / Lectures', 'Rubric + Content Engine', 'Shortlist / Notes / Reminders'],
            deliverables: [
                'HR Pack: JD-matched Excel ranking, skill-gap flags & interview script (.docx)',
                'Campus Pack: Lecture → notes, quizzes with answer keys & regional explainer audio',
                'Optional fee & attendance WhatsApp reminder workflow',
                'Student resume-polishing portal & batch admin sheet'
            ],
            antiPatterns: [
                'Always keeps final hiring decisions human-reviewed with transparent rubric scores'
            ],
            stack: ['Python', 'Whisper', 'GenOffice Docs', 'Azure App Service', 'WhatsApp'],
            proof: { name: 'Studio Process', url: 'process.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'HR Screening & Campus Automation Pack'
        }
    ];

    const FIT_MATRIX = [
        {
            tier: '01 · Free 20-Min Scope Call / Direct Message',
            bestFor: 'Picking the right service, reviewing your manual workflow, or getting a fixed quote before spending ₹1',
            timeline: '20 Min / <24h Reply',
            entry: 'Free · No Obligation',
            artifacts: 'Direct feasibility review via WhatsApp or Email, honest advice & exact fixed-price quote within 48 hours'
        },
        {
            tier: '02 · Quick Asset / Per-Doc / Monthly Retainer',
            bestFor: 'Voiceovers, contract risk checks, pitch decks, Tender alerts, D2C radar, Shorts engine, or Tally copilot',
            timeline: '24 Hrs – 7 Days',
            entry: '₹499 – ₹35,000 (or $15 – $550)',
            artifacts: 'Ready-to-use deliverables (.xlsx/.docx/.pptx/MP4/WAV/bot) plus optional ongoing monitoring & updates'
        },
        {
            tier: '03 · Focused Engineering Sprint',
            bestFor: 'Bank PDF engines, cited RFP search, BI/SQL tuning, PostgreSQL RLS rescue, security audits, or micro-SaaS APIs',
            timeline: '3–7 Days',
            entry: '₹60K–₹1.45L ($750–$1,800)',
            artifacts: 'Production code in your Git repo, Docker setup, automated tests, measured speedup & Loom walkthrough'
        },
        {
            tier: '04 · Full Production & Custom Build',
            bestFor: 'Custom Android apps, private team AI knowledge bases, multi-workflow n8n/MCP stacks, or 3D/video systems',
            timeline: '2–4 Weeks',
            entry: 'Milestone-Based · 100% IP',
            artifacts: 'End-to-end deployed system, security guardrails, team training, documentation & post-launch support'
        }
    ];

    window.OFLServicesCatalog = {
        STUDIO_CONTACT,
        PRACTICES,
        SCENARIOS,
        SERVICES,
        FIT_MATRIX
    };
})();
