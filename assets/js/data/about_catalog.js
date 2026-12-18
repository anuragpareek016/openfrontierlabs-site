/* ==========================================================================
   OPENFRONTIER LABS — ABOUT STUDIO, LEADERSHIP & CREDENTIALS CATALOG
   Single Source of Truth:
   Title: Founder & Lead Engineer, OpenFrontier Labs
   Education: B.Tech CSE, GLA University (2022–2026)
   Base: Guwahati, Assam, India · 4+ hrs Eastern Time / UK / EU live overlap
   Email: anuragpareek@openfrontierlabs.tech
   ========================================================================== */

(function () {
    const STUDIO_THESIS = [
        {
            id: 'direct-engineering',
            badge: 'abt-direct-commit',
            code: '01 · FOUNDER-LED STUDIO',
            title: 'Direct Lead-Engineer Accountability',
            summary: 'From the first 20-minute fit call to production GitHub PRs, your system is designed and built directly by Founder & Lead Engineer Anurag Pareek.',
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
            role: 'Founder & Lead Engineer',
            org: 'OpenFrontier Labs (Independent Studio)',
            period: 'Apr 2024 – Present',
            metric: '400x PDF (vs .iterrows) · Full-Time Studio Focus',
            detail: 'Founded while completing B.Tech CSE (2022–2026) and seasonal internships; now dedicated full-time to deterministic FastAPI workflows, Fintura financial PDF/RLS pipelines, and BI/vision systems.',
            tags: ['Studio Lead', 'Python', 'FastAPI', 'PostgreSQL RLS', 'Power BI']
        },
        {
            role: 'Data Analyst Intern (Summer Internship)',
            org: 'Vinayak Logistics',
            period: 'Jun 2025 – Aug 2025',
            metric: '50,000+ Records · +25% Accuracy · -15% Fuel (Projected)',
            detail: 'Modeled 50,000+ historical logistics shipment rows using Python, Statsmodels ARIMA/SARIMA, and SQL route CTEs — improving fleet allocation accuracy 25% with a -15% projected fuel model.',
            tags: ['Internship', 'Statsmodels', 'PostgreSQL CTEs', 'Power BI DAX']
        },
        {
            role: 'AI/ML & Data Science Intern (Summer)',
            org: 'Coding Blocks',
            period: 'Jun 2024 – Aug 2024',
            metric: '100,000+ Rows · +18% F1 · +15% Precision',
            detail: 'Standardized 100,000+ Pandas records, corrected severe 98:2 class imbalance via SMOTE resampling (+18% F1-score), and raised classifier precision 15% with systematic GridSearchCV tuning.',
            tags: ['Internship', 'Pandas', 'Scikit-learn', 'SMOTE', 'GridSearchCV']
        },
        {
            role: 'Data Analyst Intern (Virtual)',
            org: 'Codsoft',
            period: 'Mar 2024 – Apr 2024',
            metric: '99.4% Schema Match · +25% Reporting Speed',
            detail: 'Consolidated multi-source enterprise CSV/SQL extracts from 5+ upstream feeds into normalized PostgreSQL schemas alongside dynamic Tableau LOD operational views.',
            tags: ['Virtual Internship', 'PostgreSQL', 'ETL', 'Tableau LOD']
        },
        {
            role: 'Python Developer Intern (Virtual)',
            org: 'Upskill Campus',
            period: 'Feb 2024 – Mar 2024',
            metric: '-20% Runtime · -35% Memory Overhead',
            detail: 'Refactored iterative row-by-row Python loops into vectorized NumPy and Pandas pipelines backed by automated Pytest unit suites.',
            tags: ['Virtual Internship', 'Python', 'NumPy', 'Pandas', 'Pytest']
        }
    ];

    const CREDENTIALS = [
        {
            title: 'B.Tech CSE — GLA University (2022–2026)',
            issuer: 'Bachelor of Technology · Graduated 2026',
            detail: 'Completed B.Tech in Computer Science and Engineering covering DBMS, Data Structures & Algorithms, Software Engineering, and Applied Machine Learning.',
            linkLabel: 'Resume & Transcripts ↗',
            href: 'https://anurag.openfrontierlabs.tech/resume.html'
        },
        {
            title: "Harvard CS50's Introduction to Programming with Python (CS50P)",
            issuer: 'Harvard University CS50 · Awarded 2024',
            detail: 'Verified completion of nine problem sets and final project under David J. Malan: Pytest suites, OOP, regex, file I/O, and clean Python architecture.',
            linkLabel: 'Verify Harvard ID ↗',
            href: 'https://cs50.harvard.edu/certificates/7253a0fa-31ef-4423-8a9e-d93870d1fad2'
        },
        {
            title: 'Postman API Fundamentals Student Expert',
            issuer: 'Postman · Feb 2024',
            detail: 'Certified proficiency authoring REST requests, scripted test assertions, environment variables, and API contract collections.',
            linkLabel: 'Certificate PDF ↗',
            href: 'https://anurag.openfrontierlabs.tech/certificates.html'
        },
        {
            title: 'HackerRank Python & Problem Solving (Basic)',
            issuer: 'HackerRank · 2023 Assessments',
            detail: 'Validated core algorithmic problem solving and structured Python data-structure implementation.',
            linkLabel: 'Certificates Archive ↗',
            href: 'https://anurag.openfrontierlabs.tech/certificates.html'
        },
        {
            title: 'Data Science & Analytics Foundations',
            issuer: 'Great Learning & Course Tracks (2024–2025)',
            detail: 'Completed applied data science and analytics tracks covering exploratory data work, statistical modeling, and BI visualization.',
            linkLabel: 'Certificates Archive ↗',
            href: 'https://anurag.openfrontierlabs.tech/certificates.html'
        },
        {
            title: 'Internship & Virtual Experience Records (4)',
            issuer: 'Coding Blocks · Upskill Campus · TCS Forage',
            detail: 'Backed by verifiable PDF completion records across Coding Blocks x GLA, Upskill Campus, and TCS British Airways / Cybersecurity virtual programs.',
            linkLabel: 'Inspect PDFs ↗',
            href: 'https://anurag.openfrontierlabs.tech/certificates.html'
        }
    ];

    const COLLABORATION_SPEC = [
        {
            item: 'Education, Base & Title',
            spec: 'Founder & Lead Engineer · Guwahati, India',
            standard: 'Anurag Pareek — B.Tech CSE (GLA University, 2022–2026), based in Guwahati, Assam, India with 4+ hours daily live US Eastern Time, UK & EU overlap.',
            guarantee: 'One direct engineer · anuragpareek@openfrontierlabs.tech'
        },
        {
            item: 'Entry Engagement',
            spec: 'Free 20-Min Fit Call · Sprints from $750',
            standard: 'Start with a free 20-minute technical call. Receive reply within 24 hours and a fixed-scope sprint proposal within 48 hours of kickoff.',
            guarantee: 'No obligation · 50% upfront / 50% on verified PR handoff'
        },
        {
            item: 'Legal Proprietor & IP Transfer',
            spec: 'OpenFrontier Labs · Sole Proprietorship (India)',
            standard: 'Contracting entity led by Anurag Pareek (Guwahati, Assam, India). All bespoke code, schemas, Dockerfiles & Pytest suites transfer 100% to client Git upon settlement.',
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
