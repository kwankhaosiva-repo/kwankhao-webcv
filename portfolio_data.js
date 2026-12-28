/* Auto-generated Portfolio Dataset for Kwankhao Sivasomboon */
window.PORTFOLIO_DATA = {
  "resume": {
    "name": "Kwankhao Sivasomboon",
    "title": "AI Engineer",
    "headline": "AI Engineer · Computer Vision · GenAI/RAG · Backend & Cloud",
    "photo": "assets/profile_photo.png",
    "contact": {
      "email": "Kwankhaosiva@gmail.com",
      "phone": "(+66) 95-959-6921",
      "linkedin": "https://linkedin.com/in/kwankhao-sivasomboon",
      "github": "https://github.com/kwankhaosiva-repo",
      "website": "https://kwankhaosiva-repo.github.io/kwankhao-webcv/",
      "location": "Bangkok, Thailand"
    },
    "summary": "AI Engineer experienced in designing and shipping computer vision pipelines, RAG applications, and backend AI services in Python. Focused on solving real operational constraints across edge CPUs and Google Cloud, from model selection and architecture design to automated validation.",
    "skills": {
      "programming": [
        "Python",
        "SQL",
        "Pandas",
        "NumPy",
        "MATLAB"
      ],
      "computer_vision": [
        "PyTorch",
        "OpenCV",
        "YOLO",
        "Object Detection",
        "OCR",
        "OpenVINO",
        "ONNX Runtime"
      ],
      "genai_rag": [
        "LLM Applications",
        "RAG",
        "LangGraph",
        "Multi-Agent Systems",
        "Ollama",
        "Embeddings",
        "BM25",
        "Pinecone"
      ],
      "backend_cloud": [
        "FastAPI",
        "REST APIs",
        "Docker",
        "Google Cloud Run",
        "MySQL",
        "DuckDB",
        "SQLite",
        "BigQuery",
        "Firestore"
      ],
      "data_automation": [
        "Playwright",
        "API Fuzzing",
        "Postman Collections",
        "ETL Pipelines",
        "GA4 / GSC APIs"
      ],
      "geospatial_3d": [
        "Satellite Remote Sensing (NDVI / EVI)",
        "Drone Aerial Imagery",
        "SICK TEMS 3D LiDAR",
        "Three.js 3D Web",
        "Open3D / Trimesh",
        "QGIS"
      ]
    },
    "experience": [
      {
        "role": "AI Engineer",
        "company": "Yourhome Platform",
        "period": "Mar 2026 – Aug 2026",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Designed an edge-to-cloud workplace monitoring PoC for a 100-camera requirement, moving pose and face recognition (YOLO, ArcFace, OpenVINO) onto local CPUs to avoid cloud GPU costs; validated on 2 live cameras and 10 subjects using 8-angle enrollment.",
          "Solved slow local speech recognition by moving Thai/English voice search to a cloud FastAPI service (Groq Whisper, Llama 3.3, Gemini fallback), mapping spoken queries into 42 structured search fields in ~2–3s.",
          "Standardized unstructured real estate listings across 5 Firestore databases using 3 Cloud Run services, pairing Gemini Vision (room color, style, and cover-photo ranking) with deterministic fallback rules and image deduplication so the pipeline stayed reliable when AI calls failed.",
          "Replaced slow manual regression testing with an automated Python API and MySQL audit suite covering 3 API versions (846–876 test calls) against local scoring rules, cutting validation time from 1–4 hours to 15–30 minutes.",
          "Consolidated production MySQL logs, GA4, and Search Console into an automated daily analytics pipeline on Cloud Run and Firestore, adding session grouping and bot filtering (removing up to 84.6% Googlebot traffic on sampled days) to give executives clean funnel metrics."
        ]
      },
      {
        "role": "AI Engineer (Project-based)",
        "company": "TELEWORK INTEGRATION COMPANY LIMITED",
        "period": "Project engagements: Sep 2025 & Sep 2026 – Present",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Architected a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to ingest binary 3D LiDAR streams from SICK TEMS hardware and forward JSON telemetry to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), keeping storage compact (~20–50 KB/vehicle) with SQLite WAL and automated purging for GPU-less VMware hosts.",
          "Developed a Thai and Lao license plate recognition system in PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy across validation benchmarks.",
          "Exported Lao recognition models to ONNX for integration into existing transportation software, and rebuilt the Thai pipeline on commercially permissive models to run at ~200ms per plate on standard CPUs.",
          "Developing a highway camera module to detect vehicles crossing or straddling lane markings."
        ]
      },
      {
        "role": "AI & Geospatial Intern",
        "company": "Sky Visual Imaging Venture Company Ltd. (SKYVIV)",
        "period": "May 2024 – Jul 2024",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.",
          "Trained Random Forest and Gradient Boosting regression models in MATLAB to predict agricultural crop yield from multispectral and geospatial data."
        ]
      }
    ],
    "education": [
      {
        "institution": "Chulalongkorn University, Thailand",
        "degree": "B.Eng. Survey Engineering",
        "period": "2021 – 2025",
        "coursework": []
      }
    ],
    "projects": [
      {
        "name": "TeleBI: Local AI Business Intelligence Assistant",
        "type": "Personal Project (Demo) • Local-First AI",
        "period": "Dec 2026 – Present",
        "bullet": "Designed a 100% local AI BI studio (FastAPI, React, DuckDB, Ollama Qwen3 14B) so organizations can query 200K+ Weigh-In-Motion records in Thai or English without sending data off-premise, adding read-only SQL validation, 23 standard report templates, and fast SQL-based dashboard filters."
      },
      {
        "name": "Thai Legal Advisory Assistant",
        "type": "Personal Project • Hybrid RAG & LLMs",
        "period": "Mar 2026 – Sep 2026",
        "bullet": "Built a multi-channel Thai legal RAG chatbot (Web, LINE, Discord, CLI) indexing 660,000+ statutory vectors on Pinecone within free-tier limits, combining colloquial query rewriting, hybrid search (dense vectors + Thai BM25), and 4-provider LLM failover on Cloud Run."
      },
      {
        "name": "Multi-Agent Financial Research Assistant",
        "type": "Personal Project • Multi-Asset AI & Cloud",
        "period": "Dec 2025 – Dec 2026",
        "bullet": "Engineered a serverless multi-asset research bot (Stocks, Gold, Forex, Crypto) on Cloud Run and Firestore that runs all technical indicators and 1–2% risk sizing in Python/Pandas before LLM interpretation, using shared API caching (2 macro calls/day) and 8-provider failover; verified with 65 automated tests."
      }
    ],
    "additional": [
      "TOEIC: 580",
      "Freelance Musician: Performed in a band for paid events; developed teamwork and presentation skills."
    ],
    "competitions": [
      {
        "name": "Hackathon: Sustainability Waste Management",
        "role": "Team Member & AI Solution",
        "description": "Designed a waste management solution in a sustainability-focused competition."
      },
      {
        "name": "TheChallengerXKrungsri FinTech Case",
        "role": "Team Member & FinTech Proposition",
        "description": "Developed a FinTech value proposition tailored for Gen Z users."
      }
    ]
  },
  "companyProjects": [
    {
      "id": "stafflenz-ai-worker-monitor",
      "title": "StaffLenz AI: Edge-to-Cloud Workplace Activity & Face Recognition (PoC)",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Edge-to-cloud CV PoC validated on 2 live cameras (USB/RTSP) and 10 subjects (8 reference photos each) targeting 100 cameras",
      "shortSummary": "Edge-to-cloud workplace vision PoC using YOLOv11n-Pose (OpenVINO FP16), InsightFace ArcFace (512D ONNX), ByteTrack, and PolygonZone.",
      "fullDescription": "Built an edge-to-cloud computer vision PoC and architecture blueprint at Yourhome targeting 100 CCTV streams and 100 workers, validated end-to-end across 2 live cameras (USB webcam and RTSP IP camera) and 10 subjects (8 reference photos per person across frontal, side, and downward-tilt angles). Replaced legacy dlib (128D) with InsightFace buffalo_l (ArcFace 512D via ONNX Runtime) paired with YOLOv11n-Pose (Intel OpenVINO FP16 IR) on edge CPUs. Stabilized tracking and RTSP streams using supervision.ByteTrack (60-frame buffer), EMA box smoothing, pose-keypoint ghost filtering, async ThreadPoolExecutor face recognition, and FFmpeg low-delay buffer flushing. Integrated supervision.PolygonZone desk monitoring, SSE live dashboard updates, local-first activity logging, Firestore, Cloud Run, and a 1-click Ngrok dynamic stream bridge.",
      "highlights": [
        "CPU-optimized PoC inference pairing YOLOv11n-Pose (Intel OpenVINO FP16 IR) with InsightFace buffalo_l (ArcFace 512D / ONNX Runtime)",
        "Replaced dlib (128D) with ArcFace (512D), pose/blur/yaw quality gates, 0.97 embedding dedupe, and adaptive cosine matching (0.35-0.36 base, 0.04 margin)",
        "Stabilized multi-person tracking via supervision.ByteTrack (track_buffer=60), EMA smoothing (alpha=0.65, hold=0.85s), and async ThreadPoolExecutor face ID",
        "Desk zone state machine (WORKING/IDLE/SLEEPING/WRONG_WORKER/ABSENT) using supervision.PolygonZone (3-anchor OR)",
        "Multi-tenant FastAPI + Cloud Firestore + GCP Cloud Run dashboard with SSE live events and 1-click Ngrok-to-Firestore dynamic tunnel sync",
        "Streamlined Docker builds by removing dlib/cmake/build-essential and using PyTorch CPU wheel (~150 MB vs ~2.5 GB CUDA wheel)"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "YOLOv11n-Pose",
        "InsightFace (ArcFace 512D)",
        "OpenVINO (FP16)",
        "ONNX Runtime",
        "OpenCV",
        "Supervision (ByteTrack / PolygonZone)",
        "SSE",
        "Firestore",
        "Cloud Run",
        "Docker",
        "Ngrok"
      ],
      "featured": true
    },
    {
      "id": "yourhome-analysis-db",
      "title": "YourHome Behavioral Analytics ETL & Executive BI Platform",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Automated daily behavioral ETL (AWS RDS MySQL + GA4 + GSC -> zlib Firestore) filtering up to 84.6% Googlebot noise on sampled days",
      "shortSummary": "Automated behavioral analytics pipeline consolidating AWS RDS MySQL api_logs, GA4, and Search Console into a C-level Cloud Run dashboard.",
      "fullDescription": "Built an automated end-to-end first-party behavioral analytics and BI platform at Yourhome consolidating 3+ months of user journeys, demographics, search intents, and click flows for C-level stakeholders. Orchestrated daily at 08:00 Asia/Bangkok via Cloud Scheduler calling FastAPI on GCP Cloud Run (2Gi RAM, 1800s timeout). Connects to AWS RDS MySQL (your_true_home) via EC2 SSH bastion using key-action IP pre-filtering and DataFrame slimming (dropping large JSON response blobs with explicit GC) to stay within 2 GiB RAM. Applies 30-minute inactivity sessionization, 5-second burst debouncing, 3-tier geocoding fallback (Firestore cache -> offline Bangkok districts -> OSM Nominatim), and two-layer bot filtering synced with official OpenAI crawler feeds (GPTBot, OAI-SearchBot, ChatGPT-User) plus search-engine CIDR rules (removing up to 84.6% Googlebot noise on sampled high-traffic days). Splits and zlib-compresses large arrays into Cloud Firestore documents to bypass the 1 MiB document limit.",
      "highlights": [
        "Automated daily ETL (Cloud Scheduler -> FastAPI Cloud Run 2Gi) ingesting AWS RDS MySQL api_logs (via EC2 SSH bastion), GA4 Data API, and GSC API",
        "Behavioral modeling in Python/Pandas: 30-minute session splits, 5-second burst merging, and hierarchical action prioritization",
        "Memory & storage optimization: key-action IP pre-filtering, slim_api_logs_dataframe() + gc.collect(), and zlib-compressed split Firestore docs (bypassing 1 MiB limit)",
        "Two-layer bot & staff filtering: auto-syncs official OpenAI crawler IP feeds + CIDR rules at sync time (up to 84.6% Googlebot noise filtered on sampled days) and subtracts team IPs client-side",
        "3-tier geocoding fallback (Firestore cache -> offline BKK districts -> Nominatim) + batched ip-api.com geolocation powering a Chart.js & Leaflet SPA dashboard"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Pandas",
        "AWS RDS MySQL (SSH Bastion)",
        "GA4 Data API",
        "GSC API",
        "Google Cloud Firestore",
        "zlib",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Chart.js",
        "Leaflet.js"
      ],
      "featured": true
    },
    {
      "id": "agentic-scraping-vlm-search",
      "title": "Multi-Source Real Estate ETL & Multimodal Visual AI Platform",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "3 Cloud Run microservices & 5 Firestore DBs: hybrid Gemini/rule-based normalization, True Color V3 (76/24), Smart Image Ranking & AVIF/pHash media pipeline",
      "shortSummary": "3-container Cloud Run ETL and Visual AI platform standardizing listings across 5 Firestore DBs with Gemini Vision, 989-line fallback rules, and AVIF/pHash.",
      "fullDescription": "Built a multi-service real estate ETL and multimodal visual AI enrichment platform at Yourhome deployed as 3 Cloud Run Docker microservices (scrape_url_api, main_api_true_color, main_worker) backed by 5 isolated Cloud Firestore databases. Implemented a multi-tier ingestion layer (curl_cffi Chrome120 TLS, httpx, __NEXT_DATA__ parsers, Playwright stealth fallback) with a 4-hour session heartbeat daemon syncing rotating cookies in Firestore. Paired Google Gemini (2.5-flash) with a 989-line deterministic rule-based mapper and Starlette PermissiveJSONMiddleware for resilient normalization. Built Visual AI True Color V3 (14 standard colors weighted 76% wall/floor to 24% furniture with verify-before-upload Firestore persistence), Smart Image Ranking (Pydantic ImageRankResult + S3-to-CDN URL rewriting), in-memory 512px AVIF/WebP + imagehash.phash deduplication, and Longdo-first hybrid geocoding.",
      "highlights": [
        "Containerized 3 Cloud Run microservices across 5 isolated Firestore DBs with API failover, token TTL management, and HTTP 429 exponential backoff",
        "Multi-tier ingestion using curl_cffi (Chrome120 TLS), httpx, and a 4-hour background Cookie Heartbeat Daemon synced via Firestore",
        "Hybrid normalization pairing Gemini 2.5 Flash (fallback 1.5 Flash) with a 989-line deterministic rule-based mapper and PermissiveJSONMiddleware",
        "Visual AI True Color V3 (14 colors: 76% wall/floor, 24% furniture) with verify-before-upload guards and Smart Image Ranking (Pydantic structured output)",
        "In-memory 512px AVIF/WebP media optimization with imagehash.phash deduplication, S3-to-CDN rewriting, and Longdo-first hybrid geocoding"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Flask",
        "Google Gemini (2.5/3.5 Flash)",
        "Pydantic",
        "curl_cffi",
        "httpx",
        "Playwright",
        "Pillow (AVIF/WebP)",
        "ImageHash (pHash)",
        "Google Cloud Firestore",
        "Longdo & Google Maps APIs",
        "Docker",
        "Cloud Run"
      ],
      "featured": true
    },
    {
      "id": "ai-audio-extraction-speech-to-search",
      "title": "Thai/EN Speech-to-Search Voice Ingestion Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Yourhome Platform",
      "impact": "Async FastAPI voice-to-query service on Cloud Run (1 vCPU/512Mi) mapping Thai/EN speech into 42 structured search fields in ~2-3s",
      "shortSummary": "Async voice search converting Thai/English speech into 42 structured property search fields via in-memory FFmpeg, Groq Whisper/Llama 3.3, and Gemini fallback.",
      "fullDescription": "Built an asynchronous Thai and English voice-and-text ingestion microservice at Yourhome deployed on GCP Cloud Run (1 vCPU / 512Mi, --cpu-throttling) with deferred lazy initialization for reliable startup probes. Streams uploaded audio directly in RAM through an in-memory FFmpeg remux/transcode pipe (fixing raw ADTS .aac sync loss with zero disk I/O), transcribes via AsyncGroq whisper-large-v3 with Whisper hallucination/garbage filtering, checks Firestore-cached preset shortcuts (0.0s LLM bypass on exact hit), and extracts a 42-field Pydantic v2 PropertySearchInfo schema in a single pass via Groq llama-3.3-70b-versatile (JSON mode) with automatic Gemini 2.5 Flash REST fallback over keep-alive httpx. Applies hierarchical difflib.SequenceMatcher normalization over 8 bundled reference CSVs (1,937 rows covering provinces, BKK districts/roads, 139 BTS/MRT stations with lat/lng, universities, and 871 condo/house projects) with RTGS romanization and TH/EN display localization.",
      "highlights": [
        "In-memory FFmpeg pipeline (pipe:0/pipe:1) remuxing ADTS .aac to .m4a or 16 kHz mono .wav with zero disk I/O",
        "Dual-engine single-pass JSON extraction: Groq whisper-large-v3 + llama-3.3-70b-versatile with automatic Gemini 2.5 Flash REST fallback (~2-3s E2E observed)",
        "42-field Pydantic v2 PropertySearchInfo schema with Whisper hallucination filtering and RTGS Thai romanization guardrails",
        "Hierarchical difflib fuzzy normalization over 8 bundled master CSVs (1,937 rows) disambiguating BKK districts, roads, and 139 BTS/MRT stations with coordinates",
        "Deferred lazy service initialization and Firestore reference cache (stt_reference_cache) running on 1 vCPU / 512Mi Cloud Run"
      ],
      "techStack": [
        "Python 3.11",
        "FastAPI",
        "Pydantic v2",
        "Groq (Whisper-large-v3 & Llama 3.3 70B)",
        "Gemini 2.5 Flash REST",
        "httpx",
        "FFmpeg",
        "difflib",
        "Google Cloud Firestore",
        "Docker",
        "GCP Cloud Run"
      ],
      "featured": true
    },
    {
      "id": "multi-agent-bot-tester-qa",
      "title": "QA Automation & Two-Phase API Fuzzing Framework",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Two-phase API fuzzing (846-876 calls across 3 versions) + local scoring audit vs preprod MySQL, cutting QA from 1-4 hours to 15-30 minutes",
      "shortSummary": "Python QA framework auditing 3 compatibility API versions (846-876 calls) against preprod MySQL via SSH tunnel and local reference math.",
      "fullDescription": "Built a Python QA automation and two-phase API fuzzing suite at Yourhome validating 3 compatibility API versions (/optional-gender, /no-dob, /v3) across 274-284 pruned filter combinations and 8 sort modes (846-876 API calls per full run). Cross-checks responses against preprod MySQL (your_home_preprod) over an EC2 SSH bastion tunnel (credentials fetched via GCP Secret Manager), prefetching property_color_analyses and batch-querying university/station distance cache tables to eliminate N+1 bottlenecks. Implemented a local ground-truth Numerology and Feng Shui scoring engine (score_calculator.py + mapping.json) to audit backend scores within +-0.5 tolerance, plus a ghost property detector reconciling search vs detail endpoints, exporting results in batches of 800 rows to Google Sheets. Also evaluated Gemini 3.1 Flash Lite planning and Playwright Flutter Web Semantics Tree automation, then deliberately pivoted the core verification path to deterministic Python assertions for repeatable accuracy, cutting manual regression checks from ~1-4 hours to ~15-30 minutes.",
      "highlights": [
        "Two-phase API fuzzing matrix across 3 compatibility API versions: 8 all-null sort tests + 274-284 pruned filter combos (846-876 API calls/run)",
        "Local Python ground-truth Numerology & Feng Shui scoring engine (mapping.json) auditing backend scores against preprod MySQL records",
        "Secure SSH bastion tunneling (pymysql + sshtunnel + GCP Secret Manager) with table prefetching and batch POI cache checks eliminating N+1 queries",
        "Ghost property reconciliation (search vs detail API) and batched Google Sheets reporting (800 rows/batch via gspread)",
        "Pragmatic engineering pivot from experimental Gemini Flash Lite + Playwright Flutter Semantics Tree to deterministic API/DB assertions (1-4h -> 15-30m)"
      ],
      "techStack": [
        "Python",
        "Requests",
        "PyMySQL",
        "SSHTunnel / Paramiko",
        "GCP Secret Manager",
        "Google Sheets API (gspread)",
        "Playwright",
        "Gemini API",
        "Postman Collections"
      ],
      "featured": true
    },
    {
      "id": "3d-room-scan-texture-pipeline",
      "title": "3D Room Scan Mesh Cleaning & Web Viewer Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "Yourhome Platform",
      "impact": "3D mesh cleaning, USDZ-to-GLTF conversion & Three.js web rendering",
      "shortSummary": "Spatial pipeline converting USDZ LiDAR room scans into lightweight GLTF models with 60 FPS Three.js web rendering.",
      "fullDescription": "Developed a 3D asset processing pipeline converting Apple RoomPlan USDZ spatial scans into web-optimized GLTF/GLB models. Implemented Open3D and Trimesh routines for vertex deduplication, normal recalculation, and quadric decimation, reducing asset file sizes by ~75% while maintaining 60 FPS interactive rendering in Three.js.",
      "highlights": [
        "USDZ to GLTF/GLB geometry and material conversion microservice",
        "Mesh cleaning with Open3D and Trimesh: vertex deduplication and normal repair",
        "Texture atlas re-projection and lighting normalization",
        "Interactive Three.js web viewer for room dimension inspection"
      ],
      "techStack": [
        "Python",
        "Open3D",
        "Trimesh",
        "Three.js",
        "FastAPI",
        "USD Core",
        "GLTF / GLB",
        "Docker"
      ],
      "featured": false
    },
    {
      "id": "real-estate-core-scoring-infrastructure",
      "title": "Real Estate Scoring & Location Analytics Engine",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Composite location scoring, walking distance engine & multi-variable ranking",
      "shortSummary": "Microservice calculating multi-factor property scores, walking distance matrices, and price-per-sqm value distributions.",
      "fullDescription": "Built a backend data processing microservice at Yourhome calculating multi-factor property scores: transit walking distances (OSRM / Google Maps APIs), neighborhood amenity density, and price-per-square-meter value metrics relative to local distributions. Maintained data sync between MySQL database and Google Cloud Firestore.",
      "highlights": [
        "Composite property scoring engine with parameterized weighting",
        "Transit walking distance and travel time calculation with OSRM and Maps APIs",
        "Price-per-sqm value scoring relative to neighborhood baseline distributions",
        "Data synchronization between MySQL and Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "MySQL (SSH Tunnel)",
        "Google Cloud Firestore",
        "SSHTunnel",
        "Pydantic",
        "Pandas",
        "NumPy",
        "Docker"
      ],
      "featured": false
    },
    {
      "id": "yourhome-seo-sitemap-engine",
      "title": "Dynamic Multilingual SEO & Sitemap Microservice",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Paginated multilingual XML sitemaps (1,000 URLs/page, hreflang TH/EN) + Firestore chunked cache + Cloud Scheduler on Cloud Run (30+ pages indexed in GSC)",
      "shortSummary": "FastAPI Cloud Run microservice serving paginated multilingual XML sitemaps (hreflang TH/EN) with Firestore chunked caching and feature-flagged Schema.org JSON-LD.",
      "fullDescription": "Built and deployed a containerized SEO and Sitemap microservice (Python 3.11 + FastAPI) on GCP Cloud Run (asia-southeast1, 512Mi) serving paginated multilingual XML sitemaps (1,000 URLs/page, GET/HEAD, hreflang TH/EN + x-default, and image:image tags) across static, property, article, preset, listing, and developer feeds. Decoupled crawler traffic from upstream APIs and AWS RDS MySQL articles using 5 Cloud Firestore collections (2,500 items/doc chunks, 400-op incremental batches) refreshed via Cloud Scheduler (/internal/refresh-cache), with optional SSH bastion + GCP Secret Manager PEM retrieval. Standardized URL slugs in slug_helper.py and built a feature-flagged deterministic Schema.org JSON-LD generator (Apartment/Townhouse/SingleFamilyResidence, Offer, AggregateRating, FAQPage). Submitted and maintained sitemaps in Google Search Console (30+ search pages/feeds indexed).",
      "highlights": [
        "Paginated multilingual XML sitemaps (1,000 URLs/page) with hreflang (th, en, x-default) and image:image tags supporting GET and HEAD",
        "Cloud Firestore chunked caching (2,500 items/doc, 400-op incremental batches) refreshed automatically by GCP Cloud Scheduler",
        "Shared URL slug helper (slug_helper.py) and feature-flagged Schema.org JSON-LD module (Apartment/Townhouse/SingleFamilyResidence, Offer, AggregateRating, FAQPage)",
        "AWS RDS MySQL articles integration designed with optional SSH bastion tunneling and GCP Secret Manager PEM key retrieval",
        "Indexed 30+ search pages/feeds in Google Search Console (GSC) and analyzed subdomain vs root-domain SEO authority trade-offs"
      ],
      "techStack": [
        "Python 3.11",
        "FastAPI",
        "Pydantic Settings",
        "Google Cloud Firestore",
        "MySQL / AWS RDS (SSH)",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Docker",
        "XML / Schema.org JSON-LD"
      ],
      "featured": false
    },
    {
      "id": "pickleball-cv-ai-capture-scoring",
      "title": "Pickleball AI: Edge Video Analysis & IoT Scoring Prototype",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Trajectory tracking, rally hit extraction & Gemini Flash video reasoning",
      "shortSummary": "Edge-to-cloud prototype pairing Raspberry Pi sensors with Gemini Flash and YOLO ball tracking to score rallies.",
      "fullDescription": "Developed an edge-to-cloud sports analytics prototype. Used audio and motion triggers on Raspberry Pi boards to identify rally start/end points, sliced lightweight video clips, and sent them to Google Gemini Flash and YOLO models to evaluate score updates and rule compliance.",
      "highlights": [
        "Edge-to-Cloud design (Raspberry Pi edge trigger + Cloud VLM)",
        "Audio impact detection (paddle hit triggers) + motion settle detection",
        "YOLO trajectory tracking for ball bounding and court baseline zone mapping",
        "Google Gemini Flash multimodal video reasoning for rule verification"
      ],
      "techStack": [
        "Python",
        "OpenCV",
        "YOLOv8",
        "YOLOv11",
        "Google Gemini",
        "Google Gemini Flash",
        "FFmpeg",
        "Raspberry Pi",
        "ESP32",
        "Node.js",
        "Vite / React"
      ],
      "featured": false
    },
    {
      "id": "drone-crack-detection-geospatial-cv",
      "title": "Structural Crack Detection on Drone Aerial Footage",
      "type": "company",
      "typeLabel": "Internship Experience",
      "companyName": "SKYVIV",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "SKYVIV",
      "impact": "CNN classification & OpenCV tracking for pipe inspection on high-res drone footage",
      "shortSummary": "Aerial inspection system combining CNN classification and OpenCV tracking to detect structural pipeline cracks.",
      "fullDescription": "Developed during the AI & Geospatial internship at Sky Visual Imaging Venture (SKYVIV). Designed to inspect industrial pipes from high-resolution drone camera feeds using Deep Learning CNN candidate classification and OpenCV spatial R-Tree indexing for continuous crack landmark tracking.",
      "highlights": [
        "Two-phase architecture: CNN deep learning classification + OpenCV tracking",
        "High-resolution drone video processing with perspective compensation",
        "Spatial indexing using R-Tree for continuous crack landmark tracking",
        "Morphological contour measurement for crack width and length estimation"
      ],
      "techStack": [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "NumPy",
        "R-Tree",
        "Matplotlib"
      ],
      "featured": false
    },
    {
      "id": "geospatial-crop-yield-prediction",
      "title": "Geospatial AI & Satellite Crop Yield Prediction",
      "type": "company",
      "typeLabel": "Internship Research",
      "companyName": "SKYVIV",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "SKYVIV",
      "impact": "Random Forest & Gradient Boosting regression on multispectral satellite imagery (NDVI/EVI)",
      "shortSummary": "Machine learning regression framework predicting crop yield using Sentinel-2 multispectral indices (NDVI/EVI) and climate data.",
      "fullDescription": "Geospatial data science internship research at SKYVIV predicting crop yields. Processed satellite multispectral remote sensing data to compute vegetation health indices (NDVI, EVI, SAVI), combined with meteorological climate data, evaluated using Random Forest and Gradient Boosting regression models.",
      "highlights": [
        "Multispectral satellite remote sensing data ingestion (Sentinel-2 / Landsat)",
        "Vegetation index computation: NDVI, EVI, SAVI, and NDWI",
        "Multi-modal fusion: Remote sensing spectral bands + weather climate data + soil metrics",
        "Random Forest and Gradient Boosting regression models with cross-validation"
      ],
      "techStack": [
        "Python",
        "MATLAB",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "Rasterio",
        "Geopandas",
        "Matplotlib"
      ],
      "featured": false
    },
    {
      "id": "thai-lpr-deep-learning-ocr",
      "title": "Multi-Country License Plate Recognition (Thai & Lao LPR) & Traffic Analytics",
      "type": "company",
      "typeLabel": "Project-Based · TELEWORK INTEGRATION COMPANY LIMITED",
      "companyName": "TELEWORK INTEGRATION",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Deep Learning",
      "badge": "Project-Based · TELEWORK",
      "image": "assets/LPR.jpeg",
      "impact": "Project-based LPR & traffic analytics for TELEWORK INTEGRATION: Lao LPR deployed in production, ~200ms CPU inference per plate, Apache-2.0/MIT permissive stack",
      "shortSummary": "Project-based Multi-Country LPR system for TELEWORK INTEGRATION COMPANY LIMITED: 2-stage plate localization (PicoDet-S + 4-corner MobileNetV3), Thai/Lao routing, and <=200ms CPU inference.",
      "fullDescription": "Project-based deep learning microservice and pipeline engineered for TELEWORK INTEGRATION COMPANY LIMITED to integrate into existing transport-sector software for Department of Land Transport operations. Built with 100% commercially permissive architectures (Apache-2.0 / MIT / BSD-3), avoiding restrictive AGPL copyleft licensing constraints. Uses a clear 2-stage plate localization and rectification workflow: PicoDet-S rectangular plate detection followed by a MobileNetV3 4-corner keypoint regressor with subpixel homography perspective transform (to canonical 320x160 frontal view), explicit Thai/Lao country layout routing (with an inverted 'Flip-and-Detect' workflow for Lao plates), and dual-engine character recognition (MobileNetV2/V4 + ResNet18-BiLSTM-CTC). The Lao LPR modules are deployed in production for transport-sector operations, the Thai pipeline is standardized on permissive PicoDet-S with matching train-serve preprocessing (+5.8% accuracy), and the 4-point BEV homography lane-straddling detection engine is under active development for production deployment. Benchmarked across 8,296 multi-country validation crops (derived from 2,300+ manually annotated plates), the pipeline achieves 99.42% combined character recall (Top-1) and 98.80% combined province classification accuracy across 77 Thai and 19 Lao provinces, with 86.40% single-frame whole-plate accuracy (>95.5% via multi-frame temporal voting) at ~200ms per plate on CPU.",
      "highlights": [
        "Project-Based Production Scope: Developed for TELEWORK INTEGRATION COMPANY LIMITED to integrate with existing transport-sector software. Lao LPR is deployed in production, the Thai pipeline is unified on permissive PicoDet-S, and lane-straddling detection is under active development.",
        "2-Stage Plate Localization & Perspective Transform: Rectangular plate detection (PicoDet-S [Apache-2.0]) followed by 4-corner keypoint regression (MobileNetV3) and OpenCV homography unwarping to canonical 320x160 perspective.",
        "100% Commercially Permissive: Engineered with Apache-2.0, MIT, and BSD-3 architectures (PicoDet-S, LibreDFINE, MobileNetV2/V3/V4, ResNet18), avoiding restrictive AGPL copyleft constraints.",
        "<=200ms Per-Plate CPU Latency: Enforced strict train-serve resolution parity and dynamic ambient median background padding (+5.8% provincial accuracy), achieving ~200ms full-pipeline CPU inference per plate.",
        "Multi-Country Benchmark & Routing: Explicit Thai/Lao routing (MobileNetV3-Small) achieving 99.42% combined character recall (Top-1, 5,990 crops) and 98.80% province accuracy (2,306 crops across 77 Thai and 19 Lao provinces); 86.40% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus).",
        "Highway Lane Straddling & BEV Radar Map: Developing a lane-straddling detection engine (lane_engine.py) for production using 4-point corridor calibration (3.5m x 35m) and physical cab/wheel ground contact estimation on a Bird's Eye View (BEV) radar plane.",
        "Dual-Engine Character OCR: High-speed char box detection feeding fused balanced MobileNetV2/V4 and continuous ResNet18-BiLSTM-CTC sequence model with Department of Land Transport (DLT) syntax invariant gating.",
        "GCP Cloud-Native & Standalone ONNX: Exported to standalone ONNX (Opset 18) and containerized FastAPI microservice on Cloud Run with asynchronous Firestore and BigQuery persistence."
      ],
      "metrics": [
        {
          "label": "Character Recall",
          "value": "99.42%",
          "sub": "Combined Thai & Lao (Top-1)"
        },
        {
          "label": "Province Accuracy",
          "value": "98.80%",
          "sub": "77 Thai + 19 Lao provinces"
        },
        {
          "label": "Temporal Match",
          "value": ">95.5%",
          "sub": "3–5 frame consensus voting"
        },
        {
          "label": "End-to-End Latency",
          "value": "75–95ms",
          "sub": "Full pipeline on standard CPU"
        }
      ],
      "techStack": [
        "Python",
        "PyTorch",
        "PicoDet-S",
        "LibreDFINE",
        "MobileNetV4",
        "ResNet18",
        "BiLSTM",
        "CTC Loss",
        "Planar Homography (BEV)",
        "OpenCV",
        "ONNX Runtime",
        "FastAPI",
        "Docker",
        "GCP Cloud Run",
        "Firestore",
        "BigQuery"
      ],
      "architecture": "\n+--------------------+     +----------------------------------+     +-----------------------------+\n| Input Camera Frame | --> | Stage 1: D-FINE / PicoDet Plate  | --> | Stage 1.1: MobileNetV3      |\n| (Image / RTSP)     |     | Bounding Box Localization        |     | 4-Corner Keypoint Regressor |\n+--------------------+     +----------------------------------+     +-----------------------------+\n                                                                                  |\n                                          +---------------------------------------+\n                                          | (cv2.warpPerspective to 320x160 Deskewed)\n                                          v\n+--------------------+     +----------------------------------+     +-----------------------------+\n| Stage 1.5: Country | --> | Stage 2: Component Segmentation  | --> | Thai Chars Crop /           |\n| Classifier (TH/LA) |     | D-FINE-Nano ('chars' & 'prov')   |     | Inverted Lao Flip-and-Detect|\n+--------------------+     +----------------------------------+     +-----------------------------+\n                                                                                  |\n                                          +---------------------------------------+\n                                          |\n                                          v\n+-------------------------------------------------------------------------------------------------+\n| Stage 3A: RF-DETR-Base Char Boxes + Dual-Engine OCR (50-Class MobileNetV2: 99.58% Top-1          |\n|           + ResNet18-BiLSTM-CTC)                                                                 |\n| Stage 3B: Grayscale ResNet34 Province Classifier (77 Thai Provinces: 99.90% Val Top-1, v4)       |\n| Stage 4:  DLT Legal Syntax Validation & Method A+C Spatial Gap Gating                           |\n+-------------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+-------------------------------------------------------------------------------------------------+\n| GCP Cloud Run (Docker/FastAPI) + Async Worker -> Firestore (lpr-db) + BigQuery (lpr_query)       |\n| JSON Structured Output: { plate: \"1กข 9999\", province: \"กรุงเทพมหานคร\", latency: \"78ms\" }       |\n+-------------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Subpixel Keypoint Homography Rectification**: Replaced heavy oriented bounding box (OBB) networks with a lightweight MobileNetV3 4-corner coordinate regressor (~3.2ms), enabling clean ONNX export without custom C++ rotated NMS operators.",
        "**Lao Flip-and-Detect Workflow**: Vertically inverts Lao plate layouts during detection to map numbers to top rows, directly reusing Thai component segmentation and cutting VRAM footprint in half.",
        "**Method A+C Spatial Gap Gating & DLT Syntax Invariants**: Enforces Thai vehicle registration grammar rules and physical character spacing checks to eliminate screw head and frame artifact hallucinations.",
        "**Dual Cloud Persistence with 0ms Latency Impact**: Cloud Run-native auto-detection with a ThreadPoolExecutor async worker streaming every recognition into Firestore (real-time UI documents with base64 plate crops) and BigQuery (SQL analytics rows) without blocking inference."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/api_server.py (Multi-Stage Permissive LPR Pipeline with Subpixel Rectification)",
        "code": "class MultiCountryLPRPipeline:\n    def __init__(self, config: Config):\n        # 100% Commercially Permissive Architecture (Apache-2.0 / MIT / BSD-3)\n        self.plate_detector = DFineDetector(config.MODEL_1_PATH)       # D-FINE-Nano / PicoDet-S\n        self.corner_regressor = CornerRegressor(config.CORNER_PATH)   # MobileNetV3 Keypoint (8 coords)\n        self.country_cls = CountryClassifier(config.COUNTRY_PATH)     # MobileNetV3-Small (TH vs LA)\n        self.comp_detector = DFineDetector(config.MODEL_2_PATH)       # 'plate_char' & 'province'\n        self.char_box_detector = RFDetector(config.MODEL_3A_PATH)     # RF-DETR-Base char boxes\n        self.char_cls = MobileNetV2CharClassifier(num_classes=50)     # v4: 99.71% Top-1 / 99.91% Top-3\n        self.ctc_ocr = ResNetBiLSTMCTC(num_classes=71)                # Continuous sequence OCR\n        self.thai_prov_model = ResNet34Grayscale(num_classes=77)      # v4: 99.90% Val Top-1 (leak-free split)\n        self.cloud_storage = CloudStorageManager(config)              # Firestore + BigQuery async worker\n\n    def process_frame(self, frame: np.ndarray) -> dict:\n        # Stage 1: Plate Localization & Smart 12% Margin Padding\n        plate_box = self.plate_detector.predict(frame)\n        plate_crop = extract_margin_crop(frame, plate_box, margin=0.12)\n\n        # Stage 1.1: 4-Corner Continuous Coordinate Regression (3.2ms)\n        corners = self.corner_regressor.predict(plate_crop) # [TL, TR, BR, BL]\n        canonical_plate = cv2.warpPerspective(plate_crop, cv2.getPerspectiveTransform(corners, TARGET_320x160))\n\n        # Stage 1.5: Country / Layout Classifier (99.9% Accuracy)\n        is_lao = self.country_cls.predict(canonical_plate) == 1\n\n        # Stage 2: Flip-and-Detect Workflow for Inverted Lao Geometry\n        detect_target = cv2.flip(canonical_plate, 0) if is_lao else canonical_plate\n        components = self.comp_detector.predict(detect_target)\n\n        # Stage 3A & 3B: Dual-Engine Character OCR + 77-Province Classification\n        chars_crop = invert_box(components['chars'], canonical_plate.shape) if is_lao else components['chars']\n        char_boxes = self.char_box_detector.predict(chars_crop)   # RF-DETR-Base localization\n        chars_text = self.dual_engine_recognize(chars_crop, char_boxes)  # Method A+C Spatial Fusion\n        province_name = self.classify_province(components['province'], is_lao=is_lao)\n\n        # Stage 4: DLT Legal Syntax Invariant Guard\n        validated_plate = PlateLabelValidator.validate_format(chars_text)\n\n        # Async cloud persistence: Firestore + BigQuery (0ms added inference latency)\n        self.cloud_storage.submit_async(result)\n\n        return {\n            \"country\": \"LA\" if is_lao else \"TH\",\n            \"plate_number\": validated_plate,\n            \"province\": province_name,\n            \"latency_ms\": 78.4\n        }"
      },
      "featured": true
    },
    {
      "id": "sick-tems-3d-lidar-monitor",
      "title": "SICK TEMS 3D LiDAR Vehicle Reconstruction & Integration Platform",
      "type": "company",
      "typeLabel": "Project-Based · TELEWORK INTEGRATION COMPANY LIMITED",
      "companyName": "TELEWORK INTEGRATION",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "Project-Based · TELEWORK",
      "impact": "Local Windows service & WPF/WebView2 3D desktop app parsing SICK TEMS binary LiDAR streams (~20-50 KB/vehicle) with non-blocking JSON forwarding to 6 transport systems",
      "shortSummary": "Windows service & WPF/WebView2 desktop app parsing SICK TEMS binary 3D LiDAR point clouds, reconstructing 3D meshes, and forwarding JSON to production transport software.",
      "fullDescription": "Project-based desktop application and Windows background service (TEMS LIDAR CS) engineered for TELEWORK INTEGRATION COMPANY LIMITED to ingest raw binary 3D LiDAR point cloud streams from internal SICK TEMS highway gantry ports (TCP or WebSocket relay). Direct scanline mesh stitching with Flat Face Normals reconstructs crisp 3D vehicle models locally, while compact .data files (~20-50 KB/vehicle) and headless GDI+ JPEG thumbnails (1280x960) are indexed in SQLite WAL with automated retention purging. Generates .glb (glTF 2.0) and JSON v1.1 payloads on-demand and forwards structured JSON via a non-blocking Channel<string> queue to 6 downstream production systems (Weigh-In-Motion, Speed Measurement, Lane-Straddling Detection, Axle-Spacing, Vehicle Classification, and LPR). Desktop UI embeds WebView2 (Three.js r170, fallback Edge/Chrome app mode) plus a VM-Share legacy web converter (JsonTo3DConverter.cs + Pure ES5 Three.js r128) with 1:1 lighting parity. Prototyped in Python (11 unit tests) and built as hardened AI-assisted .NET 8/C# single-file executables validated on CPU-only VMware hosts.",
      "highlights": [
        "Binary Protocol Ingestion: Parses SICK TEMS Info TCP/WebSocket-relay binary framing, heartbeats, XML metadata, and double-precision 3D point clouds.",
        "Direct Scanline 3D Mesh Reconstruction: Preserves laser sweep order with Flat Face Normals and ground projection (y = 0) without 2.5D grid stair-stepping.",
        "Edge Storage & Retention Optimization: Persists ~20-50 KB raw .data + headless GDI+ JPEG thumbnails in SQLite WAL with automated purging and on-demand .glb/JSON generation.",
        "Non-Blocking JSON Forwarding: Unbounded Channel<string> HTTP POST worker feeding 6 downstream transport modules (WIM weighing, speed, lane, axle, classification, LPR).",
        "Dual Rendering & VMware Validation: WPF + WebView2 (Three.js r170) desktop app, Pure ES5 legacy web converter (Three.js r128), and hardened .NET 8 single-file executables validated on CPU-only VMware hosts."
      ],
      "techStack": [
        "C# (.NET 8)",
        "Python",
        "WPF + WebView2",
        "Three.js (r170 & ES5 r128)",
        "glTF 2.0 (.glb)",
        "SQLite (WAL)",
        "TCP / WebSocket",
        "JSON Schema v1.1"
      ],
      "featured": true
    }
  ],
  "personalProjects": [
    {
      "id": "thai-legal-retrieval-hybrid-rag",
      "title": "Thai Legal Retrieval & Hybrid RAG Chatbot (Multi-Channel)",
      "type": "personal",
      "typeLabel": "Independent Project · Live on GCP Cloud Run",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "impact": "Multi-channel (Web/LINE/Discord/OpenClaw/CLI) Thai legal RAG chatbot live on Cloud Run: ~660K Pinecone vectors, LangGraph agent, weighted RRF (0.7/0.3), and multi-LLM failover",
      "shortSummary": "Multi-channel Thai legal RAG chatbot live on Cloud Run: 660K+ Pinecone vectors, LangGraph multi-turn agent, weighted Vector+BM25 (RRF) retrieval, and 4-provider LLM failover.",
      "fullDescription": "A production Thai legal RAG chatbot deployed on Google Cloud Run serving five channels (Web, LINE in-request webhook, Discord, OpenClaw, CLI) through a single shared lazy-singleton runtime and LangGraph agent. The StateGraph pipeline routes intent (regex greeting + LLM), transforms colloquial Thai into formal standalone questions plus up to 4 statutory search queries (with rule-based expand_legal_phrases fallback), retrieves across core_law (k=200), recent_law (k=50), and aspect queries (k=15) fused with PyThaiNLP BM25 via Weighted RRF (0.7 vector / 0.3 BM25), supports optional doc grading (disabled by default to cut 1 LLM call), and generates cited Legal Counselor answers strictly grounded in context. Indexes ~660,000 vectors (~1.93 GB) inside Pinecone Starter Free Tier (2 GB), runs a multi-LLM failover chain (Groq -> UNOROUTER -> Mistral -> Ollama), updates weekly via a Ratchakitcha PDF crawler with SHA-256 deduplication, and logs rolling 10-turn sessions to Firestore plus analytics to BigQuery (verified by 12 unit tests).",
      "highlights": [
        "LangGraph Conversation Agent: StateGraph with intent routing, statutory query transformation (JSON), SqliteSaver multi-turn checkpointer, and optional doc grading (AGENT_GRADE_DOCS=0 default)",
        "Weighted Multi-Aspect Hybrid Retrieval: Dense MiniLM-L12-v2 (384d) + PyThaiNLP BM25 fused via Weighted RRF (0.7/0.3) with target-law hard filtering and IAPP JSON unwrapping",
        "Multi-Channel Delivery: Shared runtime.py serving WCAG AA Web UI (TH/EN, Light/Dark), LINE Messaging API (in-request run_in_threadpool + webhookEventId 600s dedup), Discord, OpenClaw, and CLI",
        "Multi-Provider LLM Failover Chain: Groq -> UNOROUTER -> Mistral -> Ollama (skip immediate on 401/404, 1x backoff retry on 429/timeout)",
        "Pinecone Free-Tier Strategy & Weekly Crawler: ~660K vectors (~1.93 GB) inside Pinecone Starter 2 GB + weekly Ratchakitcha PDF crawler (PyMuPDF + ThaiLawSectionSplitter + SHA-256 SQLite dedupe)",
        "Dual Cloud Persistence & Tests: Firestore single-doc rolling window (10 turns), BigQuery append-only analytics, Secret Manager env sealing, and 12 unit tests passing"
      ],
      "metrics": [
        {
          "label": "Indexed Corpus",
          "value": "660K+ Vectors",
          "sub": "~1.93 GB in Pinecone Starter"
        },
        {
          "label": "Retrieval Strategy",
          "value": "Weighted RRF",
          "sub": "0.7 Dense + 0.3 Thai BM25"
        },
        {
          "label": "Live Channels",
          "value": "5 Channels",
          "sub": "Web · LINE · Discord · OpenClaw · CLI"
        },
        {
          "label": "Fresh Law Ingestion",
          "value": "Weekly",
          "sub": "Ratchakitcha crawler + SHA-256 dedupe"
        }
      ],
      "techStack": [
        "Python",
        "LangGraph",
        "LangChain",
        "ChromaDB",
        "Pinecone",
        "BM25",
        "Reciprocal Rank Fusion (RRF)",
        "Multi-LLM Failover Chain",
        "Ollama",
        "PyThaiNLP",
        "FastAPI",
        "LINE Messaging API",
        "discord.py",
        "PyMuPDF",
        "Pydantic",
        "Docker",
        "GCP Cloud Run",
        "Firestore",
        "BigQuery",
        "GCS",
        "Secret Manager"
      ],
      "architecture": "\n+-----------------------------------------------------------------------------------------------+\n|  Channels: Web Chat UI (FastAPI) · LINE (/line/webhook) · Discord Bot · OpenClaw · CLI        |\n|  LINE runs in-request via run_in_threadpool (avoids Cloud Run CPU throttle) + 600s event dedup|\n+-----------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LangGraph StateGraph Agent       | --> | Retriever: Weighted Hybrid RRF       | --> | Optional Doc Grading (flag-gated) |\n| Route Intent -> Query Transform  |     | Dense MiniLM (0.7) + PyThaiNLP BM25  |     | Default off to save 1 LLM call;   |\n| Multi-turn Memory (SqliteSaver)  |     | (0.3) + target-law hard filter       |     | grounded Legal Counselor prompt   |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |                                        |                                        |\n                  v                                        v                                        v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LLM Failover Chain               |     | Vector Store (swappable)             |     | Ratchakitcha Crawler (weekly)     |\n| Groq -> UNOROUTER -> Mistral     |     | Pinecone Serverless (~660K vectors,  |     | new gazetted laws -> splitter ->  |\n| -> Ollama (skip 401/404 fast)    |     | ~1.93 GB) or ChromaDB (GCS rsync)    |     | SHA-256 dedupe -> recent_law      |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |\n                  v\n+-----------------------------------------------------------------------------------------------+\n|  GCP: Cloud Run · Secret Manager (env_law) · Firestore rag-law-db (10-turn rolling doc)       |\n|        · BigQuery rag_law_query (analytics) · GCS chroma-db-law (snapshot) · Cloud Build      |\n+-----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**In-Request LINE Execution & Baked Embeddings**: Embedding weights (~470 MB) are baked into the Docker image so Cloud Run stays at min-instances 0 without exceeding LINE reply timeouts, while LINE runs in-request via run_in_threadpool with webhookEventId 600s dedup.",
        "**Weighted RRF & Statutory Query Transformation**: Rewrites colloquial Thai into formal legal search queries (with expand_legal_phrases fallback) and weights Vector (0.7) over PyThaiNLP BM25 (0.3) so broad Thai terms do not pull unrelated statutes.",
        "**Pinecone Starter Free-Tier Strategy**: Keeps 100% of core Thai codes from enactment and filters specialized acts to B.E. 2538+ plus B.E. 2568 updates (~660K vectors / ~1.93 GB inside the 2 GB Starter tier).",
        "**Thai-Statute-Aware Chunking**: Captures every statutory heading form (มาตรา 5, มาตราที่ 7/1, Thai numerals มาตรา ๓๙, ข้อที่ 5, ทวิ/ตรี/จัตวา) without mid-word cuts, injecting title+section headers into every chunk for precise citation."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/agent.py (LangGraph Legal RAG Agent: Intent Routing, Query Transform, Weighted RRF)",
        "code": "class ThaiLegalRAGState(TypedDict):\n    messages: list\n    documents: list\n    rewritten_query: str\n\ndef build_legal_agent(llm: LLMClient, retriever: HybridRRFRetriever) -> StateGraph:\n    graph = StateGraph(ThaiLegalRAGState)\n\n    def route_intent(state):\n        # Legal question -> retrieval; small talk -> polite chat, no search\n        return \"retrieve\" if is_legal_question(state[\"messages\"][-1]) else \"chat\"\n\n    def rewrite_query(state):\n        # Multi-turn: fuse follow-up (\"แล้วมาตราถัดไปล่ะ\") with chat history\n        state[\"rewritten_query\"] = llm.standalone_question(state[\"messages\"])\n        return state\n\n    def retrieve_and_grade(state):\n        # Hybrid fusion: dense vectors + BM25 (PyThaiNLP) merged via RRF\n        docs = retriever.invoke(state[\"rewritten_query\"])       # Vector + BM25 + RRF\n        graded = [d for d in docs if llm.grade_relevance(state[\"rewritten_query\"], d)]\n        state[\"documents\"] = graded                             # Empty -> decline, never hallucinate\n        return state\n\n    graph.add_node(\"rewrite\", rewrite_query)\n    graph.add_node(\"retrieve\", retrieve_and_grade)\n    graph.add_conditional_edges(START, route_intent, {\"retrieve\": \"rewrite\", \"chat\": \"small_talk\"})\n    graph.add_edge(\"rewrite\", \"retrieve\")\n    graph.add_edge(\"retrieve\", \"generate_grounded_answer\")\n    return graph.compile(checker=SqliteSaver.from_conn_string(\"sessions.db\"))  # multi-turn memory"
      },
      "featured": true
    },
    {
      "id": "rag-chain-langchain-retrieval",
      "title": "RAG-Chain: Advanced LangChain Multi-Retrieval Pipeline",
      "type": "personal",
      "typeLabel": "Independent Project",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "image": "assets/RagChain.jpeg",
      "impact": "LangChain retrieval chain with Maximal Marginal Relevance (MMR) & strict hallucination guardrails",
      "shortSummary": "Modular document Q&A chain using ChromaDB, Maximal Marginal Relevance (MMR) reranking, and anti-hallucination guardrails.",
      "fullDescription": "A modular Retrieval-Augmented Generation pipeline implemented using LangChain and Google Generative AI embeddings. Integrates ChromaDB vector store with Maximal Marginal Relevance (MMR) retrieval to prevent redundant document chunks. Implements structured document chaining (`create_stuff_documents_chain`, `create_retrieval_chain`), base-document context injection, and strict system prompts preventing LLM hallucinations.",
      "highlights": [
        "LangChain modular chain orchestration (`create_retrieval_chain` + `create_stuff_documents_chain`)",
        "Maximal Marginal Relevance (MMR) search type (`fetch_k=20`, `lambda_mult=0.5`) for diverse context retrieval",
        "ChromaDB persistent vector store with Google Generative AI embeddings",
        "Strict hallucination guardrails instructing Gemini to answer exclusively from ground truth context",
        "Metadata-based first-page executive summary extraction and contextual injection"
      ],
      "metrics": [
        {
          "label": "Reranker",
          "value": "MMR Search",
          "sub": "Maximal Marginal Relevance"
        },
        {
          "label": "LLM Engine",
          "value": "Google Gemini",
          "sub": "Structured prompt chaining"
        },
        {
          "label": "Embeddings",
          "value": "Google GenAI",
          "sub": "ChromaDB vector store"
        },
        {
          "label": "Guardrails",
          "value": "Strict Grounding",
          "sub": "Zero-hallucination prompting"
        }
      ],
      "techStack": [
        "Python",
        "LangChain",
        "ChromaDB",
        "Google Gemini",
        "GoogleGenerativeAIEmbeddings",
        "PyPDF",
        "Pydantic",
        "FastAPI"
      ],
      "architecture": "\n+-----------------------+      +---------------------------+      +---------------------------+\n| User Query Inbound    | ---> | ChromaDB Vector Store     | ---> | MMR Search Reranker       |\n| (Document Research)   |      | (Google GenAI Embeddings) |      | (Diversity fetch_k=20)    |\n+-----------------------+      +---------------------------+      +---------------------------+\n                                                                                |\n                                                                                v\n+-----------------------+      +---------------------------+      +---------------------------+\n| Grounded AI Answer    | <--- | Gemini LLM Engine         | <--- | Stuff Documents Chain     |\n| with Source Context   |      | (Temperature Controlled)  |      | & Base Info Injection     |\n+-----------------------+      +---------------------------+      +---------------------------+\n",
      "innovations": [
        "**Maximal Marginal Relevance (MMR) Diversity**: Prevents context crowding by balancing relevance against similarity to already selected chunks.",
        "**Strict Grounding Prompting**: System prompt strictly enforces answering only from retrieved context or explicitly declaring missing data."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/rag_chain.py (LangChain MMR Retriever & Retrieval Chain Setup)",
        "code": "def build_rag_retrieval_chain(vectorstore: Chroma, llm: ChatGoogleGenerativeAI):\n    # 1. MMR Retriever for context diversity\n    retriever = vectorstore.as_retriever(\n        search_type=\"mmr\",\n        search_kwargs={\"k\": 5, \"fetch_k\": 20, \"lambda_mult\": 0.5}\n    )\n\n    # 2. Strict Grounding Prompt\n    system_prompt = (\n        \"คุณเป็นผู้ช่วยวิจัยอัจฉริยะที่เคร่งครัดเรื่องความถูกต้องของข้อมูล\\n\"\n        \"1. ตอบคำถามโดยใช้ข้อมูลจาก '[ข้อมูลพื้นฐาน]' และ '[เนื้อหาค้นหา]' เท่านั้น\\n\"\n        \"2. หาก 'ไม่พบข้อมูล' ในเนื้อหา ให้ตอบว่า 'ไม่พบข้อมูลในเอกสาร' ห้ามคาดเดาคำตอบเองเด็ดขาด\\n\"\n        \"3. คงคำศัพท์ภาษาอังกฤษสำหรับชื่อเฉพาะและศัพท์เทคนิคไว้เสมอ\\n\\n\"\n        \"[ข้อมูลพื้นฐาน]:\\n{base_info}\\n\\n\"\n        \"[เนื้อหาค้นหา]:\\n{context}\"\n    )\n    prompt = ChatPromptTemplate.from_messages([\n        (\"system\", system_prompt),\n        (\"human\", \"{input}\")\n    ])\n\n    # 3. Assemble End-to-End Chain\n    question_answer_chain = create_stuff_documents_chain(llm, prompt)\n    return create_retrieval_chain(retriever, question_answer_chain)"
      },
      "featured": true
    },
    {
      "id": "line-stock-analysis-ai-agent",
      "title": "LINE Stock Analysis AI Assistant (Multi-Agent)",
      "type": "personal",
      "typeLabel": "Independent Project · Deployed on GCP Cloud Run",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "image": "assets/LineStock.jpeg",
      "impact": "Serverless multi-asset AI research bot (Stocks, Gold, Forex, BTC, Altcoins) on Cloud Run + Scheduler + Firestore: Wilder's RSI/VWAP20/POC60/risk sizing, shared macro/crypto/news caching, 65 tests passing",
      "shortSummary": "Serverless multi-asset AI research bot (Stocks, Gold, Forex, BTC, Altcoins) with deterministic risk sizing (VWAP20/POC60), shared Firestore caching, and 8-provider LLM failover.",
      "fullDescription": "A free-tier serverless multi-asset research assistant delivered across LINE, Web, and Discord (primary LINE/Scheduler path calls MarketSnapshotService + analyze_news directly for faster Thai synthesis; Web/Discord full reports run the 4-agent LangGraph ReportWorkflow). Routes tailored analysis across Stocks (long/short/balanced), Gold, Forex, Bitcoin, and Altcoins using a unified Investment Framework (src/analysis/investment_framework.py). All numbers come from deterministic Python/Pandas services (Wilder's RSI-14, annualized log-return volatility, RVOL, rolling VWAP20, 60-bar Point of Control POC60, EMA/MACD/Bollinger/OBV, and 1-2% risk-based position sizing supporting fractional units for crypto/gold/forex). Multi-tier shared Firestore caching keeps rate-limited APIs inside free tiers: FRED macro (24h, 2 req/day system-wide), CoinGecko & DefiLlama (6h), Finnhub news (2h), financials (24h), and market snapshots (15m). Diagnosed and resolved 12 production bugs including Cloud Run CPU-freeze dropping async cron jobs (added sync=True), UTC/ICT timezone drift, Firestore reserved doc IDs, yfinance 100x dividend yield mis-scaling, POC60 NaN volume drops, and multi-stock digest crashes, verified by 65 automated tests.",
      "highlights": [
        "Multi-Asset Investment Framework: tailored analysis and risk sizing across Stocks, Gold, Forex, BTC, and Altcoins with fractional position sizing (1-2% risk rule)",
        "Deterministic Technical & Risk Math: Wilder's RSI-14, annualized log-return volatility, RVOL, rolling VWAP20, 60-bar POC60, EMA/MACD/Bollinger/OBV, and balance-sheet ratios in Pandas",
        "Shared Multi-Tier Firestore Caching: FRED macro (24h, 2 req/day), CoinGecko FDV/Supply & DefiLlama TVL (6h), Finnhub news (2h), financials (24h), snapshots (15m)",
        "Free-Tier LLM Failover Chain: 8 providers (Groq, Cerebras, Mistral, Cloudflare, OpenRouter, UnoRouter, 9Router, Ollama) with 404 /models self-healing and Pydantic validation",
        "12 Production Bug Fixes & Testing: fixed Cloud Run cron CPU-freeze (sync=True), UTC/ICT drift, Firestore reserved IDs, yfinance dividend yield scaling, and POC60 NaN handling (65/65 tests passing)",
        "Asset-Aware News & Mobile Flex UX: Google News RSS recency filters (when:3d/7d), word-boundary scoring, ISO-8601 tiebreaking, and 3-column LINE Flex cards with clipboard copy"
      ],
      "metrics": [
        {
          "label": "Asset Classes",
          "value": "5 Classes",
          "sub": "Stocks, Gold, Forex, BTC, Altcoins"
        },
        {
          "label": "FRED Macro Cache",
          "value": "2 req/day",
          "sub": "24h shared Firestore cache"
        },
        {
          "label": "Automated Tests",
          "value": "65 Passed",
          "sub": "12 root-cause fixes verified"
        },
        {
          "label": "Cloud Deployment",
          "value": "Free Tier",
          "sub": "Cloud Run + Scheduler + Firestore"
        }
      ],
      "techStack": [
        "Python",
        "Flask",
        "Gunicorn",
        "Pydantic v2",
        "line-bot-sdk",
        "discord.py",
        "FRED API",
        "CoinGecko API",
        "DefiLlama API",
        "Finnhub",
        "yfinance",
        "Pandas",
        "Multi-LLM Failover",
        "Groq",
        "Cerebras",
        "OpenRouter",
        "Ollama",
        "Firestore",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Docker"
      ],
      "architecture": "\n+----------------------------------------------------------------------------------------------+\n|  Channels: LINE (/callback) · Web Chat · Discord Bot (shared chat_service + direct LINE path)|\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+---------------------+     +------------------------------+     +---------------------------------+\n| Webhook API         | --> | Job Queue: Redis/RQ          | <-- | Schedule Dispatcher (cron)      |\n| Instant ack + 30s   |     | (local thread-pool fallback) |     | due schedules -> digest jobs    |\n| press-debounce lock |     +------------------------------+     +---------------------------------+\n+---------------------+                    |\n                                           v\n+----------------------------------------------------------------------------------------------+\n|  Market Snapshot Service: Settrade Open API -> Yahoo -> Cloudflare-Tunnel relay (Thai-first) |\n|  Firestore cache (15-min TTL, shared) + financial_cache (24-h TTL)                           |\n+----------------------------------------------------------------------------------------------+\n                 |                                        |\n                 v                                        v\n+-------------------------------+      +-----------------------------------------------+\n| News Context Agent            |      | Fundamental + Technical Agent                 |\n| ranked news + provenance      |      | interprets precomputed indicators (never      |\n| (citation contract [1][2]..)  |      | recalculates; numbers from pandas services)   |\n+-------------------------------+      +-----------------------------------------------+\n                 |                                        |\n                 +-------------------+--------------------+\n                                     |\n                                     v\n+----------------------------------------------------------------------------------------------+\n|  Personalized Advice Agent -> Risk & Evidence Reviewer Gate (approve / revise / reject)      |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  Renderers: LINE Flex (stock card / digest / news detail with source buttons) · Web HTML     |\n|  Push with canonical-UUID X-Line-Retry-Key -> report_deliveries idempotency (no dup pushes)  |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  GCP Cloud Run (scale-to-zero) · Secret Manager (ENV_FILE) · Firestore: users, schedules,    |\n|  market_snapshots, analysis_runs / agent_outputs (audit), report_deliveries                  |\n+----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Deterministic Math First**: All prices, Wilder's RSI-14, VWAP20, POC60, ratios, and 1-2% position sizing run in Python/Pandas before LLM interpretation, framed explicitly as simulation rather than buy-now advice.",
        "**Sync Cloud Run Cron Execution**: Running Cloud Scheduler /cron/trigger with sync=True inside the HTTP request (Gunicorn timeout 240s) prevents Cloud Run scale-to-zero from freezing background push threads.",
        "**404 Self-Healing Provider Chain**: When a configured model disappears, the provider queries the live /models endpoint, selects the closest available model, and caches it so stale config never breaks the chain.",
        "**Triple-Layer Idempotency**: 30s Firestore action_locks debounce + canonical-UUID X-Line-Retry-Key + report_deliveries state tracking prevent duplicate AI calls or LINE pushes."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/llm_providers.py (Free-Tier Failover Chain with 404 Self-Healing & Pydantic Contracts)",
        "code": "class LLMProviderChain:\n    # groq -> cerebras -> mistral -> cloudflare -> openrouter -> unorouter -> router9 -> ollama\n    def __init__(self, order: list[str], providers: dict[str, Provider]):\n        self.order, self.providers = order, providers   # empty API key = provider skipped\n\n    def generate(self, messages: list[dict], schema: type[BaseModel]) -> BaseModel:\n        last_error = None\n        for name in self.order:\n            provider = self.providers.get(name)\n            if provider is None or not provider.configured():\n                continue                                # skip unkeyed providers automatically\n            try:\n                raw = provider.complete(messages)\n                return schema.model_validate_json(raw)  # Pydantic contract check\n            except ModelNotFoundError:\n                provider.self_heal_model()              # fetch live /models, cache closest match\n            except (RateLimited, Timeout, ValidationError) as e:\n                last_error = e                          # 429 / timeout / bad JSON -> next provider\n        raise AllProvidersFailed(last_error)"
      },
      "featured": true
    },
    {
      "id": "telebi-local-ai-bi",
      "title": "TeleBI: Local Privacy-First AI Business Intelligence Assistant",
      "type": "personal",
      "typeLabel": "Personal Project (Demo) · Local-First AI",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Personal Project (Demo)",
      "impact": "Local-first AI BI studio: MSSQL .bak -> DuckDB ETL (200K+ WIM rows), 72-column semantic view, 23 standard DOH WIM templates, interactive ER diagram, Qwen3 14B NL2SQL",
      "shortSummary": "Local-first AI BI studio (FastAPI, React 19, DuckDB, Ollama Qwen3 14B) with 72-col WIM view, 23 standard templates, ER diagram, and zero-LLM CTE filter slicers.",
      "fullDescription": "A 100% local, privacy-first Business Intelligence studio started from an idea of letting customers present and summarize their own data as statistics through a local app, with both the database and AI running on their own machine. IT teams (Studio) ingest SQLite, DuckDB, SQL Server .bak, CSV, and Excel datasets, including an MSSQL .bak-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (WIM) records (~21.5 MB) into a 72-column zero-copy semantic view (v_wim_mapped) with paired axle weights/legal limits through axle 14 and 24-bit VRStatusCode bitmask decoding. Includes 23 Standard DOH WIM Report Templates supporting Direct SQL (<1s, zero hallucination) and AI Auto-Adapt, plus an interactive SVG/HTML ER Diagram tab (Crow's Foot connectors, auto-detected Star Schema and SQLite foreign keys, 1-click Auto Join). A local Qwen3 14B model (Ollama) converts Thai or English questions into SQL, guarded by sqlglot AST validation (single read-only SELECT, row limit, PII column blocking/masking), hybrid schema retrieval (keyword + nomic-embed-text), and an 8,192-token context budget. IT publishes 3-state versioned snapshots (draft/published/modified) to End-User Dashboards powered by zero-LLM CTE table-shadowing filter pushdown. Packaged as a Web App (FastAPI + React 19 + TypeScript + bundled Apache ECharts) and Desktop Apps (C# .NET 8 Photino.NET and Python pywebview). Status: working demo, not yet deployed to production.",
      "highlights": [
        "100% Local Privacy-First Stack: Ollama (qwen3:14b, nomic-embed-text), DuckDB/SQLite, and bundled ECharts so customer data never leaves the machine.",
        "MSSQL .bak to DuckDB ETL & 72-Col Semantic View: Converts 200,000+ anonymized WIM records (~21.5 MB) into v_wim_mapped with 14-axle legal limits and 24-bit VRStatusCode decoding.",
        "23 Standard DOH WIM Report Templates: Direct SQL (<1s) on v_wim_mapped and AI Auto-Adapt on custom DBs with full TH/EN switching (110+ SQL aliases).",
        "Dual-Mode Studio/Dashboard & CTE Filter Slicers: 3-state snapshot versioning and zero-LLM CTE table-shadowing filter pushdown plus Headless Chrome PDF export.",
        "Interactive ER Diagram & SQL Safety: Crow's Foot ER canvas with 1-click Auto Join, sqlglot AST read-only/PII guardrails, and Web/C# Photino.NET/pywebview packaging."
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Ollama (Qwen3 14B)",
        "sqlglot",
        "DuckDB",
        "SQLite",
        "React 19",
        "TypeScript",
        "Apache ECharts",
        "C# (.NET 8)",
        "pywebview"
      ],
      "featured": true
    }
  ],
  "projects": [
    {
      "id": "stafflenz-ai-worker-monitor",
      "title": "StaffLenz AI: Edge-to-Cloud Workplace Activity & Face Recognition (PoC)",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Edge-to-cloud CV PoC validated on 2 live cameras (USB/RTSP) and 10 subjects (8 reference photos each) targeting 100 cameras",
      "shortSummary": "Edge-to-cloud workplace vision PoC using YOLOv11n-Pose (OpenVINO FP16), InsightFace ArcFace (512D ONNX), ByteTrack, and PolygonZone.",
      "fullDescription": "Built an edge-to-cloud computer vision PoC and architecture blueprint at Yourhome targeting 100 CCTV streams and 100 workers, validated end-to-end across 2 live cameras (USB webcam and RTSP IP camera) and 10 subjects (8 reference photos per person across frontal, side, and downward-tilt angles). Replaced legacy dlib (128D) with InsightFace buffalo_l (ArcFace 512D via ONNX Runtime) paired with YOLOv11n-Pose (Intel OpenVINO FP16 IR) on edge CPUs. Stabilized tracking and RTSP streams using supervision.ByteTrack (60-frame buffer), EMA box smoothing, pose-keypoint ghost filtering, async ThreadPoolExecutor face recognition, and FFmpeg low-delay buffer flushing. Integrated supervision.PolygonZone desk monitoring, SSE live dashboard updates, local-first activity logging, Firestore, Cloud Run, and a 1-click Ngrok dynamic stream bridge.",
      "highlights": [
        "CPU-optimized PoC inference pairing YOLOv11n-Pose (Intel OpenVINO FP16 IR) with InsightFace buffalo_l (ArcFace 512D / ONNX Runtime)",
        "Replaced dlib (128D) with ArcFace (512D), pose/blur/yaw quality gates, 0.97 embedding dedupe, and adaptive cosine matching (0.35-0.36 base, 0.04 margin)",
        "Stabilized multi-person tracking via supervision.ByteTrack (track_buffer=60), EMA smoothing (alpha=0.65, hold=0.85s), and async ThreadPoolExecutor face ID",
        "Desk zone state machine (WORKING/IDLE/SLEEPING/WRONG_WORKER/ABSENT) using supervision.PolygonZone (3-anchor OR)",
        "Multi-tenant FastAPI + Cloud Firestore + GCP Cloud Run dashboard with SSE live events and 1-click Ngrok-to-Firestore dynamic tunnel sync",
        "Streamlined Docker builds by removing dlib/cmake/build-essential and using PyTorch CPU wheel (~150 MB vs ~2.5 GB CUDA wheel)"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "YOLOv11n-Pose",
        "InsightFace (ArcFace 512D)",
        "OpenVINO (FP16)",
        "ONNX Runtime",
        "OpenCV",
        "Supervision (ByteTrack / PolygonZone)",
        "SSE",
        "Firestore",
        "Cloud Run",
        "Docker",
        "Ngrok"
      ],
      "featured": true
    },
    {
      "id": "yourhome-analysis-db",
      "title": "YourHome Behavioral Analytics ETL & Executive BI Platform",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Automated daily behavioral ETL (AWS RDS MySQL + GA4 + GSC -> zlib Firestore) filtering up to 84.6% Googlebot noise on sampled days",
      "shortSummary": "Automated behavioral analytics pipeline consolidating AWS RDS MySQL api_logs, GA4, and Search Console into a C-level Cloud Run dashboard.",
      "fullDescription": "Built an automated end-to-end first-party behavioral analytics and BI platform at Yourhome consolidating 3+ months of user journeys, demographics, search intents, and click flows for C-level stakeholders. Orchestrated daily at 08:00 Asia/Bangkok via Cloud Scheduler calling FastAPI on GCP Cloud Run (2Gi RAM, 1800s timeout). Connects to AWS RDS MySQL (your_true_home) via EC2 SSH bastion using key-action IP pre-filtering and DataFrame slimming (dropping large JSON response blobs with explicit GC) to stay within 2 GiB RAM. Applies 30-minute inactivity sessionization, 5-second burst debouncing, 3-tier geocoding fallback (Firestore cache -> offline Bangkok districts -> OSM Nominatim), and two-layer bot filtering synced with official OpenAI crawler feeds (GPTBot, OAI-SearchBot, ChatGPT-User) plus search-engine CIDR rules (removing up to 84.6% Googlebot noise on sampled high-traffic days). Splits and zlib-compresses large arrays into Cloud Firestore documents to bypass the 1 MiB document limit.",
      "highlights": [
        "Automated daily ETL (Cloud Scheduler -> FastAPI Cloud Run 2Gi) ingesting AWS RDS MySQL api_logs (via EC2 SSH bastion), GA4 Data API, and GSC API",
        "Behavioral modeling in Python/Pandas: 30-minute session splits, 5-second burst merging, and hierarchical action prioritization",
        "Memory & storage optimization: key-action IP pre-filtering, slim_api_logs_dataframe() + gc.collect(), and zlib-compressed split Firestore docs (bypassing 1 MiB limit)",
        "Two-layer bot & staff filtering: auto-syncs official OpenAI crawler IP feeds + CIDR rules at sync time (up to 84.6% Googlebot noise filtered on sampled days) and subtracts team IPs client-side",
        "3-tier geocoding fallback (Firestore cache -> offline BKK districts -> Nominatim) + batched ip-api.com geolocation powering a Chart.js & Leaflet SPA dashboard"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Pandas",
        "AWS RDS MySQL (SSH Bastion)",
        "GA4 Data API",
        "GSC API",
        "Google Cloud Firestore",
        "zlib",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Chart.js",
        "Leaflet.js"
      ],
      "featured": true
    },
    {
      "id": "agentic-scraping-vlm-search",
      "title": "Multi-Source Real Estate ETL & Multimodal Visual AI Platform",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "3 Cloud Run microservices & 5 Firestore DBs: hybrid Gemini/rule-based normalization, True Color V3 (76/24), Smart Image Ranking & AVIF/pHash media pipeline",
      "shortSummary": "3-container Cloud Run ETL and Visual AI platform standardizing listings across 5 Firestore DBs with Gemini Vision, 989-line fallback rules, and AVIF/pHash.",
      "fullDescription": "Built a multi-service real estate ETL and multimodal visual AI enrichment platform at Yourhome deployed as 3 Cloud Run Docker microservices (scrape_url_api, main_api_true_color, main_worker) backed by 5 isolated Cloud Firestore databases. Implemented a multi-tier ingestion layer (curl_cffi Chrome120 TLS, httpx, __NEXT_DATA__ parsers, Playwright stealth fallback) with a 4-hour session heartbeat daemon syncing rotating cookies in Firestore. Paired Google Gemini (2.5-flash) with a 989-line deterministic rule-based mapper and Starlette PermissiveJSONMiddleware for resilient normalization. Built Visual AI True Color V3 (14 standard colors weighted 76% wall/floor to 24% furniture with verify-before-upload Firestore persistence), Smart Image Ranking (Pydantic ImageRankResult + S3-to-CDN URL rewriting), in-memory 512px AVIF/WebP + imagehash.phash deduplication, and Longdo-first hybrid geocoding.",
      "highlights": [
        "Containerized 3 Cloud Run microservices across 5 isolated Firestore DBs with API failover, token TTL management, and HTTP 429 exponential backoff",
        "Multi-tier ingestion using curl_cffi (Chrome120 TLS), httpx, and a 4-hour background Cookie Heartbeat Daemon synced via Firestore",
        "Hybrid normalization pairing Gemini 2.5 Flash (fallback 1.5 Flash) with a 989-line deterministic rule-based mapper and PermissiveJSONMiddleware",
        "Visual AI True Color V3 (14 colors: 76% wall/floor, 24% furniture) with verify-before-upload guards and Smart Image Ranking (Pydantic structured output)",
        "In-memory 512px AVIF/WebP media optimization with imagehash.phash deduplication, S3-to-CDN rewriting, and Longdo-first hybrid geocoding"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Flask",
        "Google Gemini (2.5/3.5 Flash)",
        "Pydantic",
        "curl_cffi",
        "httpx",
        "Playwright",
        "Pillow (AVIF/WebP)",
        "ImageHash (pHash)",
        "Google Cloud Firestore",
        "Longdo & Google Maps APIs",
        "Docker",
        "Cloud Run"
      ],
      "featured": true
    },
    {
      "id": "ai-audio-extraction-speech-to-search",
      "title": "Thai/EN Speech-to-Search Voice Ingestion Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Yourhome Platform",
      "impact": "Async FastAPI voice-to-query service on Cloud Run (1 vCPU/512Mi) mapping Thai/EN speech into 42 structured search fields in ~2-3s",
      "shortSummary": "Async voice search converting Thai/English speech into 42 structured property search fields via in-memory FFmpeg, Groq Whisper/Llama 3.3, and Gemini fallback.",
      "fullDescription": "Built an asynchronous Thai and English voice-and-text ingestion microservice at Yourhome deployed on GCP Cloud Run (1 vCPU / 512Mi, --cpu-throttling) with deferred lazy initialization for reliable startup probes. Streams uploaded audio directly in RAM through an in-memory FFmpeg remux/transcode pipe (fixing raw ADTS .aac sync loss with zero disk I/O), transcribes via AsyncGroq whisper-large-v3 with Whisper hallucination/garbage filtering, checks Firestore-cached preset shortcuts (0.0s LLM bypass on exact hit), and extracts a 42-field Pydantic v2 PropertySearchInfo schema in a single pass via Groq llama-3.3-70b-versatile (JSON mode) with automatic Gemini 2.5 Flash REST fallback over keep-alive httpx. Applies hierarchical difflib.SequenceMatcher normalization over 8 bundled reference CSVs (1,937 rows covering provinces, BKK districts/roads, 139 BTS/MRT stations with lat/lng, universities, and 871 condo/house projects) with RTGS romanization and TH/EN display localization.",
      "highlights": [
        "In-memory FFmpeg pipeline (pipe:0/pipe:1) remuxing ADTS .aac to .m4a or 16 kHz mono .wav with zero disk I/O",
        "Dual-engine single-pass JSON extraction: Groq whisper-large-v3 + llama-3.3-70b-versatile with automatic Gemini 2.5 Flash REST fallback (~2-3s E2E observed)",
        "42-field Pydantic v2 PropertySearchInfo schema with Whisper hallucination filtering and RTGS Thai romanization guardrails",
        "Hierarchical difflib fuzzy normalization over 8 bundled master CSVs (1,937 rows) disambiguating BKK districts, roads, and 139 BTS/MRT stations with coordinates",
        "Deferred lazy service initialization and Firestore reference cache (stt_reference_cache) running on 1 vCPU / 512Mi Cloud Run"
      ],
      "techStack": [
        "Python 3.11",
        "FastAPI",
        "Pydantic v2",
        "Groq (Whisper-large-v3 & Llama 3.3 70B)",
        "Gemini 2.5 Flash REST",
        "httpx",
        "FFmpeg",
        "difflib",
        "Google Cloud Firestore",
        "Docker",
        "GCP Cloud Run"
      ],
      "featured": true
    },
    {
      "id": "multi-agent-bot-tester-qa",
      "title": "QA Automation & Two-Phase API Fuzzing Framework",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Two-phase API fuzzing (846-876 calls across 3 versions) + local scoring audit vs preprod MySQL, cutting QA from 1-4 hours to 15-30 minutes",
      "shortSummary": "Python QA framework auditing 3 compatibility API versions (846-876 calls) against preprod MySQL via SSH tunnel and local reference math.",
      "fullDescription": "Built a Python QA automation and two-phase API fuzzing suite at Yourhome validating 3 compatibility API versions (/optional-gender, /no-dob, /v3) across 274-284 pruned filter combinations and 8 sort modes (846-876 API calls per full run). Cross-checks responses against preprod MySQL (your_home_preprod) over an EC2 SSH bastion tunnel (credentials fetched via GCP Secret Manager), prefetching property_color_analyses and batch-querying university/station distance cache tables to eliminate N+1 bottlenecks. Implemented a local ground-truth Numerology and Feng Shui scoring engine (score_calculator.py + mapping.json) to audit backend scores within +-0.5 tolerance, plus a ghost property detector reconciling search vs detail endpoints, exporting results in batches of 800 rows to Google Sheets. Also evaluated Gemini 3.1 Flash Lite planning and Playwright Flutter Web Semantics Tree automation, then deliberately pivoted the core verification path to deterministic Python assertions for repeatable accuracy, cutting manual regression checks from ~1-4 hours to ~15-30 minutes.",
      "highlights": [
        "Two-phase API fuzzing matrix across 3 compatibility API versions: 8 all-null sort tests + 274-284 pruned filter combos (846-876 API calls/run)",
        "Local Python ground-truth Numerology & Feng Shui scoring engine (mapping.json) auditing backend scores against preprod MySQL records",
        "Secure SSH bastion tunneling (pymysql + sshtunnel + GCP Secret Manager) with table prefetching and batch POI cache checks eliminating N+1 queries",
        "Ghost property reconciliation (search vs detail API) and batched Google Sheets reporting (800 rows/batch via gspread)",
        "Pragmatic engineering pivot from experimental Gemini Flash Lite + Playwright Flutter Semantics Tree to deterministic API/DB assertions (1-4h -> 15-30m)"
      ],
      "techStack": [
        "Python",
        "Requests",
        "PyMySQL",
        "SSHTunnel / Paramiko",
        "GCP Secret Manager",
        "Google Sheets API (gspread)",
        "Playwright",
        "Gemini API",
        "Postman Collections"
      ],
      "featured": true
    },
    {
      "id": "3d-room-scan-texture-pipeline",
      "title": "3D Room Scan Mesh Cleaning & Web Viewer Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "Yourhome Platform",
      "impact": "3D mesh cleaning, USDZ-to-GLTF conversion & Three.js web rendering",
      "shortSummary": "Spatial pipeline converting USDZ LiDAR room scans into lightweight GLTF models with 60 FPS Three.js web rendering.",
      "fullDescription": "Developed a 3D asset processing pipeline converting Apple RoomPlan USDZ spatial scans into web-optimized GLTF/GLB models. Implemented Open3D and Trimesh routines for vertex deduplication, normal recalculation, and quadric decimation, reducing asset file sizes by ~75% while maintaining 60 FPS interactive rendering in Three.js.",
      "highlights": [
        "USDZ to GLTF/GLB geometry and material conversion microservice",
        "Mesh cleaning with Open3D and Trimesh: vertex deduplication and normal repair",
        "Texture atlas re-projection and lighting normalization",
        "Interactive Three.js web viewer for room dimension inspection"
      ],
      "techStack": [
        "Python",
        "Open3D",
        "Trimesh",
        "Three.js",
        "FastAPI",
        "USD Core",
        "GLTF / GLB",
        "Docker"
      ],
      "featured": false
    },
    {
      "id": "real-estate-core-scoring-infrastructure",
      "title": "Real Estate Scoring & Location Analytics Engine",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Composite location scoring, walking distance engine & multi-variable ranking",
      "shortSummary": "Microservice calculating multi-factor property scores, walking distance matrices, and price-per-sqm value distributions.",
      "fullDescription": "Built a backend data processing microservice at Yourhome calculating multi-factor property scores: transit walking distances (OSRM / Google Maps APIs), neighborhood amenity density, and price-per-square-meter value metrics relative to local distributions. Maintained data sync between MySQL database and Google Cloud Firestore.",
      "highlights": [
        "Composite property scoring engine with parameterized weighting",
        "Transit walking distance and travel time calculation with OSRM and Maps APIs",
        "Price-per-sqm value scoring relative to neighborhood baseline distributions",
        "Data synchronization between MySQL and Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "MySQL (SSH Tunnel)",
        "Google Cloud Firestore",
        "SSHTunnel",
        "Pydantic",
        "Pandas",
        "NumPy",
        "Docker"
      ],
      "featured": false
    },
    {
      "id": "yourhome-seo-sitemap-engine",
      "title": "Dynamic Multilingual SEO & Sitemap Microservice",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Paginated multilingual XML sitemaps (1,000 URLs/page, hreflang TH/EN) + Firestore chunked cache + Cloud Scheduler on Cloud Run (30+ pages indexed in GSC)",
      "shortSummary": "FastAPI Cloud Run microservice serving paginated multilingual XML sitemaps (hreflang TH/EN) with Firestore chunked caching and feature-flagged Schema.org JSON-LD.",
      "fullDescription": "Built and deployed a containerized SEO and Sitemap microservice (Python 3.11 + FastAPI) on GCP Cloud Run (asia-southeast1, 512Mi) serving paginated multilingual XML sitemaps (1,000 URLs/page, GET/HEAD, hreflang TH/EN + x-default, and image:image tags) across static, property, article, preset, listing, and developer feeds. Decoupled crawler traffic from upstream APIs and AWS RDS MySQL articles using 5 Cloud Firestore collections (2,500 items/doc chunks, 400-op incremental batches) refreshed via Cloud Scheduler (/internal/refresh-cache), with optional SSH bastion + GCP Secret Manager PEM retrieval. Standardized URL slugs in slug_helper.py and built a feature-flagged deterministic Schema.org JSON-LD generator (Apartment/Townhouse/SingleFamilyResidence, Offer, AggregateRating, FAQPage). Submitted and maintained sitemaps in Google Search Console (30+ search pages/feeds indexed).",
      "highlights": [
        "Paginated multilingual XML sitemaps (1,000 URLs/page) with hreflang (th, en, x-default) and image:image tags supporting GET and HEAD",
        "Cloud Firestore chunked caching (2,500 items/doc, 400-op incremental batches) refreshed automatically by GCP Cloud Scheduler",
        "Shared URL slug helper (slug_helper.py) and feature-flagged Schema.org JSON-LD module (Apartment/Townhouse/SingleFamilyResidence, Offer, AggregateRating, FAQPage)",
        "AWS RDS MySQL articles integration designed with optional SSH bastion tunneling and GCP Secret Manager PEM key retrieval",
        "Indexed 30+ search pages/feeds in Google Search Console (GSC) and analyzed subdomain vs root-domain SEO authority trade-offs"
      ],
      "techStack": [
        "Python 3.11",
        "FastAPI",
        "Pydantic Settings",
        "Google Cloud Firestore",
        "MySQL / AWS RDS (SSH)",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Docker",
        "XML / Schema.org JSON-LD"
      ],
      "featured": false
    },
    {
      "id": "pickleball-cv-ai-capture-scoring",
      "title": "Pickleball AI: Edge Video Analysis & IoT Scoring Prototype",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Trajectory tracking, rally hit extraction & Gemini Flash video reasoning",
      "shortSummary": "Edge-to-cloud prototype pairing Raspberry Pi sensors with Gemini Flash and YOLO ball tracking to score rallies.",
      "fullDescription": "Developed an edge-to-cloud sports analytics prototype. Used audio and motion triggers on Raspberry Pi boards to identify rally start/end points, sliced lightweight video clips, and sent them to Google Gemini Flash and YOLO models to evaluate score updates and rule compliance.",
      "highlights": [
        "Edge-to-Cloud design (Raspberry Pi edge trigger + Cloud VLM)",
        "Audio impact detection (paddle hit triggers) + motion settle detection",
        "YOLO trajectory tracking for ball bounding and court baseline zone mapping",
        "Google Gemini Flash multimodal video reasoning for rule verification"
      ],
      "techStack": [
        "Python",
        "OpenCV",
        "YOLOv8",
        "YOLOv11",
        "Google Gemini",
        "Google Gemini Flash",
        "FFmpeg",
        "Raspberry Pi",
        "ESP32",
        "Node.js",
        "Vite / React"
      ],
      "featured": false
    },
    {
      "id": "drone-crack-detection-geospatial-cv",
      "title": "Structural Crack Detection on Drone Aerial Footage",
      "type": "company",
      "typeLabel": "Internship Experience",
      "companyName": "SKYVIV",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "SKYVIV",
      "impact": "CNN classification & OpenCV tracking for pipe inspection on high-res drone footage",
      "shortSummary": "Aerial inspection system combining CNN classification and OpenCV tracking to detect structural pipeline cracks.",
      "fullDescription": "Developed during the AI & Geospatial internship at Sky Visual Imaging Venture (SKYVIV). Designed to inspect industrial pipes from high-resolution drone camera feeds using Deep Learning CNN candidate classification and OpenCV spatial R-Tree indexing for continuous crack landmark tracking.",
      "highlights": [
        "Two-phase architecture: CNN deep learning classification + OpenCV tracking",
        "High-resolution drone video processing with perspective compensation",
        "Spatial indexing using R-Tree for continuous crack landmark tracking",
        "Morphological contour measurement for crack width and length estimation"
      ],
      "techStack": [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "NumPy",
        "R-Tree",
        "Matplotlib"
      ],
      "featured": false
    },
    {
      "id": "geospatial-crop-yield-prediction",
      "title": "Geospatial AI & Satellite Crop Yield Prediction",
      "type": "company",
      "typeLabel": "Internship Research",
      "companyName": "SKYVIV",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "SKYVIV",
      "impact": "Random Forest & Gradient Boosting regression on multispectral satellite imagery (NDVI/EVI)",
      "shortSummary": "Machine learning regression framework predicting crop yield using Sentinel-2 multispectral indices (NDVI/EVI) and climate data.",
      "fullDescription": "Geospatial data science internship research at SKYVIV predicting crop yields. Processed satellite multispectral remote sensing data to compute vegetation health indices (NDVI, EVI, SAVI), combined with meteorological climate data, evaluated using Random Forest and Gradient Boosting regression models.",
      "highlights": [
        "Multispectral satellite remote sensing data ingestion (Sentinel-2 / Landsat)",
        "Vegetation index computation: NDVI, EVI, SAVI, and NDWI",
        "Multi-modal fusion: Remote sensing spectral bands + weather climate data + soil metrics",
        "Random Forest and Gradient Boosting regression models with cross-validation"
      ],
      "techStack": [
        "Python",
        "MATLAB",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "Rasterio",
        "Geopandas",
        "Matplotlib"
      ],
      "featured": false
    },
    {
      "id": "thai-lpr-deep-learning-ocr",
      "title": "Multi-Country License Plate Recognition (Thai & Lao LPR) & Traffic Analytics",
      "type": "company",
      "typeLabel": "Project-Based · TELEWORK INTEGRATION COMPANY LIMITED",
      "companyName": "TELEWORK INTEGRATION",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Deep Learning",
      "badge": "Project-Based · TELEWORK",
      "image": "assets/LPR.jpeg",
      "impact": "Project-based LPR & traffic analytics for TELEWORK INTEGRATION: Lao LPR deployed in production, ~200ms CPU inference per plate, Apache-2.0/MIT permissive stack",
      "shortSummary": "Project-based Multi-Country LPR system for TELEWORK INTEGRATION COMPANY LIMITED: 2-stage plate localization (PicoDet-S + 4-corner MobileNetV3), Thai/Lao routing, and <=200ms CPU inference.",
      "fullDescription": "Project-based deep learning microservice and pipeline engineered for TELEWORK INTEGRATION COMPANY LIMITED to integrate into existing transport-sector software for Department of Land Transport operations. Built with 100% commercially permissive architectures (Apache-2.0 / MIT / BSD-3), avoiding restrictive AGPL copyleft licensing constraints. Uses a clear 2-stage plate localization and rectification workflow: PicoDet-S rectangular plate detection followed by a MobileNetV3 4-corner keypoint regressor with subpixel homography perspective transform (to canonical 320x160 frontal view), explicit Thai/Lao country layout routing (with an inverted 'Flip-and-Detect' workflow for Lao plates), and dual-engine character recognition (MobileNetV2/V4 + ResNet18-BiLSTM-CTC). The Lao LPR modules are deployed in production for transport-sector operations, the Thai pipeline is standardized on permissive PicoDet-S with matching train-serve preprocessing (+5.8% accuracy), and the 4-point BEV homography lane-straddling detection engine is under active development for production deployment. Benchmarked across 8,296 multi-country validation crops (derived from 2,300+ manually annotated plates), the pipeline achieves 99.42% combined character recall (Top-1) and 98.80% combined province classification accuracy across 77 Thai and 19 Lao provinces, with 86.40% single-frame whole-plate accuracy (>95.5% via multi-frame temporal voting) at ~200ms per plate on CPU.",
      "highlights": [
        "Project-Based Production Scope: Developed for TELEWORK INTEGRATION COMPANY LIMITED to integrate with existing transport-sector software. Lao LPR is deployed in production, the Thai pipeline is unified on permissive PicoDet-S, and lane-straddling detection is under active development.",
        "2-Stage Plate Localization & Perspective Transform: Rectangular plate detection (PicoDet-S [Apache-2.0]) followed by 4-corner keypoint regression (MobileNetV3) and OpenCV homography unwarping to canonical 320x160 perspective.",
        "100% Commercially Permissive: Engineered with Apache-2.0, MIT, and BSD-3 architectures (PicoDet-S, LibreDFINE, MobileNetV2/V3/V4, ResNet18), avoiding restrictive AGPL copyleft constraints.",
        "<=200ms Per-Plate CPU Latency: Enforced strict train-serve resolution parity and dynamic ambient median background padding (+5.8% provincial accuracy), achieving ~200ms full-pipeline CPU inference per plate.",
        "Multi-Country Benchmark & Routing: Explicit Thai/Lao routing (MobileNetV3-Small) achieving 99.42% combined character recall (Top-1, 5,990 crops) and 98.80% province accuracy (2,306 crops across 77 Thai and 19 Lao provinces); 86.40% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus).",
        "Highway Lane Straddling & BEV Radar Map: Developing a lane-straddling detection engine (lane_engine.py) for production using 4-point corridor calibration (3.5m x 35m) and physical cab/wheel ground contact estimation on a Bird's Eye View (BEV) radar plane.",
        "Dual-Engine Character OCR: High-speed char box detection feeding fused balanced MobileNetV2/V4 and continuous ResNet18-BiLSTM-CTC sequence model with Department of Land Transport (DLT) syntax invariant gating.",
        "GCP Cloud-Native & Standalone ONNX: Exported to standalone ONNX (Opset 18) and containerized FastAPI microservice on Cloud Run with asynchronous Firestore and BigQuery persistence."
      ],
      "metrics": [
        {
          "label": "Character Recall",
          "value": "99.42%",
          "sub": "Combined Thai & Lao (Top-1)"
        },
        {
          "label": "Province Accuracy",
          "value": "98.80%",
          "sub": "77 Thai + 19 Lao provinces"
        },
        {
          "label": "Temporal Match",
          "value": ">95.5%",
          "sub": "3–5 frame consensus voting"
        },
        {
          "label": "End-to-End Latency",
          "value": "75–95ms",
          "sub": "Full pipeline on standard CPU"
        }
      ],
      "techStack": [
        "Python",
        "PyTorch",
        "PicoDet-S",
        "LibreDFINE",
        "MobileNetV4",
        "ResNet18",
        "BiLSTM",
        "CTC Loss",
        "Planar Homography (BEV)",
        "OpenCV",
        "ONNX Runtime",
        "FastAPI",
        "Docker",
        "GCP Cloud Run",
        "Firestore",
        "BigQuery"
      ],
      "architecture": "\n+--------------------+     +----------------------------------+     +-----------------------------+\n| Input Camera Frame | --> | Stage 1: D-FINE / PicoDet Plate  | --> | Stage 1.1: MobileNetV3      |\n| (Image / RTSP)     |     | Bounding Box Localization        |     | 4-Corner Keypoint Regressor |\n+--------------------+     +----------------------------------+     +-----------------------------+\n                                                                                  |\n                                          +---------------------------------------+\n                                          | (cv2.warpPerspective to 320x160 Deskewed)\n                                          v\n+--------------------+     +----------------------------------+     +-----------------------------+\n| Stage 1.5: Country | --> | Stage 2: Component Segmentation  | --> | Thai Chars Crop /           |\n| Classifier (TH/LA) |     | D-FINE-Nano ('chars' & 'prov')   |     | Inverted Lao Flip-and-Detect|\n+--------------------+     +----------------------------------+     +-----------------------------+\n                                                                                  |\n                                          +---------------------------------------+\n                                          |\n                                          v\n+-------------------------------------------------------------------------------------------------+\n| Stage 3A: RF-DETR-Base Char Boxes + Dual-Engine OCR (50-Class MobileNetV2: 99.58% Top-1          |\n|           + ResNet18-BiLSTM-CTC)                                                                 |\n| Stage 3B: Grayscale ResNet34 Province Classifier (77 Thai Provinces: 99.90% Val Top-1, v4)       |\n| Stage 4:  DLT Legal Syntax Validation & Method A+C Spatial Gap Gating                           |\n+-------------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+-------------------------------------------------------------------------------------------------+\n| GCP Cloud Run (Docker/FastAPI) + Async Worker -> Firestore (lpr-db) + BigQuery (lpr_query)       |\n| JSON Structured Output: { plate: \"1กข 9999\", province: \"กรุงเทพมหานคร\", latency: \"78ms\" }       |\n+-------------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Subpixel Keypoint Homography Rectification**: Replaced heavy oriented bounding box (OBB) networks with a lightweight MobileNetV3 4-corner coordinate regressor (~3.2ms), enabling clean ONNX export without custom C++ rotated NMS operators.",
        "**Lao Flip-and-Detect Workflow**: Vertically inverts Lao plate layouts during detection to map numbers to top rows, directly reusing Thai component segmentation and cutting VRAM footprint in half.",
        "**Method A+C Spatial Gap Gating & DLT Syntax Invariants**: Enforces Thai vehicle registration grammar rules and physical character spacing checks to eliminate screw head and frame artifact hallucinations.",
        "**Dual Cloud Persistence with 0ms Latency Impact**: Cloud Run-native auto-detection with a ThreadPoolExecutor async worker streaming every recognition into Firestore (real-time UI documents with base64 plate crops) and BigQuery (SQL analytics rows) without blocking inference."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/api_server.py (Multi-Stage Permissive LPR Pipeline with Subpixel Rectification)",
        "code": "class MultiCountryLPRPipeline:\n    def __init__(self, config: Config):\n        # 100% Commercially Permissive Architecture (Apache-2.0 / MIT / BSD-3)\n        self.plate_detector = DFineDetector(config.MODEL_1_PATH)       # D-FINE-Nano / PicoDet-S\n        self.corner_regressor = CornerRegressor(config.CORNER_PATH)   # MobileNetV3 Keypoint (8 coords)\n        self.country_cls = CountryClassifier(config.COUNTRY_PATH)     # MobileNetV3-Small (TH vs LA)\n        self.comp_detector = DFineDetector(config.MODEL_2_PATH)       # 'plate_char' & 'province'\n        self.char_box_detector = RFDetector(config.MODEL_3A_PATH)     # RF-DETR-Base char boxes\n        self.char_cls = MobileNetV2CharClassifier(num_classes=50)     # v4: 99.71% Top-1 / 99.91% Top-3\n        self.ctc_ocr = ResNetBiLSTMCTC(num_classes=71)                # Continuous sequence OCR\n        self.thai_prov_model = ResNet34Grayscale(num_classes=77)      # v4: 99.90% Val Top-1 (leak-free split)\n        self.cloud_storage = CloudStorageManager(config)              # Firestore + BigQuery async worker\n\n    def process_frame(self, frame: np.ndarray) -> dict:\n        # Stage 1: Plate Localization & Smart 12% Margin Padding\n        plate_box = self.plate_detector.predict(frame)\n        plate_crop = extract_margin_crop(frame, plate_box, margin=0.12)\n\n        # Stage 1.1: 4-Corner Continuous Coordinate Regression (3.2ms)\n        corners = self.corner_regressor.predict(plate_crop) # [TL, TR, BR, BL]\n        canonical_plate = cv2.warpPerspective(plate_crop, cv2.getPerspectiveTransform(corners, TARGET_320x160))\n\n        # Stage 1.5: Country / Layout Classifier (99.9% Accuracy)\n        is_lao = self.country_cls.predict(canonical_plate) == 1\n\n        # Stage 2: Flip-and-Detect Workflow for Inverted Lao Geometry\n        detect_target = cv2.flip(canonical_plate, 0) if is_lao else canonical_plate\n        components = self.comp_detector.predict(detect_target)\n\n        # Stage 3A & 3B: Dual-Engine Character OCR + 77-Province Classification\n        chars_crop = invert_box(components['chars'], canonical_plate.shape) if is_lao else components['chars']\n        char_boxes = self.char_box_detector.predict(chars_crop)   # RF-DETR-Base localization\n        chars_text = self.dual_engine_recognize(chars_crop, char_boxes)  # Method A+C Spatial Fusion\n        province_name = self.classify_province(components['province'], is_lao=is_lao)\n\n        # Stage 4: DLT Legal Syntax Invariant Guard\n        validated_plate = PlateLabelValidator.validate_format(chars_text)\n\n        # Async cloud persistence: Firestore + BigQuery (0ms added inference latency)\n        self.cloud_storage.submit_async(result)\n\n        return {\n            \"country\": \"LA\" if is_lao else \"TH\",\n            \"plate_number\": validated_plate,\n            \"province\": province_name,\n            \"latency_ms\": 78.4\n        }"
      },
      "featured": true
    },
    {
      "id": "sick-tems-3d-lidar-monitor",
      "title": "SICK TEMS 3D LiDAR Vehicle Reconstruction & Integration Platform",
      "type": "company",
      "typeLabel": "Project-Based · TELEWORK INTEGRATION COMPANY LIMITED",
      "companyName": "TELEWORK INTEGRATION",
      "category": "geospatial-3d",
      "categoryLabel": "Geospatial AI & 3D Analytics",
      "badge": "Project-Based · TELEWORK",
      "impact": "Local Windows service & WPF/WebView2 3D desktop app parsing SICK TEMS binary LiDAR streams (~20-50 KB/vehicle) with non-blocking JSON forwarding to 6 transport systems",
      "shortSummary": "Windows service & WPF/WebView2 desktop app parsing SICK TEMS binary 3D LiDAR point clouds, reconstructing 3D meshes, and forwarding JSON to production transport software.",
      "fullDescription": "Project-based desktop application and Windows background service (TEMS LIDAR CS) engineered for TELEWORK INTEGRATION COMPANY LIMITED to ingest raw binary 3D LiDAR point cloud streams from internal SICK TEMS highway gantry ports (TCP or WebSocket relay). Direct scanline mesh stitching with Flat Face Normals reconstructs crisp 3D vehicle models locally, while compact .data files (~20-50 KB/vehicle) and headless GDI+ JPEG thumbnails (1280x960) are indexed in SQLite WAL with automated retention purging. Generates .glb (glTF 2.0) and JSON v1.1 payloads on-demand and forwards structured JSON via a non-blocking Channel<string> queue to 6 downstream production systems (Weigh-In-Motion, Speed Measurement, Lane-Straddling Detection, Axle-Spacing, Vehicle Classification, and LPR). Desktop UI embeds WebView2 (Three.js r170, fallback Edge/Chrome app mode) plus a VM-Share legacy web converter (JsonTo3DConverter.cs + Pure ES5 Three.js r128) with 1:1 lighting parity. Prototyped in Python (11 unit tests) and built as hardened AI-assisted .NET 8/C# single-file executables validated on CPU-only VMware hosts.",
      "highlights": [
        "Binary Protocol Ingestion: Parses SICK TEMS Info TCP/WebSocket-relay binary framing, heartbeats, XML metadata, and double-precision 3D point clouds.",
        "Direct Scanline 3D Mesh Reconstruction: Preserves laser sweep order with Flat Face Normals and ground projection (y = 0) without 2.5D grid stair-stepping.",
        "Edge Storage & Retention Optimization: Persists ~20-50 KB raw .data + headless GDI+ JPEG thumbnails in SQLite WAL with automated purging and on-demand .glb/JSON generation.",
        "Non-Blocking JSON Forwarding: Unbounded Channel<string> HTTP POST worker feeding 6 downstream transport modules (WIM weighing, speed, lane, axle, classification, LPR).",
        "Dual Rendering & VMware Validation: WPF + WebView2 (Three.js r170) desktop app, Pure ES5 legacy web converter (Three.js r128), and hardened .NET 8 single-file executables validated on CPU-only VMware hosts."
      ],
      "techStack": [
        "C# (.NET 8)",
        "Python",
        "WPF + WebView2",
        "Three.js (r170 & ES5 r128)",
        "glTF 2.0 (.glb)",
        "SQLite (WAL)",
        "TCP / WebSocket",
        "JSON Schema v1.1"
      ],
      "featured": true
    },
    {
      "id": "thai-legal-retrieval-hybrid-rag",
      "title": "Thai Legal Retrieval & Hybrid RAG Chatbot (Multi-Channel)",
      "type": "personal",
      "typeLabel": "Independent Project · Live on GCP Cloud Run",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "impact": "Multi-channel (Web/LINE/Discord/OpenClaw/CLI) Thai legal RAG chatbot live on Cloud Run: ~660K Pinecone vectors, LangGraph agent, weighted RRF (0.7/0.3), and multi-LLM failover",
      "shortSummary": "Multi-channel Thai legal RAG chatbot live on Cloud Run: 660K+ Pinecone vectors, LangGraph multi-turn agent, weighted Vector+BM25 (RRF) retrieval, and 4-provider LLM failover.",
      "fullDescription": "A production Thai legal RAG chatbot deployed on Google Cloud Run serving five channels (Web, LINE in-request webhook, Discord, OpenClaw, CLI) through a single shared lazy-singleton runtime and LangGraph agent. The StateGraph pipeline routes intent (regex greeting + LLM), transforms colloquial Thai into formal standalone questions plus up to 4 statutory search queries (with rule-based expand_legal_phrases fallback), retrieves across core_law (k=200), recent_law (k=50), and aspect queries (k=15) fused with PyThaiNLP BM25 via Weighted RRF (0.7 vector / 0.3 BM25), supports optional doc grading (disabled by default to cut 1 LLM call), and generates cited Legal Counselor answers strictly grounded in context. Indexes ~660,000 vectors (~1.93 GB) inside Pinecone Starter Free Tier (2 GB), runs a multi-LLM failover chain (Groq -> UNOROUTER -> Mistral -> Ollama), updates weekly via a Ratchakitcha PDF crawler with SHA-256 deduplication, and logs rolling 10-turn sessions to Firestore plus analytics to BigQuery (verified by 12 unit tests).",
      "highlights": [
        "LangGraph Conversation Agent: StateGraph with intent routing, statutory query transformation (JSON), SqliteSaver multi-turn checkpointer, and optional doc grading (AGENT_GRADE_DOCS=0 default)",
        "Weighted Multi-Aspect Hybrid Retrieval: Dense MiniLM-L12-v2 (384d) + PyThaiNLP BM25 fused via Weighted RRF (0.7/0.3) with target-law hard filtering and IAPP JSON unwrapping",
        "Multi-Channel Delivery: Shared runtime.py serving WCAG AA Web UI (TH/EN, Light/Dark), LINE Messaging API (in-request run_in_threadpool + webhookEventId 600s dedup), Discord, OpenClaw, and CLI",
        "Multi-Provider LLM Failover Chain: Groq -> UNOROUTER -> Mistral -> Ollama (skip immediate on 401/404, 1x backoff retry on 429/timeout)",
        "Pinecone Free-Tier Strategy & Weekly Crawler: ~660K vectors (~1.93 GB) inside Pinecone Starter 2 GB + weekly Ratchakitcha PDF crawler (PyMuPDF + ThaiLawSectionSplitter + SHA-256 SQLite dedupe)",
        "Dual Cloud Persistence & Tests: Firestore single-doc rolling window (10 turns), BigQuery append-only analytics, Secret Manager env sealing, and 12 unit tests passing"
      ],
      "metrics": [
        {
          "label": "Indexed Corpus",
          "value": "660K+ Vectors",
          "sub": "~1.93 GB in Pinecone Starter"
        },
        {
          "label": "Retrieval Strategy",
          "value": "Weighted RRF",
          "sub": "0.7 Dense + 0.3 Thai BM25"
        },
        {
          "label": "Live Channels",
          "value": "5 Channels",
          "sub": "Web · LINE · Discord · OpenClaw · CLI"
        },
        {
          "label": "Fresh Law Ingestion",
          "value": "Weekly",
          "sub": "Ratchakitcha crawler + SHA-256 dedupe"
        }
      ],
      "techStack": [
        "Python",
        "LangGraph",
        "LangChain",
        "ChromaDB",
        "Pinecone",
        "BM25",
        "Reciprocal Rank Fusion (RRF)",
        "Multi-LLM Failover Chain",
        "Ollama",
        "PyThaiNLP",
        "FastAPI",
        "LINE Messaging API",
        "discord.py",
        "PyMuPDF",
        "Pydantic",
        "Docker",
        "GCP Cloud Run",
        "Firestore",
        "BigQuery",
        "GCS",
        "Secret Manager"
      ],
      "architecture": "\n+-----------------------------------------------------------------------------------------------+\n|  Channels: Web Chat UI (FastAPI) · LINE (/line/webhook) · Discord Bot · OpenClaw · CLI        |\n|  LINE runs in-request via run_in_threadpool (avoids Cloud Run CPU throttle) + 600s event dedup|\n+-----------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LangGraph StateGraph Agent       | --> | Retriever: Weighted Hybrid RRF       | --> | Optional Doc Grading (flag-gated) |\n| Route Intent -> Query Transform  |     | Dense MiniLM (0.7) + PyThaiNLP BM25  |     | Default off to save 1 LLM call;   |\n| Multi-turn Memory (SqliteSaver)  |     | (0.3) + target-law hard filter       |     | grounded Legal Counselor prompt   |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |                                        |                                        |\n                  v                                        v                                        v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LLM Failover Chain               |     | Vector Store (swappable)             |     | Ratchakitcha Crawler (weekly)     |\n| Groq -> UNOROUTER -> Mistral     |     | Pinecone Serverless (~660K vectors,  |     | new gazetted laws -> splitter ->  |\n| -> Ollama (skip 401/404 fast)    |     | ~1.93 GB) or ChromaDB (GCS rsync)    |     | SHA-256 dedupe -> recent_law      |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |\n                  v\n+-----------------------------------------------------------------------------------------------+\n|  GCP: Cloud Run · Secret Manager (env_law) · Firestore rag-law-db (10-turn rolling doc)       |\n|        · BigQuery rag_law_query (analytics) · GCS chroma-db-law (snapshot) · Cloud Build      |\n+-----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**In-Request LINE Execution & Baked Embeddings**: Embedding weights (~470 MB) are baked into the Docker image so Cloud Run stays at min-instances 0 without exceeding LINE reply timeouts, while LINE runs in-request via run_in_threadpool with webhookEventId 600s dedup.",
        "**Weighted RRF & Statutory Query Transformation**: Rewrites colloquial Thai into formal legal search queries (with expand_legal_phrases fallback) and weights Vector (0.7) over PyThaiNLP BM25 (0.3) so broad Thai terms do not pull unrelated statutes.",
        "**Pinecone Starter Free-Tier Strategy**: Keeps 100% of core Thai codes from enactment and filters specialized acts to B.E. 2538+ plus B.E. 2568 updates (~660K vectors / ~1.93 GB inside the 2 GB Starter tier).",
        "**Thai-Statute-Aware Chunking**: Captures every statutory heading form (มาตรา 5, มาตราที่ 7/1, Thai numerals มาตรา ๓๙, ข้อที่ 5, ทวิ/ตรี/จัตวา) without mid-word cuts, injecting title+section headers into every chunk for precise citation."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/agent.py (LangGraph Legal RAG Agent: Intent Routing, Query Transform, Weighted RRF)",
        "code": "class ThaiLegalRAGState(TypedDict):\n    messages: list\n    documents: list\n    rewritten_query: str\n\ndef build_legal_agent(llm: LLMClient, retriever: HybridRRFRetriever) -> StateGraph:\n    graph = StateGraph(ThaiLegalRAGState)\n\n    def route_intent(state):\n        # Legal question -> retrieval; small talk -> polite chat, no search\n        return \"retrieve\" if is_legal_question(state[\"messages\"][-1]) else \"chat\"\n\n    def rewrite_query(state):\n        # Multi-turn: fuse follow-up (\"แล้วมาตราถัดไปล่ะ\") with chat history\n        state[\"rewritten_query\"] = llm.standalone_question(state[\"messages\"])\n        return state\n\n    def retrieve_and_grade(state):\n        # Hybrid fusion: dense vectors + BM25 (PyThaiNLP) merged via RRF\n        docs = retriever.invoke(state[\"rewritten_query\"])       # Vector + BM25 + RRF\n        graded = [d for d in docs if llm.grade_relevance(state[\"rewritten_query\"], d)]\n        state[\"documents\"] = graded                             # Empty -> decline, never hallucinate\n        return state\n\n    graph.add_node(\"rewrite\", rewrite_query)\n    graph.add_node(\"retrieve\", retrieve_and_grade)\n    graph.add_conditional_edges(START, route_intent, {\"retrieve\": \"rewrite\", \"chat\": \"small_talk\"})\n    graph.add_edge(\"rewrite\", \"retrieve\")\n    graph.add_edge(\"retrieve\", \"generate_grounded_answer\")\n    return graph.compile(checker=SqliteSaver.from_conn_string(\"sessions.db\"))  # multi-turn memory"
      },
      "featured": true
    },
    {
      "id": "rag-chain-langchain-retrieval",
      "title": "RAG-Chain: Advanced LangChain Multi-Retrieval Pipeline",
      "type": "personal",
      "typeLabel": "Independent Project",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "image": "assets/RagChain.jpeg",
      "impact": "LangChain retrieval chain with Maximal Marginal Relevance (MMR) & strict hallucination guardrails",
      "shortSummary": "Modular document Q&A chain using ChromaDB, Maximal Marginal Relevance (MMR) reranking, and anti-hallucination guardrails.",
      "fullDescription": "A modular Retrieval-Augmented Generation pipeline implemented using LangChain and Google Generative AI embeddings. Integrates ChromaDB vector store with Maximal Marginal Relevance (MMR) retrieval to prevent redundant document chunks. Implements structured document chaining (`create_stuff_documents_chain`, `create_retrieval_chain`), base-document context injection, and strict system prompts preventing LLM hallucinations.",
      "highlights": [
        "LangChain modular chain orchestration (`create_retrieval_chain` + `create_stuff_documents_chain`)",
        "Maximal Marginal Relevance (MMR) search type (`fetch_k=20`, `lambda_mult=0.5`) for diverse context retrieval",
        "ChromaDB persistent vector store with Google Generative AI embeddings",
        "Strict hallucination guardrails instructing Gemini to answer exclusively from ground truth context",
        "Metadata-based first-page executive summary extraction and contextual injection"
      ],
      "metrics": [
        {
          "label": "Reranker",
          "value": "MMR Search",
          "sub": "Maximal Marginal Relevance"
        },
        {
          "label": "LLM Engine",
          "value": "Google Gemini",
          "sub": "Structured prompt chaining"
        },
        {
          "label": "Embeddings",
          "value": "Google GenAI",
          "sub": "ChromaDB vector store"
        },
        {
          "label": "Guardrails",
          "value": "Strict Grounding",
          "sub": "Zero-hallucination prompting"
        }
      ],
      "techStack": [
        "Python",
        "LangChain",
        "ChromaDB",
        "Google Gemini",
        "GoogleGenerativeAIEmbeddings",
        "PyPDF",
        "Pydantic",
        "FastAPI"
      ],
      "architecture": "\n+-----------------------+      +---------------------------+      +---------------------------+\n| User Query Inbound    | ---> | ChromaDB Vector Store     | ---> | MMR Search Reranker       |\n| (Document Research)   |      | (Google GenAI Embeddings) |      | (Diversity fetch_k=20)    |\n+-----------------------+      +---------------------------+      +---------------------------+\n                                                                                |\n                                                                                v\n+-----------------------+      +---------------------------+      +---------------------------+\n| Grounded AI Answer    | <--- | Gemini LLM Engine         | <--- | Stuff Documents Chain     |\n| with Source Context   |      | (Temperature Controlled)  |      | & Base Info Injection     |\n+-----------------------+      +---------------------------+      +---------------------------+\n",
      "innovations": [
        "**Maximal Marginal Relevance (MMR) Diversity**: Prevents context crowding by balancing relevance against similarity to already selected chunks.",
        "**Strict Grounding Prompting**: System prompt strictly enforces answering only from retrieved context or explicitly declaring missing data."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/rag_chain.py (LangChain MMR Retriever & Retrieval Chain Setup)",
        "code": "def build_rag_retrieval_chain(vectorstore: Chroma, llm: ChatGoogleGenerativeAI):\n    # 1. MMR Retriever for context diversity\n    retriever = vectorstore.as_retriever(\n        search_type=\"mmr\",\n        search_kwargs={\"k\": 5, \"fetch_k\": 20, \"lambda_mult\": 0.5}\n    )\n\n    # 2. Strict Grounding Prompt\n    system_prompt = (\n        \"คุณเป็นผู้ช่วยวิจัยอัจฉริยะที่เคร่งครัดเรื่องความถูกต้องของข้อมูล\\n\"\n        \"1. ตอบคำถามโดยใช้ข้อมูลจาก '[ข้อมูลพื้นฐาน]' และ '[เนื้อหาค้นหา]' เท่านั้น\\n\"\n        \"2. หาก 'ไม่พบข้อมูล' ในเนื้อหา ให้ตอบว่า 'ไม่พบข้อมูลในเอกสาร' ห้ามคาดเดาคำตอบเองเด็ดขาด\\n\"\n        \"3. คงคำศัพท์ภาษาอังกฤษสำหรับชื่อเฉพาะและศัพท์เทคนิคไว้เสมอ\\n\\n\"\n        \"[ข้อมูลพื้นฐาน]:\\n{base_info}\\n\\n\"\n        \"[เนื้อหาค้นหา]:\\n{context}\"\n    )\n    prompt = ChatPromptTemplate.from_messages([\n        (\"system\", system_prompt),\n        (\"human\", \"{input}\")\n    ])\n\n    # 3. Assemble End-to-End Chain\n    question_answer_chain = create_stuff_documents_chain(llm, prompt)\n    return create_retrieval_chain(retriever, question_answer_chain)"
      },
      "featured": true
    },
    {
      "id": "line-stock-analysis-ai-agent",
      "title": "LINE Stock Analysis AI Assistant (Multi-Agent)",
      "type": "personal",
      "typeLabel": "Independent Project · Deployed on GCP Cloud Run",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Independent Project",
      "image": "assets/LineStock.jpeg",
      "impact": "Serverless multi-asset AI research bot (Stocks, Gold, Forex, BTC, Altcoins) on Cloud Run + Scheduler + Firestore: Wilder's RSI/VWAP20/POC60/risk sizing, shared macro/crypto/news caching, 65 tests passing",
      "shortSummary": "Serverless multi-asset AI research bot (Stocks, Gold, Forex, BTC, Altcoins) with deterministic risk sizing (VWAP20/POC60), shared Firestore caching, and 8-provider LLM failover.",
      "fullDescription": "A free-tier serverless multi-asset research assistant delivered across LINE, Web, and Discord (primary LINE/Scheduler path calls MarketSnapshotService + analyze_news directly for faster Thai synthesis; Web/Discord full reports run the 4-agent LangGraph ReportWorkflow). Routes tailored analysis across Stocks (long/short/balanced), Gold, Forex, Bitcoin, and Altcoins using a unified Investment Framework (src/analysis/investment_framework.py). All numbers come from deterministic Python/Pandas services (Wilder's RSI-14, annualized log-return volatility, RVOL, rolling VWAP20, 60-bar Point of Control POC60, EMA/MACD/Bollinger/OBV, and 1-2% risk-based position sizing supporting fractional units for crypto/gold/forex). Multi-tier shared Firestore caching keeps rate-limited APIs inside free tiers: FRED macro (24h, 2 req/day system-wide), CoinGecko & DefiLlama (6h), Finnhub news (2h), financials (24h), and market snapshots (15m). Diagnosed and resolved 12 production bugs including Cloud Run CPU-freeze dropping async cron jobs (added sync=True), UTC/ICT timezone drift, Firestore reserved doc IDs, yfinance 100x dividend yield mis-scaling, POC60 NaN volume drops, and multi-stock digest crashes, verified by 65 automated tests.",
      "highlights": [
        "Multi-Asset Investment Framework: tailored analysis and risk sizing across Stocks, Gold, Forex, BTC, and Altcoins with fractional position sizing (1-2% risk rule)",
        "Deterministic Technical & Risk Math: Wilder's RSI-14, annualized log-return volatility, RVOL, rolling VWAP20, 60-bar POC60, EMA/MACD/Bollinger/OBV, and balance-sheet ratios in Pandas",
        "Shared Multi-Tier Firestore Caching: FRED macro (24h, 2 req/day), CoinGecko FDV/Supply & DefiLlama TVL (6h), Finnhub news (2h), financials (24h), snapshots (15m)",
        "Free-Tier LLM Failover Chain: 8 providers (Groq, Cerebras, Mistral, Cloudflare, OpenRouter, UnoRouter, 9Router, Ollama) with 404 /models self-healing and Pydantic validation",
        "12 Production Bug Fixes & Testing: fixed Cloud Run cron CPU-freeze (sync=True), UTC/ICT drift, Firestore reserved IDs, yfinance dividend yield scaling, and POC60 NaN handling (65/65 tests passing)",
        "Asset-Aware News & Mobile Flex UX: Google News RSS recency filters (when:3d/7d), word-boundary scoring, ISO-8601 tiebreaking, and 3-column LINE Flex cards with clipboard copy"
      ],
      "metrics": [
        {
          "label": "Asset Classes",
          "value": "5 Classes",
          "sub": "Stocks, Gold, Forex, BTC, Altcoins"
        },
        {
          "label": "FRED Macro Cache",
          "value": "2 req/day",
          "sub": "24h shared Firestore cache"
        },
        {
          "label": "Automated Tests",
          "value": "65 Passed",
          "sub": "12 root-cause fixes verified"
        },
        {
          "label": "Cloud Deployment",
          "value": "Free Tier",
          "sub": "Cloud Run + Scheduler + Firestore"
        }
      ],
      "techStack": [
        "Python",
        "Flask",
        "Gunicorn",
        "Pydantic v2",
        "line-bot-sdk",
        "discord.py",
        "FRED API",
        "CoinGecko API",
        "DefiLlama API",
        "Finnhub",
        "yfinance",
        "Pandas",
        "Multi-LLM Failover",
        "Groq",
        "Cerebras",
        "OpenRouter",
        "Ollama",
        "Firestore",
        "GCP Cloud Run",
        "Cloud Scheduler",
        "Secret Manager",
        "Docker"
      ],
      "architecture": "\n+----------------------------------------------------------------------------------------------+\n|  Channels: LINE (/callback) · Web Chat · Discord Bot (shared chat_service + direct LINE path)|\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+---------------------+     +------------------------------+     +---------------------------------+\n| Webhook API         | --> | Job Queue: Redis/RQ          | <-- | Schedule Dispatcher (cron)      |\n| Instant ack + 30s   |     | (local thread-pool fallback) |     | due schedules -> digest jobs    |\n| press-debounce lock |     +------------------------------+     +---------------------------------+\n+---------------------+                    |\n                                           v\n+----------------------------------------------------------------------------------------------+\n|  Market Snapshot Service: Settrade Open API -> Yahoo -> Cloudflare-Tunnel relay (Thai-first) |\n|  Firestore cache (15-min TTL, shared) + financial_cache (24-h TTL)                           |\n+----------------------------------------------------------------------------------------------+\n                 |                                        |\n                 v                                        v\n+-------------------------------+      +-----------------------------------------------+\n| News Context Agent            |      | Fundamental + Technical Agent                 |\n| ranked news + provenance      |      | interprets precomputed indicators (never      |\n| (citation contract [1][2]..)  |      | recalculates; numbers from pandas services)   |\n+-------------------------------+      +-----------------------------------------------+\n                 |                                        |\n                 +-------------------+--------------------+\n                                     |\n                                     v\n+----------------------------------------------------------------------------------------------+\n|  Personalized Advice Agent -> Risk & Evidence Reviewer Gate (approve / revise / reject)      |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  Renderers: LINE Flex (stock card / digest / news detail with source buttons) · Web HTML     |\n|  Push with canonical-UUID X-Line-Retry-Key -> report_deliveries idempotency (no dup pushes)  |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  GCP Cloud Run (scale-to-zero) · Secret Manager (ENV_FILE) · Firestore: users, schedules,    |\n|  market_snapshots, analysis_runs / agent_outputs (audit), report_deliveries                  |\n+----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Deterministic Math First**: All prices, Wilder's RSI-14, VWAP20, POC60, ratios, and 1-2% position sizing run in Python/Pandas before LLM interpretation, framed explicitly as simulation rather than buy-now advice.",
        "**Sync Cloud Run Cron Execution**: Running Cloud Scheduler /cron/trigger with sync=True inside the HTTP request (Gunicorn timeout 240s) prevents Cloud Run scale-to-zero from freezing background push threads.",
        "**404 Self-Healing Provider Chain**: When a configured model disappears, the provider queries the live /models endpoint, selects the closest available model, and caches it so stale config never breaks the chain.",
        "**Triple-Layer Idempotency**: 30s Firestore action_locks debounce + canonical-UUID X-Line-Retry-Key + report_deliveries state tracking prevent duplicate AI calls or LINE pushes."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/llm_providers.py (Free-Tier Failover Chain with 404 Self-Healing & Pydantic Contracts)",
        "code": "class LLMProviderChain:\n    # groq -> cerebras -> mistral -> cloudflare -> openrouter -> unorouter -> router9 -> ollama\n    def __init__(self, order: list[str], providers: dict[str, Provider]):\n        self.order, self.providers = order, providers   # empty API key = provider skipped\n\n    def generate(self, messages: list[dict], schema: type[BaseModel]) -> BaseModel:\n        last_error = None\n        for name in self.order:\n            provider = self.providers.get(name)\n            if provider is None or not provider.configured():\n                continue                                # skip unkeyed providers automatically\n            try:\n                raw = provider.complete(messages)\n                return schema.model_validate_json(raw)  # Pydantic contract check\n            except ModelNotFoundError:\n                provider.self_heal_model()              # fetch live /models, cache closest match\n            except (RateLimited, Timeout, ValidationError) as e:\n                last_error = e                          # 429 / timeout / bad JSON -> next provider\n        raise AllProvidersFailed(last_error)"
      },
      "featured": true
    },
    {
      "id": "telebi-local-ai-bi",
      "title": "TeleBI: Local Privacy-First AI Business Intelligence Assistant",
      "type": "personal",
      "typeLabel": "Personal Project (Demo) · Local-First AI",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Personal Project (Demo)",
      "impact": "Local-first AI BI studio: MSSQL .bak -> DuckDB ETL (200K+ WIM rows), 72-column semantic view, 23 standard DOH WIM templates, interactive ER diagram, Qwen3 14B NL2SQL",
      "shortSummary": "Local-first AI BI studio (FastAPI, React 19, DuckDB, Ollama Qwen3 14B) with 72-col WIM view, 23 standard templates, ER diagram, and zero-LLM CTE filter slicers.",
      "fullDescription": "A 100% local, privacy-first Business Intelligence studio started from an idea of letting customers present and summarize their own data as statistics through a local app, with both the database and AI running on their own machine. IT teams (Studio) ingest SQLite, DuckDB, SQL Server .bak, CSV, and Excel datasets, including an MSSQL .bak-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (WIM) records (~21.5 MB) into a 72-column zero-copy semantic view (v_wim_mapped) with paired axle weights/legal limits through axle 14 and 24-bit VRStatusCode bitmask decoding. Includes 23 Standard DOH WIM Report Templates supporting Direct SQL (<1s, zero hallucination) and AI Auto-Adapt, plus an interactive SVG/HTML ER Diagram tab (Crow's Foot connectors, auto-detected Star Schema and SQLite foreign keys, 1-click Auto Join). A local Qwen3 14B model (Ollama) converts Thai or English questions into SQL, guarded by sqlglot AST validation (single read-only SELECT, row limit, PII column blocking/masking), hybrid schema retrieval (keyword + nomic-embed-text), and an 8,192-token context budget. IT publishes 3-state versioned snapshots (draft/published/modified) to End-User Dashboards powered by zero-LLM CTE table-shadowing filter pushdown. Packaged as a Web App (FastAPI + React 19 + TypeScript + bundled Apache ECharts) and Desktop Apps (C# .NET 8 Photino.NET and Python pywebview). Status: working demo, not yet deployed to production.",
      "highlights": [
        "100% Local Privacy-First Stack: Ollama (qwen3:14b, nomic-embed-text), DuckDB/SQLite, and bundled ECharts so customer data never leaves the machine.",
        "MSSQL .bak to DuckDB ETL & 72-Col Semantic View: Converts 200,000+ anonymized WIM records (~21.5 MB) into v_wim_mapped with 14-axle legal limits and 24-bit VRStatusCode decoding.",
        "23 Standard DOH WIM Report Templates: Direct SQL (<1s) on v_wim_mapped and AI Auto-Adapt on custom DBs with full TH/EN switching (110+ SQL aliases).",
        "Dual-Mode Studio/Dashboard & CTE Filter Slicers: 3-state snapshot versioning and zero-LLM CTE table-shadowing filter pushdown plus Headless Chrome PDF export.",
        "Interactive ER Diagram & SQL Safety: Crow's Foot ER canvas with 1-click Auto Join, sqlglot AST read-only/PII guardrails, and Web/C# Photino.NET/pywebview packaging."
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Ollama (Qwen3 14B)",
        "sqlglot",
        "DuckDB",
        "SQLite",
        "React 19",
        "TypeScript",
        "Apache ECharts",
        "C# (.NET 8)",
        "pywebview"
      ],
      "featured": true
    }
  ],
  "startupLearnings": [
    {
      "icon": "fa-bolt",
      "title": "Fast Adaptation & Rapid Execution",
      "tag": "Agility & Speed",
      "description": "Quickly mastered unfamiliar frameworks (OpenVINO, Playwright, LangChain) and delivered production-ready microservices under tight startup deadlines."
    },
    {
      "icon": "fa-book-open-reader",
      "title": "Self-Directed Continuous Learning",
      "tag": "Curiosity & Depth",
      "description": "Proactively studied computer vision papers, model quantization techniques, and hybrid retrieval algorithms to solve engineering bottlenecks independently."
    },
    {
      "icon": "fa-cube",
      "title": "Modular & Pure Function Mindset",
      "tag": "Code Quality",
      "description": "Architected services using deterministic pure functions and decoupled configurations to ensure testability and seamless team handoff."
    },
    {
      "icon": "fa-arrows-split-up-and-left",
      "title": "Pragmatic Problem Solving",
      "tag": "Cost & Efficiency",
      "description": "Balanced inference latency and infrastructure cost by deploying low-cost edge triggers paired with cloud VLMs instead of costly GPU clusters."
    },
    {
      "icon": "fa-users-gear",
      "title": "Cross-Functional Collaboration",
      "tag": "Teamwork & Delivery",
      "description": "Collaborated closely with backend engineers and QA to validate API contracts, handle edge cases, and deploy stable containers."
    }
  ],
  "categories": [
    {
      "id": "all",
      "label": "All Categories",
      "count": 17
    },
    {
      "id": "cv-edge",
      "label": "Computer Vision & Edge AI",
      "icon": "fa-eye"
    },
    {
      "id": "genai-rag",
      "label": "GenAI, LLMs & Retrieval",
      "icon": "fa-brain"
    },
    {
      "id": "data-automation",
      "label": "Automation & Testing",
      "icon": "fa-robot"
    },
    {
      "id": "backend-cloud",
      "label": "Backend & Cloud Systems",
      "icon": "fa-server"
    },
    {
      "id": "geospatial-3d",
      "label": "Geospatial & 3D Analytics",
      "icon": "fa-earth-americas"
    }
  ],
  "stats": {
    "totalProjects": 17,
    "companyProjectsCount": 13,
    "personalProjectsCount": 4,
    "ocrAccuracy": "99.42%",
    "ragGrounding": "660K+ Vectors",
    "sttLatency": "~2-3s E2E"
  }
};
