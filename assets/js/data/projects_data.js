const projectsData = [
    {
        "typeLabel": "Studio Product · Un-archived",
        "title": "Fintura · Financial PDF & RLS Platform",
        "desc": "Vectorized Python/FastAPI bank statement extraction into QBO, CSV & JSON achieving 400x parsing throughput vs. row-by-row .iterrows() (~45ms local API on statement fixtures) with PostgreSQL RLS.",
        "stack": ["Python", "FastAPI", "Postgres RLS", "Docker"],
        "repo": "https://github.com/anuragpareek016/fintura",
        "dossier": "systems.html#case-fintura"
    },
    {
        "typeLabel": "Studio R&D Prototype",
        "title": "Logistics Vision AI (SmartLoad) · Edge CV",
        "desc": "Offline-first Flutter DDD + quantized YOLOv8/ONNX carton counting prototype calibrated at IoU 0.70 / conf 0.27 (-40% counting variance in lab benchmark tests vs. uncalibrated baseline).",
        "stack": ["Flutter DDD", "YOLOv8", "ONNX", "FastAPI"],
        "repo": "https://github.com/anuragpareek016/Logistics-Vision-AI",
        "dossier": "systems.html#case-logistics-vision"
    },
    {
        "typeLabel": "Personal Build · Educational",
        "title": "Gita AI API · Semantic RAG Engine",
        "desc": "Dockerized FastAPI Cosine Similarity & KNN semantic vector search API (~500–1200ms end-to-end bounded by external embedding calls; local matrix math <30ms).",
        "stack": ["Python", "FastAPI", "Vector KNN", "Docker"],
        "repo": "https://github.com/anuragpareek016/gita-ai-api",
        "dossier": "systems.html#case-gita-ai"
    },
    {
        "typeLabel": "Prior Industry Engagement · Vinayak Logistics (2025)",
        "title": "Vinayak Fleet & Demand Analytics Suite",
        "desc": "Modeled 50,000+ historical shipment rows with Statsmodels ARIMA and SQL route CTEs, raising fleet allocation accuracy +25% with a -15% projected fuel model and Power BI DAX KPIs.",
        "stack": ["Python", "Statsmodels", "PostgreSQL CTEs", "Power BI DAX"],
        "dossier": "systems.html#case-vinayak-forecasting"
    },
    {
        "typeLabel": "Studio Build · Open Source",
        "title": "FlipBook Reader · Native 3D PDF Engine",
        "desc": "Local offline macOS & Windows 3D GPU PDF reader featuring spring-damped 60fps page-curl physics, dynamic fold shadows, and adjacent-page viewport caching.",
        "stack": ["macOS", "Windows", "GPU Curl", "Offline Reader"],
        "repo": "https://github.com/anuragpareek016/flipbook-reader",
        "dossier": "systems.html#case-flipbook-reader"
    },
    {
        "typeLabel": "Personal Security Tool",
        "title": "Mac-SOC · Endpoint Telemetry Utility",
        "desc": "macOS desktop security monitor built with Electron, Node.js, C/EndpointSecurity helpers, and pf packet-filter automation for LaunchAgent persistence & DNS auditing.",
        "stack": ["Electron", "Node.js", "C / EndpointSec", "pf Firewall"],
        "repo": "https://github.com/anuragpareek016/Mac-SOC",
        "dossier": "systems.html#case-mac-soc"
    },
    {
        "typeLabel": "Personal Build · Un-archived",
        "title": "Telegram AI Bot · Async Agentic Assistant",
        "desc": "Asynchronous Telegram conversational bot built with Python 3.11, aiogram 2.x, Google Gemini API, persistent SQLite3 session storage, and Pytest handler mocks.",
        "stack": ["Python", "aiogram", "Gemini API", "SQLite3"],
        "repo": "https://github.com/anuragpareek016/telegram-ai-bot",
        "dossier": "systems.html#case-telegram-ai-bot"
    }
];
