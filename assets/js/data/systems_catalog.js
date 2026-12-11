/* ==========================================================================
   OPENFRONTIER LABS — SHIPPED SYSTEMS & CASE STUDIES CATALOG
   7 production engineering case studies with verified metrics, architecture
   pipelines, bottlenecks, execution blueprints, and service cross-links.
   ========================================================================== */

(function () {
    const DOMAINS = [
        { id: 'all', label: 'All Systems' },
        { id: 'doc-fintech', label: 'PDF & FinTech' },
        { id: 'ai-agents', label: 'AI & RAG' },
        { id: 'data-bi', label: 'SQL & BI' },
        { id: 'vision-native', label: 'Edge CV & Native' },
        { id: 'security', label: 'Security Telemetry' }
    ];

    const SYSTEMS = [
        {
            id: 'fintura',
            enabled: true,
            featured: true,
            domain: 'doc-fintech',
            code: 'FINTECH · ENGINE',
            badge: 'pdf-throughput',
            title: 'Fintura — Financial PDF & RLS Platform',
            tagline: 'Vectorized Python/FastAPI bank statement extraction delivering 400x parsing throughput at 45ms API latency with engine-enforced PostgreSQL Row-Level Security.',
            metrics: ['400x Speedup vs Manual', '45ms P95 FastAPI', '100% Postgres RLS Isolation'],
            flow: ['Multi-Bank Statements', 'Vectorized Pandas + OCR', 'Validated QBO / CSV / JSON'],
            bottleneck: 'Accounting teams were burning 10+ hours weekly on brittle regex scripts and slow per-page LLM loops that hallucinated negative balances across complex multi-page tables.',
            architecture: [
                'Engineered a two-stage parser combining vectorized Pandas column coordinate reconstruction with calibrated OCR fallback strictly on scanned image pages.',
                'Enforced multi-tenant data isolation inside PostgreSQL via Row-Level Security policies bound to verified JWT tenant claims per transaction.',
                'Added double-entry accounting balance assertions (Total Debits == Credits) validating every row prior to QBO, CSV, or JSON serialization.'
            ],
            proofSnippet: {
                title: 'postgres_rls_and_ledger_invariant.sql',
                lines: [
                    '-- Engine-enforced tenant isolation (PostgreSQL)',
                    'CREATE POLICY tenant_isolation ON ledger_entries',
                    "  USING (tenant_id = current_setting('app.tenant_id')::uuid);",
                    '',
                    '# Double-entry Python assertion prior to QBO/JSON export',
                    'assert round(sum_debits, 2) == round(sum_credits, 2)'
                ]
            },
            stack: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL RLS', 'Docker', 'Pytest'],
            repo: 'https://github.com/anuragpareek016/fintura',
            demo: 'https://fintura-eight.vercel.app',
            relatedService: {
                label: 'Vectorized Bank Statement Engines',
                href: 'services.html#svc-financial-pdf-engines'
            },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Similar to Fintura Financial PDF Engine'
        },
        {
            id: 'gita-ai',
            enabled: true,
            featured: false,
            domain: 'ai-agents',
            code: 'SEMANTIC RAG · CLOUD RUN',
            badge: 'rag-latency',
            title: 'Gita AI API — Semantic RAG Microservice',
            tagline: 'Stateless Dockerized semantic search and Retrieval-Augmented Generation microservice running under 300ms latency at 99.9% uptime on Google Cloud Run.',
            metrics: ['<300ms Query P95', '99.9% Service Uptime', 'Zero Wrapper Bloat'],
            flow: ['Natural Language Query', 'Cosine / KNN Vector Lookup', 'Grounded Cited Response'],
            bottleneck: 'Exact keyword search failed to match paraphrased conceptual questions, while heavyweight orchestration frameworks inflated cold-start times to 2–4 seconds.',
            architecture: [
                'Eliminated bloated chain wrappers in favor of a lean FastAPI embedding index using normalized Cosine Similarity and KNN vector ranking.',
                'Pre-warmed serialized embeddings inside slim Alpine/Python Docker images deployed to Cloud Run with strict Pydantic request/response schemas.',
                'Built automated Pytest retrieval precision regression checks ensuring top-k factual grounding across deployments.'
            ],
            stack: ['Python', 'FastAPI', 'Vector Embeddings', 'Cosine / KNN', 'Cloud Run', 'Docker'],
            repo: 'https://github.com/anuragpareek016/gita-ai-api',
            relatedService: {
                label: 'Production Semantic Search & RAG APIs',
                href: 'services.html#svc-rag-microservices'
            },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Similar to Gita AI Semantic RAG API'
        },
        {
            id: 'logistics-vision',
            enabled: true,
            featured: true,
            domain: 'vision-native',
            code: 'EDGE VISION · YOLOV8',
            badge: 'edge-vision',
            title: 'Logistics Vision AI — Edge Carton Auditor',
            tagline: 'Offline-first Flutter DDD mobile client executing quantized YOLOv8/ONNX inference on warehouse floors with calibrated IoU (0.70) and 40% lower error variance.',
            metrics: ['-40% Audit Error Variance', 'IoU 0.70 / Conf 0.27', 'Zero Cloud Latency'],
            flow: ['Device Camera Frame', 'On-Device YOLOv8 ONNX', 'Offline Sync Queue'],
            bottleneck: 'Warehouse loading bays had unreliable Wi-Fi and high manual miscount rates, making cloud-roundtrip vision APIs too slow and expensive per frame.',
            architecture: [
                'Quantized and calibrated a domain YOLOv8 object detector exported to ONNX Runtime for predictable edge inference speed.',
                'Tuned NMS Intersection-over-Union (0.70) and confidence (0.27) thresholds against stacked carton lighting conditions to eliminate double counting.',
                'Built a Clean Architecture Flutter (Riverpod DDD) app storing local audit sessions offline before batch syncing via FastAPI.'
            ],
            proofSnippet: {
                title: 'calibrated_onnx_nms_profile.json',
                lines: [
                    '{',
                    '  "runtime": "YOLOv8 Quantized ONNX (Offline)",',
                    '  "nms_iou_threshold": 0.70,',
                    '  "confidence_cutoff": 0.27,',
                    '  "sync": "Riverpod DDD Queue -> FastAPI"',
                    '}'
                ]
            },
            stack: ['YOLOv8', 'ONNX Runtime', 'Flutter DDD', 'FastAPI', 'OpenCV'],
            repo: 'https://github.com/anuragpareek016/Logistics-Vision-AI',
            demo: 'https://logistics-vision-ai.vercel.app',
            relatedService: {
                label: 'Offline-First Edge Computer Vision',
                href: 'services.html#svc-edge-computer-vision'
            },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Similar to Logistics Vision Edge CV'
        },
        {
            id: 'vinayak-forecasting',
            enabled: true,
            featured: false,
            domain: 'data-bi',
            code: 'FORECASTING · EXECUTIVE BI',
            badge: 'fleet-forecast',
            title: 'Vinayak Fleet & Demand Analytics Suite',
            tagline: 'Time-series demand modeling (ARIMA/SARIMA) and PostgreSQL route optimization across 50,000+ logistics records (+25% forecast accuracy, -15% projected fuel cost).',
            metrics: ['50,000+ Records Modeled', '+25% Fleet Accuracy', '-15% Projected Fuel Cost'],
            flow: ['50K+ Dispatch Records', 'ARIMA + SQL Route CTEs', 'Power BI / Tableau KPI'],
            bottleneck: 'Manual static spreadsheet averages misallocated vehicles across regional hubs, masking seasonal spikes and inflating route fuel burn.',
            architecture: [
                'Constructed reproducible Python Pandas and PostgreSQL CTE pipelines cleaning 50,000+ historical shipment rows without temporal leakage.',
                'Modeled seasonal freight patterns using Statsmodels ARIMA/SARIMA and addressed skewed classes via SMOTE resampling.',
                'Published executive Power BI DAX and Tableau LOD scorecards tracking route utilization and forecast accuracy daily.'
            ],
            stack: ['Python', 'Statsmodels ARIMA', 'PostgreSQL CTEs', 'Power BI DAX', 'Tableau LOD'],
            demo: 'https://anurag.openfrontierlabs.tech',
            relatedService: {
                label: 'Demand Forecasting & Executive BI',
                href: 'services.html#svc-forecasting-optimization'
            },
            trackOption: 'Power BI / SQL Analytics Suite',
            trackLabel: 'Similar to 50K+ Fleet Forecasting & BI'
        },
        {
            id: 'flipbook-reader',
            enabled: true,
            featured: false,
            domain: 'vision-native',
            code: 'NATIVE GPU · DESKTOP',
            badge: 'service-android',
            title: 'FlipBook Reader — Native 3D PDF Engine',
            tagline: 'Cross-platform macOS and Windows native PDF reader rendering tactile spring-damped 3D page curls, dynamic fold shadows, and instant viewport caching.',
            metrics: ['60fps GPU Curl', 'macOS + Windows Native', 'Zero Page-Flip Lag'],
            flow: ['Local PDF Stream', 'Spring Mesh & Shadow Shader', '60fps Native Reader'],
            bottleneck: 'Standard browser PDF viewers felt flat and sluggish on dense technical volumes without tactile visual spatial orientation across spreads.',
            architecture: [
                'Implemented spring-damped vertex deformation curves driving realistic page-turn physics and soft fold lighting gradients.',
                'Built sliding-window background page rasterization so adjacent spreads render instantaneously without main-thread frame drops.',
                'Packaged lightweight native distributions separately for macOS and Windows desktops.'
            ],
            stack: ['macOS', 'Windows', '3D GPU Curl', 'PDF Engine', 'Native Desktop'],
            repo: 'https://github.com/anuragpareek016/flipbook-reader',
            demo: 'https://github.com/anuragpareek016/flipbook-reader-windows',
            relatedService: {
                label: 'Native Apps & Desktop Utilities',
                href: 'services.html#svc-native-apps-tooling'
            },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Similar to FlipBook Native Desktop Build'
        },
        {
            id: 'mac-soc',
            enabled: true,
            featured: false,
            domain: 'security',
            code: 'ENDPOINT TELEMETRY',
            badge: 'service-rescue',
            title: 'Mac-SOC — Endpoint Telemetry Utility',
            tagline: 'Lightweight macOS endpoint security monitor delivering sub-50ms process inspection, LaunchAgent persistence auditing, and automated pf firewall quarantine.',
            metrics: ['<50ms Process Poll', 'Persistence Audit', 'Automated pf Lock'],
            flow: ['macOS Process & Network', 'Anomaly & LaunchAgent Check', 'pf Firewall Quarantine'],
            bottleneck: 'Enterprise SIEM agents are heavy on developer workstations while leaving quick local persistence diagnostics blind without manual CLI hunting.',
            architecture: [
                'Engineered low-overhead Python telemetry collectors inspecting active processes, unsigned binaries, and LaunchAgent/LaunchDaemon plists under 50ms.',
                'Integrated one-click network quarantine workflows generating clean pf packet-filter rules on suspicious outbound processes.',
                'Designed a focused operator interface highlighting persistence anomalies cleanly without noisy false-positive alert fatigue.'
            ],
            stack: ['macOS Security', 'Python', 'Telemetry', 'pf Firewall', 'Process Auditing'],
            repo: 'https://github.com/anuragpareek016/Mac-SOC',
            relatedService: {
                label: 'Native Utilities & Security Tooling',
                href: 'services.html#svc-native-apps-tooling'
            },
            trackOption: 'Edge CV / Full-Stack Build',
            trackLabel: 'Similar to Mac-SOC Security Telemetry Utility'
        },
        {
            id: 'telegram-ai-bot',
            enabled: true,
            featured: false,
            domain: 'ai-agents',
            code: 'ASYNC WORKERS',
            badge: 'pillar-ai',
            title: 'Telegram AI Bot — Async Agentic Assistant',
            tagline: 'High-concurrency asynchronous Telegram bot powered by aiogram and Gemini with clean command routers, session memory, and rate-limit safety guards.',
            metrics: ['100% Async Event Loop', 'Per-User Throttling', 'Modular Command Router'],
            flow: ['Telegram Webhook / Poll', 'aiogram State & Guard', 'Gemini Structured Reply'],
            bottleneck: 'Synchronous chatbot scripts block concurrent users on LLM waits and break unpredictably under burst command traffic.',
            architecture: [
                'Built fully non-blocking async handlers in Python aiogram separating middleware validation, session state lookups, and upstream Gemini calls.',
                'Added explicit per-user rate limits, command fallback recovery, and clean structured formatting for mobile chat legibility.',
                'Structured modular router handlers so new workflow triggers plug in without touching core bot plumbing.'
            ],
            stack: ['Python', 'aiogram', 'Gemini API', 'AsyncIO', 'Session Routing'],
            repo: 'https://github.com/anuragpareek016/telegram-ai-bot',
            relatedService: {
                label: 'Async Telegram & WhatsApp Agents',
                href: 'services.html#svc-async-channel-bots'
            },
            trackOption: 'AI Automation / FastAPI Sprint',
            trackLabel: 'Similar to Async Telegram AI Agent'
        }
    ];

    const BENCHMARK_LEDGER = [
        {
            system: 'Fintura PDF Engine',
            metric: '400x Throughput · 45ms P95',
            method: 'Vectorized Pandas geometry vs per-page OCR/LLM prompting',
            invariant: 'Double-entry balance check (Debits == Credits) + Postgres RLS'
        },
        {
            system: 'Gita AI Semantic API',
            metric: '<300ms Latency · 99.9% Uptime',
            method: 'Direct normalized Cosine/KNN FastAPI index on Google Cloud Run',
            invariant: 'Pytest retrieval top-k fixtures + Pydantic schema enforcement'
        },
        {
            system: 'Vinayak Fleet Analytics',
            metric: '+25% Accuracy · -15% Fuel',
            method: 'Statsmodels ARIMA/SARIMA + PostgreSQL CTE route modeling (50K+ rows)',
            invariant: 'Chronological train/validation split (zero future leakage)'
        },
        {
            system: 'Logistics Vision AI',
            metric: '-40% Counting Variance',
            method: 'On-device quantized YOLOv8 ONNX at calibrated IoU 0.70 / Conf 0.27',
            invariant: '100% offline inference without cloud frame dependency'
        }
    ];

    window.OFLSystemsCatalog = {
        DOMAINS,
        SYSTEMS,
        BENCHMARK_LEDGER
    };
})();
