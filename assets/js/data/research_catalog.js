/* ==========================================================================
   OPENFRONTIER LABS — ENGINEERING FIELD NOTES CATALOG
   Dated, citable engineering notes — each linked cleanly to its standalone
   static dispatch URL (notes/<slug>.html) plus indexed in sitemap.xml.
   ========================================================================== */

(function () {
    const TOPICS = [
        { id: 'all', label: 'All Field Notes' },
        { id: 'doc-parsing', label: 'Financial PDFs & Parsing' },
        { id: 'rag-agents', label: 'RAG & Determinism' },
        { id: 'data-sql', label: 'PostgreSQL & BI' },
        { id: 'edge-cv', label: 'Edge Vision & Security' }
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
            title: 'Why Vectorized Coordinate Parsing Beats .iterrows() by 400x',
            summary: 'Baseline, invariants, and code behind Fintura: replacing row-by-row .iterrows() loops and fragile regex with vectorized Pandas X/Y geometry projection and PostgreSQL RLS.',
            metrics: ['400x vs .iterrows() (Jun 2026)', '~45ms Local API', 'Debits == Credits Gate'],
            flow: ['PDF Coordinate Vectors', 'Pandas Vector Slice', 'Balance & RLS Gate'],
            snippetLabel: 'PYTEST LEDGER INVARIANT · FINTURA',
            snippet: 'assert abs(round(debits, 2) - round(credits, 2)) == 0.0\nassert rls_query(tenant_b, row_id) == []',
            citation: 'Source: anuragpareek016/fintura (FastAPI parser-service & SQL migrations)',
            bottleneck: 'Row-by-row DataFrame .iterrows() parsing and multimodal per-page LLM loops bottleneck multi-page bank statements and risk silent debit/credit sign inversions.',
            architecture: [
                'Extract digital PDF text spans with bounding X/Y boxes via pdfplumber and slice tabular columns vectorized in Pandas (400x speedup vs. .iterrows()).',
                'Route strictly image-only pages through selective OCR fallback so clean digital statements process at ~45ms API latency.',
                'Enforce double-entry ledger balance invariants and PostgreSQL FORCE ROW LEVEL SECURITY prior to QBO, CSV, or JSON export.'
            ],
            stack: ['Python', 'FastAPI', 'Pandas', 'pdfplumber', 'PostgreSQL RLS', 'Pytest'],
            relatedLink: { label: 'Case 01: Fintura Engine', href: 'systems.html#case-fintura' },
            serviceLink: { label: 'Core 02: PDF Engines', href: 'services.html#svc-financial-pdf-engines' },
            repo: 'https://github.com/anuragpareek016/fintura',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'PDF Coordinate Engine & Postgres RLS'
        },
        {
            id: 'dispatch-wrapper-rescue',
            enabled: true,
            featured: true,
            topic: 'rag-agents',
            date: 'Published Jul 2026',
            code: 'NOTE 02 · JUL 2026 · RETRIEVAL & LATENCY',
            badge: 'res-antiwrapper',
            readTime: '4 min read',
            url: 'notes/anti-wrapper-rag-latency.html',
            title: 'The Anti-Wrapper Checklist: Cutting Unnecessary Agent Hops',
            summary: 'Profiling where latency actually comes from in semantic search APIs — separating fast local Cosine/KNN lookup (<30ms) from external embedding HTTP overhead (500–1200ms).',
            metrics: ['<30ms Vector Math', '500–1200ms External Embed E2E', 'No Chain Bloat'],
            flow: ['Typed Query Schema', 'Cosine / KNN Matrix', 'Cited Pydantic Output'],
            snippetLabel: 'DIRECT VECTOR RETRIEVAL · GITA AI',
            snippet: 'scores = emb_matrix @ normalize(query_vec)\ntop_k = np.argpartition(scores, -k)[-k:]',
            citation: 'Source: anuragpareek016/gita-ai-api (README latency analysis & AST tests)',
            bottleneck: 'Chained agent wrappers pile redundant prompt retries onto trivial filtering work while inflating cold starts and token spend — even before the outbound embedding call completes.',
            architecture: [
                'Strip multi-hop wrapper abstractions out of read paths: handle query validation and JSON serialization purely in typed FastAPI Pydantic models.',
                'Account honestly for network bounds: local Cosine Similarity/KNN scoring completes in <30ms, while calling external embed APIs holds total latency around 500–1200ms unless local models (MiniLM) are bundled.',
                'Guard container boots with automated Pytest AST syntax verification so missing imports never crash production deploys.'
            ],
            stack: ['FastAPI', 'NumPy', 'Cosine / KNN', 'Docker', 'Pydantic', 'Pytest'],
            relatedLink: { label: 'Case 03: Gita AI API', href: 'systems.html#case-gita-ai' },
            serviceLink: { label: 'Core 01: Semantic RAG APIs', href: 'services.html#svc-rag-microservices' },
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'AI App Rescue & RAG Pipeline'
        },
        {
            id: 'dispatch-postgres-rls',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            date: 'Published Jul 2026',
            code: 'NOTE 03 · JUL 2026 · DATABASE ISOLATION',
            badge: 'res-rls-policy',
            readTime: '4 min read',
            url: 'notes/postgres-engine-rls.html',
            title: 'Defense-in-Depth Multi-Tenancy with PostgreSQL Row-Level Security',
            summary: 'Why relying on ORM `.filter(org_id=...)` invites cross-tenant bugs — and how pushing isolation into Postgres RLS policies eliminates the failure mode.',
            metrics: ['FORCE RLS Policy', 'JWT Session Scoped', 'Cross-Tenant Pytest'],
            flow: ['Verified JWT Claim', 'SET LOCAL app.tenant_id', 'Postgres Policy Enforced'],
            snippetLabel: 'POSTGRESQL ENGINE POLICY',
            snippet: "CREATE POLICY tenant_lock ON ledgers\n  USING (org_id = current_setting('app.tenant_id')::uuid);",
            citation: 'Source: anuragpareek016/fintura (Supabase PostgreSQL migration policies)',
            bottleneck: 'One forgotten WHERE predicate inside a reporting query or background worker can quietly expose Tenant A financial rows to Tenant B.',
            architecture: [
                'Bind verified request JWT tenant claims inside transaction-scoped PostgreSQL settings (`SET LOCAL`) in FastAPI async middleware.',
                'Apply `FORCE ROW LEVEL SECURITY` directly on ledger and document tables so even un-filtered SELECTs return zero rows outside tenant scope.',
                'Verify isolation continuously with automated Pytest fixtures impersonating Tenant B against Tenant A IDs.'
            ],
            stack: ['PostgreSQL RLS', 'SQLAlchemy', 'FastAPI', 'Supabase', 'JWT', 'Pytest'],
            relatedLink: { label: 'Case 01: Fintura RLS', href: 'systems.html#case-fintura' },
            serviceLink: { label: 'Core 03: Postgres RLS & Rescue', href: 'services.html#svc-postgres-rls-rescue' },
            repo: 'https://github.com/anuragpareek016/fintura',
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: 'PostgreSQL RLS Backend Security'
        },
        {
            id: 'dispatch-edge-iou',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            date: 'Published Sep 2026',
            code: 'NOTE 04 · SEP 2026 · EDGE COMPUTER VISION',
            badge: 'res-iou-nms',
            readTime: '4 min read',
            url: 'notes/yolov8-edge-calibration.html',
            title: 'Calibrating YOLOv8 ONNX at IoU 0.70 / Conf 0.27 for Offline Counting',
            summary: 'Dataset calibration parameters and offline Flutter DDD separation inside the SmartLoad (Logistics Vision AI) prototype repository.',
            metrics: ['-40% Lab Variance', 'IoU 0.70 / Conf 0.27', '100% Offline Inference'],
            flow: ['Camera Tensor', 'Quantized YOLOv8 ONNX', 'Calibrated NMS Filter'],
            snippetLabel: 'NMS OPERATING CALIBRATION',
            snippet: 'boxes = non_max_suppression(\n  preds, conf_thres=0.27, iou_thres=0.70\n)',
            citation: 'Source: anuragpareek016/Logistics-Vision-AI (ai/inference & Flutter DDD mobile client)',
            bottleneck: 'Default object detector NMS thresholds double-count closely stacked cartons while warehouse Wi-Fi dead zones stall cloud-dependent inference.',
            architecture: [
                'Quantized fine-tuned YOLOv8 detection weights into ONNX Runtime for self-contained device camera inference.',
                'Measured -40% variance on stacked carton test benchmarks by calibrating NMS IoU (0.70) and confidence (0.27) against uncalibrated baselines.',
                'Kept operational counting queues local inside Flutter Riverpod DDD repositories independent of login backend downtime.'
            ],
            stack: ['YOLOv8', 'ONNX Runtime', 'Flutter DDD', 'OpenCV', 'FastAPI'],
            relatedLink: { label: 'Case 02: Logistics Vision AI', href: 'systems.html#case-logistics-vision' },
            serviceLink: { label: 'Core 05: Edge Vision', href: 'services.html#svc-edge-computer-vision' },
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            trackOption: 'Full Production Build',
            trackLabel: 'Offline Edge YOLOv8 Calibration'
        },
        {
            id: 'dispatch-forecast-leakage',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            date: 'Published Aug 2025 (Internship Retrospective)',
            code: 'NOTE 05 · AUG 2025 · TIME-SERIES & BI',
            badge: 'res-leakage-guard',
            readTime: '5 min read',
            url: 'notes/arima-chronological-forecasting.html',
            title: 'Preventing Temporal Leakage in 50K+ Row ARIMA Freight Forecasts',
            summary: 'Chronological backtest splits, indexed PostgreSQL CTE route tables, and DAX/LOD reporting patterns documented from our 50,000+ record Vinayak Logistics internship.',
            metrics: ['50,000+ Rows (Aug 2025)', '+25% Fleet Accuracy', '-15% Fuel (Projected)'],
            flow: ['50K+ Dispatch CSVs', 'Indexed SQL Route CTEs', 'SARIMA + Power BI DAX'],
            snippetLabel: 'CHRONOLOGICAL SPLIT GUARDRAIL',
            snippet: 'assert train_df["dispatch_ts"].max() < test_df["dispatch_ts"].min()\nsmote_train = apply_smote(train_df)  # train split only',
            citation: 'Work Context: Vinayak Logistics Summer Internship (Jun–Aug 2025, 50,000+ historical rows)',
            bottleneck: 'Shuffling seasonal logistics rows via random K-fold leaks future hub demand spikes into offline accuracy while route fuel models fail in dispatch.',
            architecture: [
                'Locked chronological train/validation date cutoffs strictly ahead of scaling or SMOTE balancing.',
                'Replaced unindexed spreadsheet joins with SQL geospatial distance matrices and indexed PostgreSQL CTE star schemas.',
                'Clarified fuel optimization (-15%) honestly as an analytical model projection paired with +25% historical fleet allocation accuracy uplift.'
            ],
            stack: ['PostgreSQL CTEs', 'Statsmodels ARIMA', 'Pandas', 'Power BI DAX', 'Tableau LOD'],
            relatedLink: { label: 'Case 04: Vinayak Fleet BI', href: 'systems.html#case-vinayak-forecasting' },
            serviceLink: { label: 'Core 04: SQL & Executive BI', href: 'services.html#svc-powerbi-forecasting-suite' },
            extraLink: { label: 'Internship Record ↗', href: 'https://anurag.openfrontierlabs.tech/#experience' },
            trackOption: '3-7 Day Engineering Sprint',
            trackLabel: '50K+ SQL CTE & Time-Series BI Pipeline'
        },
        {
            id: 'dispatch-mac-persistence',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            date: 'Published Oct 2026',
            code: 'NOTE 06 · OCT 2026 · NATIVE SYSTEMS UTILITY',
            badge: 'res-syscall-trace',
            readTime: '3 min read',
            url: 'notes/macos-endpoint-persistence.html',
            title: 'Auditing macOS TCC, Quarantine & LaunchAgents with Electron + pf',
            summary: 'How Mac-SOC pairs a lightweight Electron + Node.js Express/WebSocket collector with native macOS database forensics and pf firewall controls.',
            metrics: ['Electron + Node.js + C', 'TCC & LaunchAgent Audit', 'pf Firewall Controls'],
            flow: ['TCC & Quarantine DB', 'Node.js WebSocket Feed', 'pf Firewall Rules'],
            snippetLabel: 'PF PACKET STEALTH RULE',
            snippet: 'block drop in quick on en0 proto tcp flags S/SA\n# Plus macOS pf Delayed ACK & mDNS reset helpers',
            citation: 'Source: anuragpareek016/Mac-SOC (Node.js/Express backend + Electron UI)',
            bottleneck: 'Heavy enterprise agents slow developer workstations while ad-hoc Terminal commands leave TCC permission stores and quarantine events scattered.',
            architecture: [
                'Built native Electron glass operator view communicating with Node.js (Express & WebSockets) over local IPC.',
                'Reads macOS TCC (Privacy Permissions), Quarantine Events (Gatekeeper), KnowledgeC telemetry, and LaunchDaemons/LaunchAgents.',
                'Documents kernel EndpointSecurity C daemon boundaries cleanly (full production system-extension signing requires Apple Developer Entitlements).'
            ],
            stack: ['Electron', 'JavaScript', 'Node.js', 'C / EndpointSec', 'pf Firewall'],
            relatedLink: { label: 'Case 06: Mac-SOC Utility', href: 'systems.html#case-mac-soc' },
            serviceLink: { label: 'Desktop & Security Tooling', href: 'services.html#svc-native-apps-tooling' },
            repo: 'https://github.com/anuragpareek016/Mac-SOC',
            trackOption: 'Full Production Build',
            trackLabel: 'macOS Systems Utility & Telemetry'
        }
    ];

    const TRADEOFF_DECISIONS = [
        {
            decision: 'Pandas X/Y Coordinates vs. Vision LLM OCR',
            spec: '400x vs .iterrows() · Jun 2026',
            recommended: 'Default to deterministic coordinate extraction + Pandas on digital PDFs; route strictly image scans to selective OCR fallback.',
            avoid: 'Passing 50-page digital statements through multimodal prompts invites higher latency and silent debit/credit sign errors.'
        },
        {
            decision: 'Postgres Engine RLS vs. App-Layer WHERE',
            spec: 'Zero-Leak Multi-Tenancy',
            recommended: 'Enforce tenant isolation directly in PostgreSQL policies bound to transaction-local JWT settings.',
            avoid: 'Trusting developers to remember `.filter(org_id=...)` on every future analytics query or worker script.'
        },
        {
            decision: 'Slim FastAPI Vector Index vs. Agent Chains',
            spec: '<30ms Local KNN Lookup',
            recommended: 'Use direct normalized embeddings + Pydantic schemas behind FastAPI, keeping local embed models when <300ms e2e is mandatory.',
            avoid: 'Shipping multi-hop wrapper chains on single-turn lookup paths where external API roundtrips already bound latency.'
        },
        {
            decision: 'On-Device ONNX Runtime vs. Cloud GPU API',
            spec: 'Offline Dock Execution',
            recommended: 'Quantize custom YOLOv8 models into local ONNX inference inside Flutter DDD clients for warehouse floors.',
            avoid: 'Uploading live camera frames over unstable Wi-Fi where latency stalls physical counting workflows.'
        }
    ];

    const VERIFICATION_HARNESS = [
        {
            step: 'INVARIANT 01 · ACCOUNTING MATH',
            title: 'Zero-Drift Financial Balance Checks',
            desc: 'Extracted PDF or ERP ledger rows clear automated double-entry equality checks prior to QBO/CSV/JSON export.',
            code: 'assert round(sum(debits), 2) == round(sum(credits), 2)'
        },
        {
            step: 'INVARIANT 02 · TENANT BOUNDARY',
            title: 'Cross-Tenant Intrusion Tests',
            desc: 'Pytest fixtures authenticate Tenant A and attempt forged queries against Tenant B IDs under PostgreSQL FORCE RLS enforcement.',
            code: 'assert db.execute(select(Invoice)).scalars().all() == []'
        },
        {
            step: 'INVARIANT 03 · SQL EXECUTION PLAN',
            title: 'EXPLAIN ANALYZE Ceiling Checks',
            desc: 'Analytical views and operational dashboard queries are profiled against historical table sizes before reporting rollout.',
            code: 'EXPLAIN (ANALYZE, BUFFERS) SELECT ... -- indexed CTE scan verified'
        },
        {
            step: 'INVARIANT 04 · CHRONOLOGICAL INTEGRITY',
            title: 'Zero Temporal Data Leakage',
            desc: 'Forecasting models strictly lock validation timestamps ahead of scaling or SMOTE resampling windows.',
            code: 'assert train_df["ts"].max() < test_df["ts"].min()'
        }
    ];

    window.OFLResearchCatalog = {
        TOPICS,
        DISPATCHES,
        TRADEOFF_DECISIONS,
        VERIFICATION_HARNESS
    };
})();
