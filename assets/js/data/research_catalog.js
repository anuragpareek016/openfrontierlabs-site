/* ==========================================================================
   OPENFRONTIER LABS · ENGINEERING FIELD NOTES CATALOG
   Clear, client-readable architecture teardowns linked to standalone notes.
   ========================================================================== */

(function () {
    const TOPICS = [
        { id: 'all', label: 'All Field Notes' },
        { id: 'doc-parsing', label: 'Financial PDFs & Parsing' },
        { id: 'rag-agents', label: 'AI Search & Reliability' },
        { id: 'data-sql', label: 'Databases & Dashboards' },
        { id: 'edge-cv', label: 'Offline Vision & Security' }
    ];

    const DISPATCHES = [
        {
            id: 'dispatch-fintura',
            enabled: true,
            featured: true,
            topic: 'doc-parsing',
            date: 'Published Jun 2026',
            code: 'NOTE 01 · JUN 2026 · DOCUMENT INTELLIGENCE',
            badge: 'res-coords',
            readTime: '5 min read',
            url: 'notes/coordinate-pdf-parsing.html',
            title: 'How Layout-Based PDF Extraction Runs 400x Faster Than Row-by-Row Scripts',
            summary: 'How we built Fintura to replace slow row-by-row PDF scripts with bulk layout extraction, smart OCR fallback for scans, and strict per-company database isolation.',
            metrics: ['400x Faster Parsing (Jun 2026)', '~45ms Local API', 'Balanced Accounting Check'],
            flow: ['Page Layout Extraction', 'Bulk Column Parsing', 'Balance & Privacy Check'],
            snippetLabel: 'AUTOMATED QUALITY GUARANTEE · FINTURA',
            snippet: '• Every statement must balance to the penny (Debits = Credits) before export\n• Cross-company access is blocked automatically at the database level',
            citation: 'Project: Fintura Financial PDF Platform (public GitHub codebase)',
            bottleneck: 'Row-by-row PDF scripts and page-by-page AI calls stall on long bank statements and can silently flip debit and credit amounts.',
            architecture: [
                'Reads exact text positions on digital PDFs to extract clean table columns in bulk — 400x faster than standard row-by-row processing.',
                'Sends only scanned image pages to OCR fallback so clean digital statements finish in ~45ms.',
                'Checks double-entry accounting balance (Debits = Credits) and enforces strict per-company PostgreSQL isolation before exporting to QuickBooks, CSV, or JSON.'
            ],
            stack: ['Python', 'FastAPI', 'Pandas', 'PDF Extraction', 'PostgreSQL Security', 'Automated Tests'],
            relatedLink: { label: 'Case 01: Fintura Engine', href: 'systems.html#case-fintura' },
            serviceLink: { label: 'Core 02: PDF Engines', href: 'services.html#svc-financial-pdf-engines' },
            repo: 'https://github.com/anuragpareek016/fintura',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'Financial PDF Engine & Database Security'
        },
        {
            id: 'dispatch-wrapper-rescue',
            enabled: true,
            featured: true,
            topic: 'rag-agents',
            date: 'Published Jul 2026',
            code: 'NOTE 02 · JUL 2026 · AI SEARCH & SPEED',
            badge: 'res-antiwrapper',
            readTime: '4 min read',
            url: 'notes/anti-wrapper-rag-latency.html',
            title: 'Cutting AI Wrapper Bloat: Where Search Delays Actually Come From',
            summary: 'Breaking down real-world latency in semantic search APIs — separating fast local search math (<30ms) from external AI API response times (500–1200ms).',
            metrics: ['<30ms Local Search', '500–1200ms End-to-End', 'Zero Wrapper Bloat'],
            flow: ['Validated Question', 'Fast Vector Search', 'Cited JSON Answer'],
            snippetLabel: 'DIRECT SEARCH GUARANTEE · GITA AI',
            snippet: '• Direct vector lookup finishes in under 30ms locally without multi-step agent loops\n• Every answer returns exact source citations backed by automated pre-launch tests',
            citation: 'Project: Gita AI Semantic Search API (public GitHub codebase)',
            bottleneck: 'Over-engineered AI agent chains pile redundant retries onto simple search work, inflating response times and monthly API bills.',
            architecture: [
                'Removed multi-step agent wrappers from search paths — handling input validation and cited JSON formatting cleanly in FastAPI.',
                'Honest speed benchmarks: local semantic search finishes in under 30ms, while calling external AI embedding APIs puts total response time at ~500–1200ms (or <300ms with local models).',
                'Runs automated pre-deployment checks before every container boot so broken imports never hit production.'
            ],
            stack: ['FastAPI', 'NumPy', 'Vector Search', 'Docker', 'Cited JSON', 'Automated Tests'],
            relatedLink: { label: 'Case 03: Gita AI API', href: 'systems.html#case-gita-ai' },
            serviceLink: { label: 'Core 01: Semantic Search APIs', href: 'services.html#svc-rag-microservices' },
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'AI App Rescue & Semantic Search'
        },
        {
            id: 'dispatch-postgres-rls',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            date: 'Published Jul 2026',
            code: 'NOTE 03 · JUL 2026 · DATABASE SECURITY',
            badge: 'res-rls-policy',
            readTime: '4 min read',
            url: 'notes/postgres-engine-rls.html',
            title: 'Preventing Customer Data Leaks Inside PostgreSQL Itself',
            summary: 'Why relying on manual app filters invites cross-customer data leaks, and how enforcing company isolation directly inside PostgreSQL eliminates that risk.',
            metrics: ['Database-Level Lock', 'Session-Scoped Access', 'Automated Leak Tests'],
            flow: ['Verified User Login', 'Company Scope Locked', 'PostgreSQL Enforced'],
            snippetLabel: 'DATA PRIVACY GUARANTEE · MULTI-TENANT SAAS',
            snippet: '• Every query is automatically locked to the logged-in company inside PostgreSQL\n• Even if a developer forgets a filter, zero rows from other customers can leak',
            citation: 'Project: Fintura Multi-Tenant Database Architecture',
            bottleneck: 'One forgotten company filter inside a reporting query or background job can quietly expose Company A’s financial records to Company B.',
            architecture: [
                'Binds each verified user session to their company ID inside every database transaction automatically.',
                'Enforces strict PostgreSQL Row-Level Security directly on financial and document tables so unfiltered queries never cross company boundaries.',
                'Runs automated security tests simulating one customer trying to read another customer’s records before every release.'
            ],
            stack: ['PostgreSQL Security', 'SQLAlchemy', 'FastAPI', 'Supabase', 'Auth Tokens', 'Automated Tests'],
            relatedLink: { label: 'Case 01: Fintura Security', href: 'systems.html#case-fintura' },
            serviceLink: { label: 'Core 03: Database Security & Rescue', href: 'services.html#svc-postgres-rls-rescue' },
            repo: 'https://github.com/anuragpareek016/fintura',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'PostgreSQL Multi-Tenant Security'
        },
        {
            id: 'dispatch-edge-iou',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            date: 'Published Sep 2026',
            code: 'NOTE 04 · SEP 2026 · OFFLINE VISION AI',
            badge: 'res-iou-nms',
            readTime: '4 min read',
            url: 'notes/yolov8-edge-calibration.html',
            title: 'Tuned Offline Vision AI: Cutting Warehouse Carton Counting Errors by 40%',
            summary: 'How we calibrated an on-device mobile vision model inside our SmartLoad prototype to count stacked boxes accurately without warehouse Wi-Fi.',
            metrics: ['-40% Counting Errors', 'Tuned Overlap Filter', '100% Offline Mobile'],
            flow: ['Phone Camera Frame', 'On-Device Vision AI', 'Offline Sync Queue'],
            snippetLabel: 'ACCURACY & OFFLINE GUARANTEE · SMARTLOAD',
            snippet: '• Tuned overlap filtering stops stacked boxes from being double-counted\n• Runs 100% on-device so scanning never pauses when warehouse Wi-Fi drops',
            citation: 'Project: Logistics Vision AI / SmartLoad Prototype (public GitHub codebase)',
            bottleneck: 'Default vision detector settings double-count tightly stacked cartons, while warehouse Wi-Fi dead zones stall cloud-based camera apps.',
            architecture: [
                'Compressed a fine-tuned YOLOv8 vision model to run directly on mobile hardware with zero cloud roundtrips.',
                'Cut stacked-carton counting errors by 40% in lab benchmarks by tuning detection and overlap thresholds against uncalibrated defaults.',
                'Kept local counting queues inside a Flutter mobile app so warehouse teams keep working even when offline.'
            ],
            stack: ['YOLOv8', 'Offline AI (ONNX)', 'Flutter Mobile', 'OpenCV', 'FastAPI'],
            relatedLink: { label: 'Case 02: Logistics Vision AI', href: 'systems.html#case-logistics-vision' },
            serviceLink: { label: 'Core 05: Offline Vision AI', href: 'services.html#svc-edge-computer-vision' },
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            trackOption: 'Full Production Build',
            trackLabel: 'Offline Mobile Vision AI'
        },
        {
            id: 'dispatch-forecast-leakage',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            date: 'Published Aug 2025 (Logistics Case Study)',
            code: 'NOTE 05 · AUG 2025 · FORECASTING & BI',
            badge: 'res-leakage-guard',
            readTime: '5 min read',
            url: 'notes/arima-chronological-forecasting.html',
            title: 'Honest Demand Forecasting Across 50,000+ Logistics Shipments',
            summary: 'Strict chronological backtesting, optimized PostgreSQL route queries, and live Power BI dashboards from our 50,000+ record Vinayak Logistics engagement.',
            metrics: ['50,000+ Rows (Aug 2025)', '+25% Fleet Accuracy', '-15% Fuel (Projected)'],
            flow: ['50K+ Dispatch Records', 'Optimized SQL Routes', 'Forecast + Power BI'],
            snippetLabel: 'FORECAST INTEGRITY GUARANTEE · VINAYAK LOGISTICS',
            snippet: '• Training data strictly precedes test dates — zero future data mixed into backtests\n• Projected -15% fuel savings clearly labeled as an analytical model estimate',
            citation: 'Work Context: Prior Vinayak Logistics Analytics Engagement (Jun–Aug 2025, 50,000+ records)',
            bottleneck: 'Randomly shuffling historical logistics data leaks future seasonal spikes into test scores, creating forecasts that look great on paper but fail in live dispatch.',
            architecture: [
                'Locked strict chronological train/test date cutoffs so future shipment spikes never leak into model evaluation.',
                'Replaced slow spreadsheet joins with indexed PostgreSQL route tables and clean star schemas.',
                'Clearly labeled fuel savings (-15%) as an analytical model projection alongside the +25% historical fleet allocation accuracy improvement.'
            ],
            stack: ['PostgreSQL', 'Time-Series Forecasting', 'Pandas', 'Power BI', 'Tableau'],
            relatedLink: { label: 'Case 04: Vinayak Fleet BI', href: 'systems.html#case-vinayak-forecasting' },
            serviceLink: { label: 'Core 04: SQL & Executive BI', href: 'services.html#svc-powerbi-forecasting-suite' },
            extraLink: { label: 'Studio Track Record →', href: 'about.html' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'SQL Optimization & Forecasting BI'
        },
        {
            id: 'dispatch-mac-persistence',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            date: 'Published Oct 2026',
            code: 'NOTE 06 · OCT 2026 · DESKTOP SECURITY',
            badge: 'res-syscall-trace',
            readTime: '3 min read',
            url: 'notes/macos-endpoint-persistence.html',
            title: 'Lightweight macOS Privacy, Startup & Firewall Monitoring in One App',
            summary: 'How Mac-SOC brings macOS app permissions, downloaded-file quarantine logs, startup items, and firewall toggles into a fast local desktop dashboard.',
            metrics: ['Electron + Node.js', 'Permissions & Startup Audit', 'Firewall Controls'],
            flow: ['macOS System Logs', 'Local Live Monitor', 'Firewall Controls'],
            snippetLabel: 'LOCAL WORKSTATION CONTROL · MAC-SOC',
            snippet: '• Inspects privacy permissions, startup daemons, and quarantine logs locally\n• Provides one-click macOS firewall rules without heavy background enterprise agents',
            citation: 'Project: Mac-SOC Desktop Security Utility (public GitHub codebase)',
            bottleneck: 'Heavy enterprise security agents slow down developer laptops, while manual Terminal commands leave privacy permissions and startup entries hard to audit.',
            architecture: [
                'Built a lightweight Electron desktop app connected to a local Node.js collector for real-time process and startup monitoring.',
                'Surfaces key macOS security records: app privacy permissions, Gatekeeper quarantine logs, and background startup items.',
                'Clearly documents where full Apple system-extension signing is required for production enterprise deployment.'
            ],
            stack: ['Electron', 'JavaScript', 'Node.js', 'macOS Security', 'Firewall'],
            relatedLink: { label: 'Case 06: Mac-SOC Utility', href: 'systems.html#case-mac-soc' },
            serviceLink: { label: 'Desktop & Security Tooling', href: 'services.html#svc-native-apps-tooling' },
            repo: 'https://github.com/anuragpareek016/Mac-SOC',
            trackOption: 'Full Production Build',
            trackLabel: 'macOS Desktop Utility & Security'
        }
    ];

    const TRADEOFF_DECISIONS = [
        {
            decision: 'Layout PDF Extraction vs. Sending Every Page to Vision AI',
            spec: '400x Faster Parsing · Jun 2026',
            recommended: 'Use exact page-layout extraction on digital PDFs and route only scanned image pages to OCR fallback.',
            avoid: 'Sending 50-page digital statements through vision AI prompts adds slow response times and risks silent debit/credit errors.'
        },
        {
            decision: 'Database-Level Isolation vs. Manual App Filters',
            spec: 'Zero-Leak Multi-Tenancy',
            recommended: 'Enforce per-company access rules directly inside PostgreSQL for every database session.',
            avoid: 'Relying on developers to remember a company filter on every future query, report, or background script.'
        },
        {
            decision: 'Direct Vector Search vs. Heavy AI Agent Chains',
            spec: '<30ms Local Search',
            recommended: 'Use direct semantic search with strict cited JSON outputs behind FastAPI, swapping in local models when sub-300ms total speed is required.',
            avoid: 'Stacking multi-step agent wrappers onto simple lookup tasks where extra retries only add latency and cost.'
        },
        {
            decision: 'On-Device Offline AI vs. Cloud Camera Uploads',
            spec: 'Works Without Warehouse Wi-Fi',
            recommended: 'Run compressed vision models directly on the operator’s mobile device with offline local sync.',
            avoid: 'Streaming live camera frames over weak warehouse Wi-Fi where connection drops halt physical counting.'
        }
    ];

    const VERIFICATION_HARNESS = [
        {
            step: 'CHECK 01 · ACCOUNTING MATH',
            title: 'Zero-Drift Financial Balance Checks',
            desc: 'Every extracted PDF or ERP ledger must balance to the penny before exporting to QuickBooks, CSV, or JSON.',
            code: 'Verified: Total Debits = Total Credits on every statement export'
        },
        {
            step: 'CHECK 02 · CUSTOMER PRIVACY',
            title: 'Automated Cross-Customer Isolation Tests',
            desc: 'Automated tests simulate Company A trying to query Company B’s records under PostgreSQL database security.',
            code: 'Verified: Cross-company queries always return zero rows'
        },
        {
            step: 'CHECK 03 · DATABASE SPEED',
            title: 'Query Speed Profiling Before Launch',
            desc: 'Reporting queries and dashboard views are profiled against realistic table sizes before rollout.',
            code: 'Verified: Indexed SQL plans prevent slow dashboard timeouts'
        },
        {
            step: 'CHECK 04 · FORECAST HONESTY',
            title: 'No Future Data Mixed Into Backtests',
            desc: 'Demand forecasting models strictly separate historical training periods from future validation dates.',
            code: 'Verified: All training timestamps strictly precede test dates'
        }
    ];

    window.OFLResearchCatalog = {
        TOPICS,
        DISPATCHES,
        TRADEOFF_DECISIONS,
        VERIFICATION_HARNESS
    };
})();
