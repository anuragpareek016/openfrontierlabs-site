/* ==========================================================================
   OPENFRONTIER LABS — ABOUT STUDIO, LEADERSHIP & CREDENTIALS CATALOG
   Factual studio operating thesis, Anurag Pareek industry timeline, verified
   academic background & certifications, and global collaboration standards.
   ========================================================================== */

(function () {
    const STUDIO_THESIS = [
        {
            id: 'direct-engineering',
            badge: 'abt-direct-commit',
            code: '01 · ZERO AGENCY BLOAT',
            title: 'Direct Lead-Engineer Accountability',
            summary: 'From the first 48-hour architecture teardown to production GitHub PRs, your work is built and reviewed directly by Systems & AI Engineer Anurag Pareek.',
            points: [
                'Zero layered account managers or unvetted outsourcing handoffs',
                'Clear daily commits and async Loom walkthroughs inside your repo'
            ],
            ctaLabel: 'Book 48-Hr Audit',
            href: 'index.html?track=48-Hr%20System%20Audit#contact'
        },
        {
            id: 'determinism-first',
            badge: 'abt-determinism',
            code: '02 · DETERMINISTIC CORE',
            title: 'Strict Engine Boundaries Ahead of Prompt Glue',
            summary: 'LLMs reason on unstructured intent; deterministic code, vectorized Pandas tables, Pydantic schemas, and PostgreSQL RLS enforce financial accuracy.',
            points: [
                'Double-entry math and cross-tenant isolation tested via Pytest',
                'Documented FastAPI OpenAPI specs and SQL EXPLAIN ANALYZE timings'
            ],
            ctaLabel: 'Read Field Dispatches',
            href: 'research.html'
        },
        {
            id: 'global-overlap',
            badge: 'abt-overlap-globe',
            code: '03 · GLOBAL TIMEZONE SYNC',
            title: '4+ Hours Daily US EST, UK & EU Live Overlap',
            summary: 'Predictable sprint execution with dedicated engineering blocks synchronized to Western startup and operations hours — zero overnight Slack delays.',
            points: [
                'Fixed-scope 3–7 day sprints or low-risk 48-hr audits from $30/hr',
                '100% client source IP ownership delivered cleanly via Docker & Git'
            ],
            ctaLabel: 'Compare Sprint Tiers',
            href: 'process.html'
        }
    ];

    const CAREER_TRACK = [
        {
            role: 'Systems & AI Engineer',
            org: 'OpenFrontier Labs',
            period: 'Apr 2024 – Present',
            metric: '400x PDF · <300ms RAG',
            detail: 'Founder & Lead Engineer architecting deterministic FastAPI AI automations, Fintura financial PDF engines with PostgreSQL RLS, semantic search microservices, and offline Edge YOLOv8 systems.',
            tags: ['Python', 'FastAPI', 'PostgreSQL RLS', 'Production RAG', 'Edge YOLO']
        },
        {
            role: 'Data Analyst Intern',
            org: 'Vinayak Logistics',
            period: 'Jun 2025 – Aug 2025',
            metric: '50,000+ Records · +25% Accuracy',
            detail: 'Modeled 50,000+ historical logistics shipment records with Python & Statsmodels ARIMA/SARIMA and SQL route optimization — boosting fleet allocation accuracy 25%, cutting projected fuel spend 15%, and reducing transit duration 10%.',
            tags: ['Python', 'Statsmodels', 'PostgreSQL CTEs', 'Power BI DAX', 'Forecasting']
        },
        {
            role: 'AI/ML & Data Science Intern',
            org: 'Coding Blocks',
            period: 'Jun 2024 – Aug 2024',
            metric: '100,000+ Rows · +18% F1',
            detail: 'Standardized 100,000+ Pandas records, corrected severe 98:2 class imbalance via SMOTE resampling (+18% F1-score), and raised classifier precision 15% via systematic GridSearchCV tuning.',
            tags: ['Pandas', 'Scikit-learn', 'SMOTE', 'GridSearchCV', 'Feature Engineering']
        },
        {
            role: 'Data Analyst Intern',
            org: 'Codsoft',
            period: 'Mar 2024 – Apr 2024',
            metric: '99.4% Schema Match · +25% Speed',
            detail: 'Consolidated fragmented enterprise datasets from 5+ upstream sources into normalized PostgreSQL schemas, eliminating 99.4% of mismatches and building dynamic Tableau LOD operational scorecards.',
            tags: ['PostgreSQL', 'ETL', 'Tableau LOD', 'Schema Normalization']
        },
        {
            role: 'Python Developer Intern',
            org: 'Upskill Campus',
            period: 'Feb 2024 – Mar 2024',
            metric: '-20% Runtime · -35% Memory',
            detail: 'Refactored iterative row-by-row Python data bottlenecks into vectorized NumPy and Pandas pipelines backed by automated Pytest suites.',
            tags: ['Python', 'NumPy', 'Pandas', 'Vectorization', 'Pytest']
        }
    ];

    const CREDENTIALS = [
        {
            title: 'B.Tech CSE — GLA University (2022–2026)',
            issuer: 'Academic Foundation',
            detail: 'Core specialization across Data Structures & Algorithms, Database Management Systems, Software Engineering, and Applied Machine Learning.'
        },
        {
            title: 'Harvard CS50 Python (CS50P)',
            issuer: 'Harvard University CS50',
            detail: 'Verified mastery of idiomatic Python engineering, automated Pytest suites, regular expressions, object-oriented design, and clean CLI tooling.'
        },
        {
            title: 'Postman API Fundamentals Student Expert',
            issuer: 'Postman Certified',
            detail: 'Hands-on proficiency designing, scripting, testing, and automating REST API collections and CI verification contracts.'
        },
        {
            title: 'TCS British Airways & Cybersecurity Programs',
            issuer: 'Forage / TCS Virtual Experience',
            detail: 'Applied customer data predictive modeling (British Airways track) alongside enterprise network & security fundamentals.'
        },
        {
            title: 'Job-Ready Data Science & Analytics Certification',
            issuer: 'Applied Data Track',
            detail: 'End-to-end exploratory analytics, statistical forecasting, feature pipelines, and BI scorecard visualization workflows.'
        },
        {
            title: 'HackerRank Python & Problem Solving (Basic)',
            issuer: 'Verified Assessments',
            detail: 'Validated algorithmic problem solving, computational complexity tradeoffs, and structured Python implementation.'
        }
    ];

    const COLLABORATION_SPEC = [
        {
            item: 'Education & Base',
            spec: 'India (IST) · 4+ Hrs US / UK Overlap',
            standard: 'B.Tech CSE candidate (GLA University, 2022–2026) operating active overlapping live hours with US Eastern, UK, and EU teams.',
            guarantee: 'Same-day async & live engineering response'
        },
        {
            item: 'Entry Engagement',
            spec: '48-Hr Audit · From $30/hr',
            standard: 'Low-friction repo, SQL query plan, or workflow teardown delivering actionable benchmarks and a fixed sprint proposal in 48 hours.',
            guarantee: 'Zero obligation beyond audit scope'
        },
        {
            item: 'Code & Deployment Standard',
            spec: 'Docker · Pytest · Client IP',
            standard: 'Modular Python/FastAPI, PostgreSQL RLS policies, clean OpenAPI contracts, and reproducible Docker containers committed straight to client Git.',
            guarantee: '100% source ownership with runbook docs'
        }
    ];

    window.OFLAboutCatalog = {
        STUDIO_THESIS,
        CAREER_TRACK,
        CREDENTIALS,
        COLLABORATION_SPEC
    };
})();
