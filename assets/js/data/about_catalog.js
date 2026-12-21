/* ==========================================================================
   OPENFRONTIER LABS · ABOUT STUDIO, TEAM & CAPABILITIES CATALOG
   Single Source of Truth:
   Studio: OpenFrontier Labs Engineering & AI Studio
   Base: Guwahati, Assam, India · 4+ hrs Eastern Time / UK / EU live overlap
   Email: anuragpareek@openfrontierlabs.tech
   ========================================================================== */

(function () {
    const STUDIO_THESIS = [
        {
            id: 'direct-engineering',
            badge: 'abt-direct-commit',
            code: '01 · TEAM-LED STUDIO',
            title: 'Direct Engineering Team Accountability',
            summary: 'From the first 20-minute fit call to final production delivery, your system is designed and built directly by the OpenFrontier Labs engineering team.',
            points: [
                'Zero layered account managers or hidden outsourcing handoffs',
                'Daily progress commits and quick Loom walkthroughs inside your repo'
            ],
            ctaLabel: 'Book 20-Min Fit Call',
            href: 'index.html?track=20-Min%20Fit%20Call#contact'
        },
        {
            id: 'determinism-first',
            badge: 'abt-determinism',
            code: '02 · RELIABLE ENGINEERING',
            title: 'AI for Language. Reliable Code for Rules & Math.',
            summary: 'AI handles unstructured text and routing, while structured Python pipelines and PostgreSQL database security enforce financial accuracy and customer privacy.',
            points: [
                'Double-entry accounting math and per-company data isolation verified by automated tests',
                'Clean API documentation and query speed checks before handoff'
            ],
            ctaLabel: 'Read Field Notes',
            href: 'research.html'
        },
        {
            id: 'global-overlap',
            badge: 'abt-overlap-globe',
            code: '03 · EASTERN TIME & EU OVERLAP',
            title: '4+ Hours Daily US Eastern, UK & EU Live Overlap',
            summary: 'Predictable sprint delivery synchronized with US, UK, and EU workdays — no overnight communication gaps.',
            points: [
                'Free 20-min fit call -> fixed-scope sprints from $750 (50% upfront, 50% on delivery)',
                '100% client source-code ownership delivered cleanly via Docker & Git'
            ],
            ctaLabel: 'View Sprint Tiers',
            href: 'process.html'
        }
    ];

    const CAREER_TRACK = [
        {
            role: 'Financial PDF & Multi-Tenant SaaS Systems',
            org: 'OpenFrontier Labs · Core Practice',
            period: '2024 – Present',
            metric: '400x Faster PDF Parsing',
            detail: 'Built layout-based PDF extraction pipelines with smart OCR fallback for scans, balanced accounting checks, and strict per-company PostgreSQL database isolation.',
            tags: ['FastAPI', 'PDF Automation', 'PostgreSQL Security', 'QBO / CSV / JSON']
        },
        {
            role: 'Reliable AI & Smart Semantic Search',
            org: 'OpenFrontier Labs · AI Systems',
            period: '2024 – Present',
            metric: '<30ms Local Search · Cited Answers',
            detail: 'Engineered fast semantic search APIs and structured AI tool workflows backed by automated accuracy tests — without slow wrapper bloat.',
            tags: ['Python', 'FastAPI', 'Vector Search', 'Automated Tests']
        },
        {
            role: 'Demand Forecasting & Executive Dashboards',
            org: 'OpenFrontier Labs · Data Analytics',
            period: '2024 – Present',
            metric: '50,000+ Records · +25% Allocation Accuracy',
            detail: 'Built leak-free time-series forecasting pipelines, optimized SQL reporting views, and live Power BI and Tableau executive dashboards.',
            tags: ['Power BI', 'Tableau', 'Demand Forecasting', 'SQL Optimization']
        },
        {
            role: 'Offline Vision AI & Native Desktop Tools',
            org: 'OpenFrontier Labs · Edge & Systems',
            period: '2025 – Present',
            metric: '-40% Counting Errors · 100% Offline',
            detail: 'Delivered on-device mobile vision scanners that work without Wi-Fi and lightweight macOS security monitoring utilities for privacy-sensitive workflows.',
            tags: ['Offline Vision AI', 'Flutter Mobile', 'Desktop Apps', 'Automated Tests']
        }
    ];

    const CREDENTIALS = [
        {
            title: '400x Faster PDF Extraction',
            issuer: 'Benchmark · Fintura Parser Engine',
            detail: 'Measured ~45ms API response using bulk layout extraction — 400x faster than standard row-by-row table parsing on multi-page financial statements.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/coordinate-pdf-parsing.html'
        },
        {
            title: '<30ms Local Semantic Search',
            issuer: 'Benchmark · Lean Search Architecture',
            detail: 'Removed heavy multi-step AI wrappers in favor of direct FastAPI vector search with transparent reporting of external AI API response times.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/anti-wrapper-rag-latency.html'
        },
        {
            title: 'Database-Enforced Customer Isolation',
            issuer: 'Security Standard · Multi-Tenant SaaS',
            detail: 'Company-level access rules are enforced directly inside PostgreSQL with automated security tests, never relying only on app-layer filters.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/postgres-engine-rls.html'
        },
        {
            title: '-40% Offline Vision Counting Errors',
            issuer: 'Benchmark · Tuned Mobile Vision AI',
            detail: 'Compressed YOLOv8 vision model running 100% offline inside a Flutter mobile app, tuned to cut stacked-box counting errors by 40% in lab tests.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/yolov8-edge-calibration.html'
        },
        {
            title: '100% Client Code Ownership & Docker Handoff',
            issuer: 'Delivery Standard · Every Sprint',
            detail: 'All custom code, database migrations, Docker setups, API docs, and automated tests transfer cleanly to your organization’s Git repo upon completion.',
            linkLabel: 'View Delivery SLA ↗',
            href: 'process.html'
        },
        {
            title: '4+ Hrs Daily US Eastern, UK & EU Overlap',
            issuer: 'Operations · Direct Engineering Team',
            detail: 'Predictable live overlap for architecture reviews, progress walkthroughs, and fixed-scope 3–7 day sprint turnarounds.',
            linkLabel: 'Book 20-Min Fit Call →',
            href: 'index.html?track=20-Min%20Fit%20Call#contact'
        }
    ];

    const COLLABORATION_SPEC = [
        {
            item: 'Studio Base & Overlap',
            spec: 'OpenFrontier Labs Team · Global Overlap',
            standard: 'Dedicated engineering team based in Guwahati, India with 4+ hours daily live US Eastern Time, UK & EU overlap.',
            guarantee: 'Direct engineering team · anuragpareek@openfrontierlabs.tech'
        },
        {
            item: 'Entry Engagement',
            spec: 'Free 20-Min Fit Call · Sprints from $750',
            standard: 'Start with a free 20-minute technical call. Receive a reply within 24 hours and a fixed-scope sprint proposal within 48 hours.',
            guarantee: 'No obligation · 50% upfront / 50% on verified delivery'
        },
        {
            item: 'Contracting & IP Transfer',
            spec: 'OpenFrontier Labs · Engineering & AI Studio',
            standard: 'All custom code, database schemas, Docker setups, and automated tests transfer 100% to your company’s Git repository upon payment.',
            guarantee: 'Clear written scope & NDA protection upfront'
        }
    ];

    window.OFLAboutCatalog = {
        STUDIO_THESIS,
        CAREER_TRACK,
        CREDENTIALS,
        COLLABORATION_SPEC
    };
})();
