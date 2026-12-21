/* ==========================================================================
   OPENFRONTIER LABS · WORKFLOW, FIT CALL, SPRINTS & DELIVERY SLA CATALOG
   Unified Offer Model:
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
            tagline: 'Speak directly with our engineering team to review your manual PDFs, slow reports, or unreliable AI workflow and get an honest execution plan.',
            sla: 'Free · Reply in 24h · Plan in 48h',
            timeline: '20 Minutes Live',
            entryTier: 'Free Technical Call',
            flow: ['Share Workflow Brief', '20-Min Architecture Call', 'Fixed Sprint Proposal'],
            deliverables: [
                'Direct feasibility & bottleneck review with our engineering team',
                'Honest recommendation on what to build vs. simplify (no sales script)',
                'Written fixed-scope sprint quote & milestone plan in 48 hours',
                'Clear fit / not-a-fit answer before any money moves'
            ],
            bottleneck: 'You should not have to pay for a discovery call or decode vague hourly estimates before knowing whether your bottleneck can be solved cleanly in a week.',
            architecture: [
                'Review your goals, sample files (redacted PDFs/spreadsheets), or existing codebase during a focused 20-minute screen-share.',
                'Separate where AI genuinely adds value vs. where straightforward Python or SQL eliminates errors and cuts costs immediately.',
                'Send a written fixed-price sprint proposal within 48 hours so your team can decide calmly.'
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
            tagline: 'Ship one production-ready system: fast financial PDF parser, smart search API, AI cost & reliability rescue, or SQL + Power BI dashboard suite.',
            sla: 'From $750 · Fixed Scope · Tested',
            timeline: '3–7 Days',
            entryTier: '$750–$1,800 Typical · 50% / 50%',
            flow: ['Written Scope & Samples', 'Fast Build & Testing', 'Verified Delivery'],
            deliverables: [
                'Production Python/FastAPI service delivered directly into your Git repo',
                'Docker setup, database migrations & clean API documentation',
                'Automated accuracy tests & query speed verification',
                'Loom video walkthrough + 100% client source-code ownership'
            ],
            bottleneck: 'Internal teams stay busy on core product features while manual PDF cleanup, slow SQL reports, and expensive AI scripts drain budget every week.',
            architecture: [
                'Isolate one measurable workflow bottleneck behind a clean API or data pipeline so your existing systems stay untouched and safe.',
                'Verify every extracted row, data privacy rule, and speed target against real sample files using automated tests.',
                'Pay 50% upfront on written scope and 50% only after all tests pass and code is handed over.'
            ],
            stack: ['Python', 'FastAPI', 'PDF Automation', 'PostgreSQL Security', 'Docker', 'Automated Tests'],
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: '3-7 Day Sprint ($750–$1,800)'
        },
        {
            id: 'production-build',
            badge: 'tier-build',
            code: '03 · MULTI-MILESTONE SYSTEM',
            title: '2–4 Week Production & Edge System Build',
            tagline: 'End-to-end delivery combining secure multi-tenant PostgreSQL backends, React/Flutter apps, offline mobile vision tools, and automated release checks.',
            sla: 'Milestone Billing · Full Client IP',
            timeline: '2–4 Weeks',
            entryTier: '$2,500–$6,000 Typical',
            flow: ['Secure DB Foundation', 'Backend + App UI', 'Testing & Handover'],
            deliverables: [
                'Database-enforced multi-tenant security (PostgreSQL RLS)',
                'FastAPI backend + React web app, Flutter mobile app, or desktop tool',
                'Automated GitHub CI test suite before every release',
                '4+ hours daily US Eastern / UK / EU live overlap'
            ],
            bottleneck: 'Multi-tenant platforms and field tools break when customer data isolation, offline sync, and UI states are bolted on as an afterthought.',
            architecture: [
                'Lock database schemas and per-company security rules in Week 1 before building user interfaces.',
                'Note for offline vision projects: custom model tuning and mobile packaging take 1–2+ weeks rather than a 3-day API sprint.',
                'Close every milestone against clear, written acceptance checks before invoicing.'
            ],
            stack: ['PostgreSQL Security', 'FastAPI', 'React / Flutter', 'Offline Vision AI', 'CI/CD'],
            trackOption: 'Full Production Build',
            trackLabel: 'Full Production Build ($2,500–$6,000)'
        }
    ];

    const FIT_QUALIFICATION = [
        {
            item: 'Best Fit · Enquire If You Are',
            spec: 'Operations, FinTech, Logistics or SaaS Teams',
            detail: 'US, UK, EU, or Indian teams with a $750–$6,000 fixed project budget replacing slow PDF copy-paste, unreliable AI scripts, sluggish SQL reports, or multi-tenant data risks — and wanting direct access to the engineers building the system.',
            guarantee: 'Fastest turnaround when sample files (redacted PDFs/spreadsheets) are ready'
        },
        {
            item: 'Not a Fit · Please Do Not Enquire For',
            spec: 'Sub-$500 Tasks, Brochure Sites or Staff Augmentation',
            detail: 'Not suited for WordPress marketing sites, unpaid speculative tests, low-cost hourly outsourcing, or large agency staffing.',
            guarantee: 'We will tell you honestly on the 20-minute call if a simpler off-the-shelf tool fits better'
        }
    ];

    const SPRINT_CADENCE = [
        {
            step: 'STEP 01 · 20-MIN CALL',
            title: 'Fit Call & Bottleneck Review',
            desc: 'Walk us through the broken workflow or sample files on a 20-minute call. Reply within 24 hours; written technical scope and fixed quote within 48 hours.'
        },
        {
            step: 'STEP 02 · DAY 1',
            title: 'Scope Lock & Performance Baseline',
            desc: 'We lock exact input/output formats, customer data security rules, starting speed/cost measurements, and the 50% kickoff milestone.'
        },
        {
            step: 'STEP 03 · DAYS 2–6',
            title: 'Focused Build & Eastern Time Overlap',
            desc: 'Daily clean commits straight to your Git repository with Loom video updates and 4+ hours live overlap across US Eastern Time, UK, and EU hours.'
        },
        {
            step: 'STEP 04 · HANDOFF',
            title: 'Automated Verification & 100% Ownership',
            desc: 'The sprint closes only when automated tests and before/after speed checks pass. Final 50% settles on verified code handover.'
        }
    ];

    const SLA_LEDGER = [
        {
            item: 'Pricing & Payment Terms',
            spec: '$750–$1,800 Sprints · 50% / 50%',
            detail: 'Free 20-minute fit call first. Fixed-scope sprints ($750–$1,800) ship in 3–7 days (50% upfront, 50% on verified delivery). Larger builds ($2,500–$6,000) run in clear milestones.',
            guarantee: 'Zero hourly billing surprises or forced retainers'
        },
        {
            item: 'Timezone & Response Promise',
            spec: 'Reply 24h · Plan 48h · Eastern Time',
            detail: 'Dedicated engineering team with 4+ hours daily live overlap across US Eastern Time, UK, and EU business hours.',
            guarantee: 'Reply within 24 hours · Technical plan within 48 hours'
        },
        {
            item: 'Verification Standard',
            spec: 'Tests + Measured Baseline Required',
            detail: 'Balanced accounting checks (Debits = Credits), per-company database isolation tests, and SQL speed checks run before every handoff.',
            guarantee: 'AI for language, reliable code for math and rules'
        },
        {
            item: 'Contracting & NDA Hygiene',
            spec: 'Clear Written Scope · NDA First',
            detail: 'Operated by OpenFrontier Labs (Guwahati, Assam, India). Mutual NDAs honored; work uses redacted sample files and scoped access keys.',
            guarantee: '100% client source-code ownership upon payment'
        }
    ];

    const PROCESS_FAQS = [
        {
            q: 'Do you charge for the initial discovery call?',
            a: 'No. The 20-minute technical fit call is completely free. You describe your workflow bottleneck, and within 48 hours you receive an honest recommendation and a fixed-price sprint scope — or a simple referral if an off-the-shelf tool fits better.'
        },
        {
            q: 'What are your typical project prices and payment terms?',
            a: 'Most single-system 3–7 day sprints range between $750 and $1,800 fixed scope (50% at kickoff, 50% after verified tests and code handover). Larger 2–4 week production builds typically run $2,500–$6,000 across defined milestones.'
        },
        {
            q: 'Why do you avoid heavy AI wrappers if you still build AI agents?',
            a: 'Because teams often use expensive AI prompts for tasks that straightforward Python or SQL does faster and with zero errors. Our rule is simple: AI handles unstructured text and judgment; strict code and database rules handle math, security, and state.'
        },
        {
            q: 'Who actually writes the code during my sprint?',
            a: 'The OpenFrontier Labs engineering team designs, writes, tests, and commits the code directly to your Git repository — zero account managers or hidden outsourcing.'
        },
        {
            q: 'How fast can we start after a call?',
            a: 'Reply within 24 hours, written technical plan within 48 hours, and new sprint kickoffs typically begin within 2–3 business days once scope is approved and sample files are shared.'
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
