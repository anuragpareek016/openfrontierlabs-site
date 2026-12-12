/* ==========================================================================
   OPENFRONTIER LABS — ENGINEERING FIELD NOTES & RESEARCH DISPATCHES CATALOG
   Structured technical dispatches, architecture tradeoffs, verified system
   invariants, and deep cross-links rendered by research_page.js.
   ========================================================================== */

(function () {
    const TOPICS = [
        { id: 'all', label: 'All Dispatches' },
        { id: 'doc-parsing', label: 'Financial PDFs & Parsing' },
        { id: 'rag-agents', label: 'RAG & LLM Determinism' },
        { id: 'data-sql', label: 'PostgreSQL & BI' },
        { id: 'edge-cv', label: 'Edge Vision & Security' }
    ];

    const DISPATCHES = [
        {
            id: 'dispatch-fintura',
            enabled: true,
            featured: true,
            topic: 'doc-parsing',
            code: 'DISPATCH 01 · DOCUMENT INTELLIGENCE & POSTGRES RLS',
            badge: 'res-coords',
            readTime: '5 min read',
            title: 'Why Deterministic Coordinate Parsing Beats Multimodal LLM Loops by 400x',
            summary: 'How Fintura replaced per-page vision prompting and fragile regex with vectorized Pandas X/Y geometry projection, selective OCR fallback, and double-entry balance checks.',
            metrics: ['400x Speedup vs Manual', '45ms P95 FastAPI', 'Debits == Credits Checked'],
            flow: ['PDF Coordinate Vectors', 'Pandas Table Reconstruction', 'Balance & RLS Gate'],
            snippetLabel: 'PYTEST LEDGER INVARIANT',
            snippet: 'assert abs(round(debits, 2) - round(credits, 2)) == 0.0\nassert rls_query(tenant_b, row_id) == []',
            bottleneck: 'Sending multi-page financial statements straight into multimodal LLMs produces 8–14 second per-page latency, intermittent column misalignment, and silent debit/credit sign flips.',
            architecture: [
                'Parse digital text PDFs directly into sorted word bounding boxes, reconstructing column boundaries with vectorized Pandas slicing instead of token-heavy prompting.',
                'Route only low-text or skewed scanned pages through calibrated OCR fallback, keeping 90%+ of multi-bank digital statements purely CPU-vectorized.',
                'Enforce double-entry ledger balance invariants and database-engine PostgreSQL Row-Level Security policies before serializing QBO, CSV, or JSON outputs.'
            ],
            stack: ['Python', 'FastAPI', 'Pandas', 'PyMuPDF', 'PostgreSQL RLS', 'Pytest'],
            relatedLink: { label: 'Case 01: Fintura Engine', href: 'systems.html#case-fintura' },
            serviceLink: { label: '02.A PDF Engines', href: 'services.html#svc-financial-pdf-engines' },
            repo: 'https://github.com/anuragpareek016/fintura',
            demo: 'https://fintura-eight.vercel.app',
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'PDF Coordinate Engine & Postgres RLS'
        },
        {
            id: 'dispatch-wrapper-rescue',
            enabled: true,
            featured: true,
            topic: 'rag-agents',
            code: 'DISPATCH 02 · RETRIEVAL & LATENCY ENGINEERING',
            badge: 'res-antiwrapper',
            readTime: '4 min read',
            title: 'The Anti-Wrapper Manifesto: Cutting LLM Latency & Spend 50–80%',
            summary: 'Tracing cold-start bloat inside chained agent wrappers and replacing unnecessary orchestration hops with pre-warmed Cosine/KNN FastAPI indices under 300ms.',
            metrics: ['<300ms Query P95', '99.9% Cloud Run Uptime', '50–80% Spend Reduction'],
            flow: ['Typed Query Schema', 'Normalized Cosine / KNN', 'Cited Pydantic Payload'],
            snippetLabel: 'DIRECT VECTOR RETRIEVAL INDEX',
            snippet: 'scores = emb_matrix @ normalize(query_vec)\ntop_k = np.argpartition(scores, -k)[-k:]',
            bottleneck: 'Heavyweight multi-agent orchestration frameworks serialize redundant prompt retries, inflate Docker images past 2 GB, and stall user requests 2–4 seconds before the first retrieved passage.',
            architecture: [
                'Profile exact per-hop latency and token consumption first; move classification, filtering, and citation formatting out of chained LLM calls into pure Python.',
                'Keep pre-warmed embedding matrices and Slim Alpine FastAPI workers stateless inside Google Cloud Run containers with strict request budgets.',
                'Gate every prompt change behind automated top-k retrieval precision regression tests so upgrades never silently drop domain recall.'
            ],
            stack: ['FastAPI', 'NumPy', 'Cosine / KNN', 'Cloud Run', 'Pydantic', 'Docker'],
            relatedLink: { label: 'Case 02: Gita AI API', href: 'systems.html#case-gita-ai' },
            serviceLink: { label: '03.B AI App Rescue', href: 'services.html#svc-ai-app-rescue' },
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'AI Wrapper Rescue & Sub-300ms RAG'
        },
        {
            id: 'dispatch-postgres-rls',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            code: 'DISPATCH 03 · DATABASE ENGINE ISOLATION',
            badge: 'res-rls-policy',
            readTime: '4 min read',
            title: 'Defense-in-Depth Multi-Tenancy with PostgreSQL Row-Level Security',
            summary: 'Why relying on ORM `.filter(org_id=...)` guarantees eventual tenant leaks — and how pushing isolation into Postgres RLS policies eliminates entire bug classes.',
            metrics: ['0 Cross-Tenant Leaks', 'JWT Session Bound', 'Pytest Intrusion Suite'],
            flow: ['JWT Claim Verified', 'SET LOCAL app.tenant_id', 'RLS Engine Enforced'],
            snippetLabel: 'POSTGRESQL ENGINE POLICY',
            snippet: "CREATE POLICY tenant_lock ON ledgers\n  USING (org_id = current_setting('app.tenant_id')::uuid);",
            bottleneck: 'One omitted WHERE predicate inside an analytical reporting endpoint or background worker can quietly expose Client A invoices to Client B.',
            architecture: [
                'Bind verified request JWT tenant claims directly to connection-scoped transaction context (`SET LOCAL app.tenant_id`) inside async SQLAlchemy middleware.',
                'Enable `FORCE ROW LEVEL SECURITY` across multi-tenant ledger and document tables so even accidental un-scoped queries return empty sets across foreign tenants.',
                'Run automated cross-tenant intrusion Pytest suites proving Tenant B sessions cannot read or mutate Tenant A primary keys.'
            ],
            stack: ['PostgreSQL RLS', 'SQLAlchemy', 'FastAPI', 'Alembic', 'JWT', 'Pytest'],
            relatedLink: { label: 'Case 01: Fintura RLS', href: 'systems.html#case-fintura' },
            serviceLink: { label: '03.A Multi-Tenant RLS', href: 'services.html#svc-postgres-rls-backends' },
            repo: 'https://github.com/anuragpareek016/fintura',
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'PostgreSQL RLS Backend Architecture'
        },
        {
            id: 'dispatch-edge-iou',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            code: 'DISPATCH 04 · EDGE COMPUTER VISION',
            badge: 'res-iou-nms',
            readTime: '4 min read',
            title: 'Calibrating YOLOv8 ONNX at IoU 0.70 for Offline Warehouse Floors',
            summary: 'Eliminating flaky dock Wi-Fi roundtrips and overlapping carton double-counts with quantized on-device ONNX inference inside a Flutter DDD client.',
            metrics: ['-40% Audit Errors', 'IoU 0.70 / Conf 0.27', '100% Offline Capable'],
            flow: ['Camera Tensor', 'Quantized YOLOv8 ONNX', 'Calibrated NMS Filter'],
            snippetLabel: 'ONNX POST-PROCESS THRESHOLD',
            snippet: 'boxes = non_max_suppression(\n  preds, conf_thres=0.27, iou_thres=0.70\n)',
            bottleneck: 'Default COCO NMS thresholds double-count densely stacked cardboard cartons under uneven loading-dock lighting while cloud frame uploads stall on weak warehouse Wi-Fi.',
            architecture: [
                'Fine-tuned YOLOv8 detection weights on angled pallet and stacked carton geometry, exported to quantized ONNX Runtime for consistent mobile frame latency.',
                'Empirically swept NMS IoU (`0.70`) and confidence (`0.27`) operating curves to prevent suppressions on adjacent boxes without generating duplicate ghost boxes.',
                'Isolated hardware capture from local persistence inside Flutter Riverpod DDD repositories so audit sessions queue offline and reconcile cleanly when back online.'
            ],
            stack: ['YOLOv8', 'ONNX Runtime', 'Flutter DDD', 'OpenCV', 'FastAPI'],
            relatedLink: { label: 'Case 03: Logistics Vision AI', href: 'systems.html#case-logistics-vision' },
            serviceLink: { label: '05.A Edge Vision', href: 'services.html#svc-edge-computer-vision' },
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            demo: 'https://logistics-vision-ai.vercel.app',
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Offline Edge YOLOv8 Calibration'
        },
        {
            id: 'dispatch-forecast-leakage',
            enabled: true,
            featured: false,
            topic: 'data-sql',
            code: 'DISPATCH 05 · TIME-SERIES & EXECUTIVE BI',
            badge: 'res-leakage-guard',
            readTime: '5 min read',
            title: 'Eliminating Temporal Leakage in 50K+ Row ARIMA Freight Forecasts',
            summary: 'Structuring rolling chronological backtests, indexed PostgreSQL CTE route warehouses, and DAX scorecards across 50,000+ dispatch rows without look-ahead bias.',
            metrics: ['50,000+ Rows Modeled', '+25% Forecast Accuracy', '-15% Projected Fuel'],
            flow: ['50K+ Dispatch CSVs', 'Indexed SQL Route CTEs', 'SARIMA + Power BI DAX'],
            snippetLabel: 'CHRONOLOGICAL SPLIT GUARDRAIL',
            snippet: 'assert train_df["dispatch_ts"].max() < test_df["dispatch_ts"].min()\nsmote_train = apply_smote(train_df)  # train split only',
            bottleneck: 'Random K-fold splits and full-table resampling leak future holiday seasonality into validation metrics, making offline accuracy look artificial while live route planning misses spikes.',
            architecture: [
                'Built chronological train/validation windows strictly before applying scaling or SMOTE class balancing on skewed corridor dispatches.',
                'Replaced unindexed ad-hoc joins and multi-tab spreadsheet VLOOKUPs with materialized PostgreSQL CTE star schemas.',
                'Wired validated Statsmodels ARIMA/SARIMA projections directly into drill-down Power BI DAX and Tableau LOD executive scorecards.'
            ],
            stack: ['PostgreSQL CTEs', 'Statsmodels ARIMA', 'Pandas', 'Power BI DAX', 'Tableau LOD'],
            relatedLink: { label: 'Case 04: Vinayak Fleet BI', href: 'systems.html#case-vinayak-forecasting' },
            serviceLink: { label: '04.A Forecasting & BI', href: 'services.html#svc-forecasting-optimization' },
            demo: '//anurag.openfrontierlabs.tech',
            trackOption: 'Power BI / SQL Analytics Suite',
            trackLabel: '50K+ SQL CTE & Time-Series BI Pipeline'
        },
        {
            id: 'dispatch-mac-persistence',
            enabled: true,
            featured: false,
            topic: 'edge-cv',
            code: 'DISPATCH 06 · NATIVE SYSTEMS & TELEMETRY',
            badge: 'res-syscall-trace',
            readTime: '3 min read',
            title: 'Sub-50ms macOS Process & LaunchAgent Persistence Telemetry',
            summary: 'Inspecting running binaries, code-signing signatures, and LaunchDaemon plists without heavy enterprise daemon overhead using surgical Python telemetry and pf containment.',
            metrics: ['<50ms Poll Latency', 'LaunchAgent Auditing', 'pf Firewall Isolation'],
            flow: ['Process & Plist Scan', 'Signature Anomaly Check', 'pf Rule Quarantine'],
            snippetLabel: 'PF QUARANTINE RULE GENERATION',
            snippet: 'block drop out quick proto { tcp, udp } from any to <blocked_pid>',
            bottleneck: 'Developer workstations either run zero local persistence diagnostics or bog down under 15%+ CPU overhead from monolithic commercial endpoint suites.',
            architecture: [
                'Polls active process metadata, parent PID trees, and LaunchAgent/LaunchDaemon plists on sub-50ms lightweight intervals in Python.',
                'Verifies code-signing status and unexpected background persistence entries while filtering known Apple and toolchain binaries cleanly.',
                'Provides single-action pf packet filter rule generation to quarantine anomalous outbound traffic without killing investigative state.'
            ],
            stack: ['macOS Security', 'Python', 'LaunchAgents', 'pf Firewall', 'Process Telemetry'],
            relatedLink: { label: 'Case 06: Mac-SOC Utility', href: 'systems.html#case-mac-soc' },
            serviceLink: { label: '05.B Native Utilities', href: 'services.html#svc-native-apps-tooling' },
            repo: 'https://github.com/anuragpareek016/Mac-SOC',
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'macOS Systems Utility & Telemetry'
        }
    ];

    const TRADEOFF_DECISIONS = [
        {
            decision: 'Pandas X/Y Coordinates vs. Vision LLM OCR',
            spec: '400x Throughput Gain',
            recommended: 'Default to deterministic coordinate extraction + Pandas on digital PDFs; route only image scans to OCR fallback.',
            avoid: 'Passing 50-page digital statements through vision LLMs burns tokens and invites random ledger sign flips.'
        },
        {
            decision: 'Postgres Engine RLS vs. App-Layer WHERE',
            spec: 'Zero-Leak Multi-Tenancy',
            recommended: 'Lock tenant isolation directly in PostgreSQL policies bound to transaction-local JWT settings.',
            avoid: 'Trusting developers to remember `.filter(org_id=...)` on every future analytics query or cron script.'
        },
        {
            decision: 'Slim FastAPI Vector Index vs. Agent Chains',
            spec: '<300ms P95 SLA',
            recommended: 'Use direct normalized embeddings + Pydantic schemas behind AsyncIO FastAPI on Cloud Run.',
            avoid: 'Shipping multi-hop wrapper chains for single-turn semantic search or structured data lookup.'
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
            desc: 'Every extracted PDF or ERP ledger batch passes automated double-entry equality assertions before export or database commit.',
            code: 'assert round(sum(debits), 2) == round(sum(credits), 2)'
        },
        {
            step: 'INVARIANT 02 · TENANT BOUNDARY',
            title: 'Cross-Tenant Intrusion Tests',
            desc: 'Pytest fixtures authenticate Tenant A and attempt forged queries against Tenant B IDs under live PostgreSQL RLS enforcement.',
            code: 'assert db.execute(select(Invoice)).scalars().all() == []'
        },
        {
            step: 'INVARIANT 03 · SQL EXECUTION PLAN',
            title: 'Mandatory EXPLAIN ANALYZE Ceiling',
            desc: 'Analytical views and operational dashboard queries are benchmarked against 50K+ row fixtures to eliminate sequential scan regressions.',
            code: 'EXPLAIN (ANALYZE, BUFFERS) SELECT ... -- < 25ms CTE target'
        },
        {
            step: 'INVARIANT 04 · RETRIEVAL GROUNDING',
            title: 'Top-k RAG Recall & Schema Validation',
            desc: 'Every RAG endpoint runs seeded benchmark queries verifying deterministic JSON citations and sub-300ms P95 timing on staging.',
            code: 'assert resp.p95_ms < 300 and set(expected_ids) <= set(cited_ids)'
        }
    ];

    window.OFLResearchCatalog = {
        TOPICS,
        DISPATCHES,
        TRADEOFF_DECISIONS,
        VERIFICATION_HARNESS
    };
})();
