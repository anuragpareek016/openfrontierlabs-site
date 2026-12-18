/* ==========================================================================
   OPENFRONTIER LABS — ABOUT STUDIO, TEAM & CAPABILITIES CATALOG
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
            summary: 'From the first 20-minute fit call to production GitHub PRs, your system is architected and shipped directly by the OpenFrontier Labs engineering team.',
            points: [
                'Zero layered account managers or unvetted outsourcing handoffs',
                'Daily Git commits and async Loom walkthroughs inside your repo'
            ],
            ctaLabel: 'Book 20-Min Fit Call',
            href: 'index.html?track=20-Min%20Fit%20Call#contact'
        },
        {
            id: 'determinism-first',
            badge: 'abt-determinism',
            code: '02 · DETERMINISTIC CORE',
            title: 'Agents Reason. Deterministic Code Enforces.',
            summary: 'LLMs handle unstructured text and routing; vectorized Pandas tables, strict Pydantic schemas, and PostgreSQL RLS enforce financial accuracy and isolation.',
            points: [
                'Double-entry math and cross-tenant isolation verified via Pytest',
                'Documented FastAPI OpenAPI specs and SQL EXPLAIN ANALYZE checks'
            ],
            ctaLabel: 'Read Field Notes',
            href: 'research.html'
        },
        {
            id: 'global-overlap',
            badge: 'abt-overlap-globe',
            code: '03 · EASTERN TIME & EU OVERLAP',
            title: '4+ Hours Daily US Eastern, UK & EU Live Overlap',
            summary: 'Predictable sprint execution from Guwahati, India synchronized with Western morning/afternoon workdays — zero overnight Slack delays.',
            points: [
                'Free 20-min fit call -> fixed-scope sprints from $750 (50% / 50%)',
                '100% client source IP ownership delivered cleanly via Docker & Git'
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
            metric: '400x PDF Parse Speedup (vs .iterrows)',
            detail: 'Architected two-stage X/Y coordinate PDF extraction pipelines, OCR fallback routers, double-entry ledger validators, and PostgreSQL Row-Level Security (RLS) backends.',
            tags: ['FastAPI', 'Pandas Vectorized', 'PostgreSQL RLS', 'QBO / CSV / JSON']
        },
        {
            role: 'Deterministic AI & Semantic Retrieval',
            org: 'OpenFrontier Labs · AI Systems',
            period: '2024 – Present',
            metric: '<30ms Local Lookup · Strict Pydantic Schemas',
            detail: 'Engineered low-latency FastAPI RAG services, Cosine Similarity / KNN retrieval indices, and structured tool-calling workflows with automated Pytest accuracy harnesses.',
            tags: ['Python', 'FastAPI', 'KNN / Vector Math', 'Pytest']
        },
        {
            role: 'Time-Series Forecasting & Executive BI',
            org: 'OpenFrontier Labs · Data Analytics',
            period: '2024 – Present',
            metric: '50,000+ Records · +25% Allocation Accuracy',
            detail: 'Built chronological ARIMA/SARIMA forecasting pipelines, PostgreSQL CTE route optimizers, and executive Power BI DAX & Tableau LOD operational dashboards.',
            tags: ['Power BI DAX', 'Tableau LOD', 'Statsmodels', 'PostgreSQL CTEs']
        },
        {
            role: 'Offline Edge Vision & Native Security Tooling',
            org: 'OpenFrontier Labs · Edge & Systems',
            period: '2025 – Present',
            metric: '-40% Counting Variance · Zero Cloud Dependency',
            detail: 'Delivered quantized YOLOv8/ONNX Flutter mobile scanners and native macOS telemetry/firewall desktop monitors built for privacy-sensitive offline environments.',
            tags: ['YOLOv8 / ONNX', 'Flutter DDD', 'Electron / Node.js', 'Pytest']
        }
    ];

    const CREDENTIALS = [
        {
            title: '400x Vectorized PDF Throughput',
            issuer: 'Benchmark · Fintura Parser Engine',
            detail: 'Measured ~45ms FastAPI response via vectorized coordinate slicing vs. iterative .iterrows() table parsing on multi-page financial statements.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/coordinate-pdf-parsing.html'
        },
        {
            title: '<30ms Local RAG Vector Retrieval',
            issuer: 'Benchmark · Anti-Wrapper Architecture',
            detail: 'Stripped multi-hop orchestration overhead in favor of direct FastAPI + Cosine/KNN retrieval with honest external embedding latency bounds.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/anti-wrapper-rag-latency.html'
        },
        {
            title: 'Engine-Enforced PostgreSQL RLS',
            issuer: 'Security Standard · Multi-Tenant Isolation',
            detail: 'Row-Level Security policies enforced directly inside PostgreSQL with Pytest cross-tenant isolation suites — never relying solely on app-layer filters.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/postgres-engine-rls.html'
        },
        {
            title: '-40% Edge Vision Counting Variance',
            issuer: 'Benchmark · Calibrated YOLOv8 ONNX',
            detail: 'Quantized on-device YOLOv8 ONNX inference inside a Flutter DDD mobile client tuned at IoU 0.70 / Conf 0.27 with zero cloud latency.',
            linkLabel: 'Read Field Note ↗',
            href: 'notes/yolov8-edge-calibration.html'
        },
        {
            title: '100% Client Source IP & Docker Handoff',
            issuer: 'Delivery Standard · Every Sprint',
            detail: 'All bespoke code, SQL migrations, Dockerfiles, OpenAPI specs, and Pytest verification suites transfer cleanly to your organization Git upon completion.',
            linkLabel: 'View Delivery SLA ↗',
            href: 'process.html'
        },
        {
            title: '4+ Hrs Daily US Eastern, UK & EU Overlap',
            issuer: 'Operations · Guwahati, India',
            detail: 'Predictable synchronous overlap for live architecture reviews, PR walkthroughs, and fixed-scope 3–7 day sprint turnarounds.',
            linkLabel: 'Book 20-Min Fit Call →',
            href: 'index.html?track=20-Min%20Fit%20Call#contact'
        }
    ];

    const COLLABORATION_SPEC = [
        {
            item: 'Studio Base & Overlap',
            spec: 'OpenFrontier Labs Team · Guwahati, India',
            standard: 'Dedicated engineering team based in Guwahati, Assam, India with 4+ hours daily live US Eastern Time, UK & EU overlap.',
            guarantee: 'Direct engineering squad · anuragpareek@openfrontierlabs.tech'
        },
        {
            item: 'Entry Engagement',
            spec: 'Free 20-Min Fit Call · Sprints from $750',
            standard: 'Start with a free 20-minute technical call. Receive reply within 24 hours and a fixed-scope sprint proposal within 48 hours of kickoff.',
            guarantee: 'No obligation · 50% upfront / 50% on verified PR handoff'
        },
        {
            item: 'Contracting & IP Transfer',
            spec: 'OpenFrontier Labs · Engineering & AI Studio',
            standard: 'Guwahati, Assam, India studio entity. All bespoke code, schemas, Dockerfiles & Pytest suites transfer 100% to client Git upon settlement.',
            guarantee: 'SOW-first clarity & NDA protection upfront'
        }
    ];

    window.OFLAboutCatalog = {
        STUDIO_THESIS,
        CAREER_TRACK,
        CREDENTIALS,
        COLLABORATION_SPEC
    };
})();
