/* ==========================================================================
   OPENFRONTIER LABS — WORKFLOW, FIT CALL, SPRINTS & DELIVERY SLA CATALOG
   Unified Offer Model ("just call"):
     1. Free 20-Min Technical Fit Call
     2. 3–7 Day Fixed-Scope Sprint (From $750–$1,800)
     3. 2–4 Week Production Milestone Build ($2,500–$6,000)
   ========================================================================== */

(function () {
    const ENGAGEMENT_MODELS = [
        {
            id: 'fit-call',
            badge: 'tier-audit',
            code: '01 · ZERO-OBLIGATION ENTRY',
            title: '20-Min Technical Fit Call',
            tagline: 'Speak directly with Founder & Lead Engineer Anurag Pareek to inspect your manual PDF, slow SQL, or LLM workflow and get an honest execution plan.',
            sla: 'Free · Reply in 24h · Plan in 48h',
            timeline: '20 Minutes Live',
            entryTier: 'Free Technical Call',
            flow: ['Share Workflow Brief', '20-Min Architecture Call', 'Fixed Sprint Proposal'],
            deliverables: [
                'Direct feasibility & bottleneck diagnosis with the engineer',
                'Clear recommendation on build vs. simplify (no sales script)',
                'Written fixed-scope sprint range & milestone outline in 48 hours',
                'Best fit / not-a-fit honesty before any money moves'
            ],
            bottleneck: 'Buyers should not have to pay for a sales discovery chat or decode hourly estimates before knowing whether a bottleneck can ship cleanly in 5 days.',
            architecture: [
                'Review your existing constraints, sample files (redacted PDFs/CSVs), or repository structure during a focused 20-minute screen-share.',
                'Distinguish where AI judgment is actually needed vs. where deterministic Python, Pydantic, or PostgreSQL eliminates errors immediately.',
                'Send a written fixed-price Sprint proposal within 48 hours so your team can decide calmly.'
            ],
            stack: ['Live Architecture Call', 'Scope & Risks', 'Eastern Time Overlap', 'Zero Obligation'],
            trackOption: '20-Min Fit Call',
            trackLabel: 'Free 20-Min Technical Fit Call'
        },
        {
            id: 'mvp-sprint',
            badge: 'tier-sprint',
            code: '02 · MOST REQUESTED TRACK',
            title: '3–7 Day Focused Engineering Sprint',
            tagline: 'Ship one production-ready microservice: vectorized financial PDF parser, RAG search API, AI wrapper rescue, or PostgreSQL CTE + Power BI scorecard.',
            sla: 'From $750 · Fixed Scope · Pytest Included',
            timeline: '3–7 Days',
            entryTier: '$750–$1,800 Typical · 50% / 50%',
            flow: ['Locked SOW & Fixtures', 'FastAPI / SQL Build', 'Pytest & PR Handover'],
            deliverables: [
                'Production Python/FastAPI service committed to your Git repo',
                'Docker container, migrations & clean OpenAPI contract',
                'Automated Pytest verification & EXPLAIN ANALYZE checks',
                'Loom walkthrough + full 100% client source IP ownership'
            ],
            bottleneck: 'Internal engineering teams stay pinned to core product features while manual reconciliation, slow queries, and expensive LLM wrappers burn budget every week.',
            architecture: [
                'Isolate one measurable workflow bottleneck behind a clean FastAPI boundary or SQL pipeline so existing production stays safe.',
                'Verify every parser row, tenant isolation policy, and latency target against reproducible fixtures in Pytest.',
                'Pay 50% upfront on signed SOW and 50% only after verified tests and clean GitHub PR handover.'
            ],
            stack: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL RLS', 'Docker', 'Pytest'],
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: '3-7 Day Sprint ($750–$1,800)'
        },
        {
            id: 'production-build',
            badge: 'tier-build',
            code: '03 · MULTI-MILESTONE SYSTEM',
            title: '2–4 Week Production & Edge System Build',
            tagline: 'End-to-end delivery combining multi-tenant PostgreSQL RLS, React/Flutter client portals, offline Edge YOLOv8 prototypes, and automated CI checks.',
            sla: 'Milestone Billing · Full Client IP',
            timeline: '2–4 Weeks',
            entryTier: '$2,500–$6,000 Typical',
            flow: ['RLS Schema Foundation', 'API + Client / Edge UI', 'Staging & Handover'],
            deliverables: [
                'Engine-enforced PostgreSQL Row-Level Security schema',
                'Async FastAPI backend + React, Flutter, or Android Compose UI',
                'GitHub Actions CI lint & Pytest smoke harness',
                '4+ hours daily US Eastern / UK / EU live overlap'
            ],
            bottleneck: 'Multi-tenant platforms and warehouse tools fail when database isolation, offline retries, and UI states are stitched together after launch.',
            architecture: [
                'Lock database schemas, PostgreSQL RLS policies, and Alembic migrations in Week 1 before building client interfaces.',
                'Note for Edge Computer Vision: custom dataset calibration, ONNX quantization, and mobile packaging require 1–2+ weeks rather than 3-day API sprints.',
                'Close every milestone against written acceptance tests prior to invoicing.'
            ],
            stack: ['PostgreSQL RLS', 'FastAPI', 'React / Flutter', 'YOLOv8 ONNX', 'CI/CD'],
            trackOption: 'Full Production Build',
            trackLabel: 'Full Production Build ($2,500–$6,000)'
        }
    ];

    const FIT_QUALIFICATION = [
        {
            item: 'Best Fit · Enquire If You Are',
            spec: 'Operations, FinTech, Logistics or SaaS Teams',
            detail: 'US, UK, EU, or Indian teams with $750–$6,000 fixed project budget replacing brittle LLM chains, slow PDF copy-paste, unindexed SQL reports, or multi-tenant leak risks — and wanting direct access to the engineer writing the code.',
            guarantee: 'Fastest velocity when sample data (redacted PDFs/CSVs) is ready'
        },
        {
            item: 'Not a Fit · Please Do Not Enquire For',
            spec: 'Sub-$500 Tasks, Pure Design Sites or Full-Time Agencies',
            detail: 'Not suited for WordPress marketing brochures, unpaid speculative tests, open-ended cheap hourly staff augmentation, or 10-person enterprise body-shopping.',
            guarantee: 'We tell you on the 20-minute call if a simpler tool solves your need'
        }
    ];

    const SPRINT_CADENCE = [
        {
            step: 'STEP 01 · 20-MIN CALL',
            title: 'Fit Call & Bottleneck Triage',
            desc: 'You show the broken workflow or sample files on a 20-minute call. Reply within 24 hours; concrete written technical scope and fixed quote within 48 hours.'
        },
        {
            step: 'STEP 02 · DAY 1',
            title: 'SOW Lock & Schema / Benchmark Baseline',
            desc: 'We lock Pydantic data contracts, PostgreSQL RLS boundaries, baseline measurements (EXPLAIN ANALYZE / token trace), and 50% kickoff milestone.'
        },
        {
            step: 'STEP 03 · DAYS 2–6',
            title: 'Focused Build & Eastern Time Overlap',
            desc: 'Daily clean commits straight to your Git repository with Loom status clips and 4+ hours live overlap across US Eastern Time, UK, and EU hours.'
        },
        {
            step: 'STEP 04 · HANDOFF',
            title: 'Pytest Acceptance & 100% IP Transfer',
            desc: 'Sprint closes only when automated Pytest assertions and documented before/after measurements pass. Final 50% settles on verified PR transfer.'
        }
    ];

    const SLA_LEDGER = [
        {
            item: 'Pricing & Payment Terms',
            spec: '$750–$1,800 Sprints · 50% / 50%',
            detail: 'Free 20-minute fit call first. Fixed-scope sprints ($750–$1,800) ship in 3–7 days (50% upfront, 50% on verified PR). Larger builds ($2,500–$6,000) run in milestone stages.',
            guarantee: 'Zero hourly billing surprises or forced retainers'
        },
        {
            item: 'Timezone & Response Promise',
            spec: 'Reply 24h · Plan 48h · Eastern Time',
            detail: 'Operated from Guwahati, India with 4+ hours daily live overlap across US Eastern Time, UK, and EU business hours.',
            guarantee: 'Reply within 24 hours · Technical plan within 48 hours'
        },
        {
            item: 'Verification Standard',
            spec: 'Tests + Measured Baseline Required',
            detail: 'Financial math checks (Debits == Credits), cross-tenant RLS isolation tests, and SQL EXPLAIN ANALYZE comparisons run before delivery.',
            guarantee: 'Agents for reasoning, deterministic code for truth'
        },
        {
            item: 'Contracting & NDA Hygiene',
            spec: 'Proprietor Practice · SOW First',
            detail: 'Operated by Founder Anurag Pareek (Guwahati, Assam, India). Mutual NDAs honored; work uses redacted sample fixtures and scoped tokens.',
            guarantee: '100% bespoke client source IP ownership on payment'
        }
    ];

    const PROCESS_FAQS = [
        {
            q: 'Do you charge for the initial discovery call?',
            a: 'No. The 20-minute technical fit call is completely free. You describe your workflow bottleneck, and within 48 hours you receive an honest recommendation and a fixed-price Sprint scope — or a plain referral if another off-the-shelf tool fits better.'
        },
        {
            q: 'What are your typical project prices and payment terms?',
            a: 'Most single-system 3–7 day sprints range between $750 and $1,800 fixed scope (50% at SOW kickoff, 50% after verified Pytest and PR handover). Multi-milestone production builds (2–4 weeks, such as full multi-tenant RLS backends or Edge CV clients) typically run $2,500–$6,000 across defined milestones.'
        },
        {
            q: 'You criticize LLM wrappers — why do you still build AI agents?',
            a: 'Because teams often use prompts for work that should be deterministic SQL or Python. Our rule is consistent everywhere: LLMs handle unstructured language and judgment; deterministic Python, strict Pydantic schemas, and PostgreSQL constraints handle math, security, and state.'
        },
        {
            q: 'Who actually writes the code during my sprint?',
            a: 'Anurag Pareek (Founder & Lead Engineer) designs, writes, tests, and commits the code directly to your Git repository — zero layered account managers or hidden outsourcing.'
        },
        {
            q: 'How fast can we start after a call?',
            a: 'Reply within 24 hours, written technical plan within 48 hours, and new sprint kickoffs typically begin within 2–3 business days of SOW signoff and sample fixture sharing.'
        }
    ];

    window.OFLProcessCatalog = {
        ENGAGEMENT_MODELS,
        FIT_QUALIFICATION,
        SPRINT_CADENCE,
        SLA_LEDGER,
        PROCESS_FAQS
    };
})();
