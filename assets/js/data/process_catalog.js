/* ==========================================================================
   OPENFRONTIER LABS — WORKFLOW, 48-HR AUDIT & DELIVERY SLA CATALOG
   Structured engagement models, 48-hour teardown cadence, SLA commitments,
   and practical client FAQs rendered cleanly by process_page.js.
   ========================================================================== */

(function () {
    const ENGAGEMENT_MODELS = [
        {
            id: 'audit-48h',
            badge: 'tier-audit',
            code: '01 · LOW-RISK ENTRY AUDIT',
            title: '48-Hr System Audit & Architecture Plan',
            tagline: 'Complete technical teardown of your manual PDF workflow, SQL bottleneck, or LLM latency before committing to a multi-week build.',
            sla: '48-Hour Turnaround · From $30/hr',
            timeline: '48 Hours Fixed Window',
            entryTier: 'From $30/hr · Scoped Audit',
            flow: ['Repo & Schema Review', 'Latency & Cost Trace', 'Actionable Architecture Spec'],
            deliverables: [
                'Bottleneck scorecard across SQL, API & prompts',
                'Target schema, RLS policy & index recommendations',
                'Clear sprint scope, fixed timeline & cost breakdown',
                '60-second executive architecture Loom walkthrough'
            ],
            bottleneck: 'Startups lose weeks jumping straight into code refactors without tracing whether slowdowns come from N+1 ORM queries, missing PostgreSQL indexes, or bloated prompt wrappers.',
            architecture: [
                'Inspect existing GitHub repositories, query plans (EXPLAIN ANALYZE), and LLM token traces directly under read-only/staging scope.',
                'Identify immediate 5x–10x speed and token-savings wins that can ship inside a single follow-on sprint.',
                'Deliver a concrete architectural specification and step-by-step execution sequence with zero obligation to continue.'
            ],
            stack: ['Code Audit', 'EXPLAIN ANALYZE', 'Token Trace', 'Postgres RLS Spec', 'Loom Plan'],
            trackOption: '48-Hr System Audit',
            trackLabel: '48-Hr System Audit & Architecture Plan'
        },
        {
            id: 'mvp-sprint',
            badge: 'tier-sprint',
            code: '02 · MOST POPULAR BUILD TRACK',
            title: '3–7 Day Automation / AI Sprint',
            tagline: 'Ship one production-hardened backend microservice: semantic RAG API, vectorized PDF parser, MCP connector, or executive BI suite.',
            sla: 'Fixed Scope · Pytest Included',
            timeline: '3–7 Days',
            entryTier: 'Custom Fixed Sprint Quote',
            flow: ['Locked Spec & Fixtures', 'FastAPI / SQL Build', 'Pytest & Container Handover'],
            deliverables: [
                'Production Python/FastAPI service in clean Git repo',
                'Docker image & environment configuration specs',
                'Automated Pytest verification & invariant harness',
                'OpenAPI docs + async Loom handover walkthrough'
            ],
            bottleneck: 'Internal product teams are overloaded on core roadmap features while high-leverage automation work (invoice ingestion, reporting, internal agents) stalls for months.',
            architecture: [
                'Isolate one high-ROI bottleneck behind a clean API or scheduled pipeline boundary so core app velocity never slows down.',
                'Validate every parser, SQL view, or vector endpoint against reproducible fixture datasets and edge-case unit tests.',
                'Ship straight to your repository via clean pull requests with 4+ hours daily US EST / UK / EU live Slack/GitHub overlap.'
            ],
            stack: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL', 'Docker', 'Pytest'],
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: '3–7 Day Automation / AI Sprint'
        },
        {
            id: 'production-build',
            badge: 'tier-build',
            code: '03 · FULL MULTI-MILESTONE SYSTEM',
            title: 'Full Production & Edge System Build',
            tagline: 'End-to-end delivery combining multi-tenant PostgreSQL RLS, frontend portals (React/Flutter/Compose), offline Edge YOLO, and CI/CD.',
            sla: 'Milestone Ship · Full IP Ownership',
            timeline: '2–4+ Weeks',
            entryTier: 'Milestone-Based Delivery',
            flow: ['RLS Database Foundation', 'API + Edge / UI Client', 'Staging & Production Launch'],
            deliverables: [
                'Engine-enforced PostgreSQL Row-Level Security DB',
                'Async FastAPI core + React, Flutter, or Android UI',
                'GitHub Actions CI/CD & automated smoke checks',
                'Daily live async status notes & weekly milestone demo'
            ],
            bottleneck: 'Greenfield multi-tenant platforms and offline edge field tools fail when database isolation, offline sync, and frontend state are bolted together asynchronously.',
            architecture: [
                'Lock the database domain schema, PostgreSQL RLS policies, and Alembic migrations on Week 1 before building UI layers.',
                'Integrate mobile/desktop or React portals with deterministic error handling and offline/retry safety.',
                'Run cross-tenant intrusion regression tests and load sanity checks prior to production cutover.'
            ],
            stack: ['PostgreSQL RLS', 'FastAPI', 'React / Flutter', 'YOLOv8 ONNX', 'CI/CD'],
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Full Production Milestone Build'
        }
    ];

    const SPRINT_CADENCE = [
        {
            step: 'PHASE 01 · DAY 1',
            title: 'Intake Brief & Baseline Trace',
            desc: 'You share the workflow bottleneck, sample files (redacted PDFs/CSVs), or read-only repo access. We benchmark baseline latency, SQL query plans, and failure modes within 12 hours.'
        },
        {
            step: 'PHASE 02 · DAY 1–2',
            title: 'Architecture Spec & Schema Lock',
            desc: 'Before heavy implementation, we lock data contracts (Pydantic schemas), PostgreSQL Row-Level Security boundaries, and exact pass/fail Pytest acceptance criteria.'
        },
        {
            step: 'PHASE 03 · DAY 2–6',
            title: 'Iterative Build & Live Overlap',
            desc: 'Daily clean commits directly to your repo with async Loom walkthroughs and 4+ hours live overlap across US EST, UK, and EU workdays for zero communication lag.'
        },
        {
            step: 'PHASE 04 · HANDOFF',
            title: 'Pytest Verification & Docs Cutover',
            desc: 'Every sprint closes with green automated tests, benchmark comparisons (before vs. after latency/error rate), Docker deployment readiness, and full source IP transfer.'
        }
    ];

    const SLA_LEDGER = [
        {
            item: 'Source Ownership & Git',
            spec: '100% Client IP · Zero Lock-In',
            detail: 'All code, SQL migrations, Dockerfiles, and Pytest harnesses land cleanly inside your GitHub/GitLab repository from Day 1.',
            guarantee: 'Clean PR history & readable README runbooks'
        },
        {
            item: 'Timezone & Live Overlap',
            spec: '4+ Hrs Daily Overlap',
            detail: 'Seamless daily coordination across US Eastern (EST/EDT), UK (GMT/BST), and Central European (CET) business hours.',
            guarantee: 'Same-day PR feedback & rapid Slack/WhatsApp replies'
        },
        {
            item: 'Verification Standard',
            spec: 'Tests + Benchmarks Mandatory',
            detail: 'Financial math checks (Debits == Credits), cross-tenant RLS isolation assertions, and SQL EXPLAIN ANALYZE timings verified before signoff.',
            guarantee: 'Zero unverified black-box LLM glue code'
        },
        {
            item: 'NDA & Security Hygiene',
            spec: 'Least-Privilege Scope',
            detail: 'Mutual NDAs honored upfront; development uses redacted sample fixtures, scoped environment tokens, and zero third-party telemetry leakage.',
            guarantee: 'Confidentiality preserved across finance & ops data'
        }
    ];

    const PROCESS_FAQS = [
        {
            q: 'Why start with a 48-Hr System Audit instead of jumping straight into a multi-week contract?',
            a: 'A short 48-hour teardown gives you concrete proof of our engineering quality and exact latency/cost benchmarks before committing budget. You receive an actionable architecture plan and fixed sprint quote you own either way.'
        },
        {
            q: 'Do you support our existing AWS, GCP Cloud Run, or Vercel + Supabase / Postgres setup?',
            a: 'Yes. Every microservice ships containerized with standard Docker, FastAPI, PostgreSQL/pgvector, and OpenAPI specs — deploying cleanly onto Cloud Run, AWS ECS, Railway, DigitalOcean, or self-hosted servers.'
        },
        {
            q: 'What if we already built an MVP with LangChain or no-code tools that is slow or hallucinating?',
            a: 'That is our #1 rescue workflow. We trace token consumption and SQL latency, replace fragile prompt chains with vectorized Python/SQL where appropriate, add Pydantic citation checks, and regularly cut token costs by 50–80%.'
        },
        {
            q: 'Who actually writes the code during an engagement?',
            a: 'Every project is engineered and reviewed directly by Anurag Pareek and OpenFrontier Labs — never outsourced downstream to unvetted juniors or layered behind middle-management account reps.'
        },
        {
            q: 'How quickly can a new engagement kick off?',
            a: '48-Hr System Audits normally begin within 24–48 hours of confirming your brief and sample inputs via Email or WhatsApp.'
        }
    ];

    window.OFLProcessCatalog = {
        ENGAGEMENT_MODELS,
        SPRINT_CADENCE,
        SLA_LEDGER,
        PROCESS_FAQS
    };
})();
