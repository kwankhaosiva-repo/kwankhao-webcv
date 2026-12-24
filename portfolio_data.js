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
    "summary": "AI Engineer experienced in building computer vision pipelines, RAG applications, and backend AI services in Python. Worked on edge CPU inference optimization (OpenVINO, ONNX), Thai/Lao OCR, and automated QA workflows across edge devices and Google Cloud.",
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
        "PyTest",
        "Postman Collections",
        "Web Scraping"
      ],
      "geospatial_3d": [
        "Satellite Remote Sensing (NDVI / EVI)",
        "Drone Aerial Imagery",
        "LiDAR Analysis",
        "Three.js 3D Web",
        "Open3D / Trimesh",
        "ESP32 BLE IoT"
      ]
    },
    "experience": [
      {
        "role": "AI Engineer",
        "company": "Yourhome Platform",
        "period": "Mar 2026 – Aug 2026",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Built and benchmarked a real-time edge AI pipeline for person detection and face recognition using YOLOv11-Pose, ArcFace, and OpenVINO, reaching 60+ FPS and sub-50ms latency on edge CPUs with projected cloud GPU savings of $750–$1,260/month at a 100-camera scale.",
          "Built an 8-profile multi-angle face enrollment system with desk location tracking to improve recognition stability, prototyped for a 100-employee attendance requirement (~34 minutes of manual HR check-in saved daily).",
          "Built a Thai voice search service using Groq Whisper and Llama 3.3 to convert spoken queries into 25+ database filter parameters at ~2–3s end-to-end cloud latency.",
          "Built a Python and Playwright testing framework to validate MySQL records across ~1,000 test cases, cutting the QA validation cycle from 3 hours to 30 minutes."
        ]
      },
      {
        "role": "AI Engineer (Project-based)",
        "company": "TELEWORK INTEGRATION COMPANY LIMITED",
        "period": "Project engagements: Sep 2025 & Sep 2026 – Present",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Built a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to parse binary 3D LiDAR point clouds from SICK TEMS sensors and forward JSON telemetry to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), using compact storage (~20–50 KB/vehicle), SQLite WAL, and automated retention purging for GPU-less VMware hosts.",
          "Built a Thai and Lao license plate recognition system using PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy.",
          "Exported Lao LPR models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (PicoDet-S) at ~200ms per plate on CPU.",
          "Developing a computer vision module to detect vehicles crossing or straddling lane markings from highway camera images."
        ]
      },
      {
        "role": "AI & Geospatial Intern",
        "company": "Sky Visual Imaging Venture Company Ltd. (SKYVIV)",
        "period": "May 2024 – Jul 2024",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.",
          "Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield from multispectral and geospatial data."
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
        "bullet": "Built a local-only AI BI app (FastAPI, DuckDB, Ollama Qwen3 14B) that converts Thai or English questions into SQL dashboards over 200K+ anonymized Weigh-In-Motion records (MSSQL .bak-to-DuckDB ETL), with sqlglot read-only guardrails and cached SQL filter slicers so customer data never leaves the machine."
      },
      {
        "name": "Thai Legal Advisory Assistant (RagLaw)",
        "type": "Personal Project • Hybrid RAG & LLMs",
        "period": "Mar 2026 – Sep 2026",
        "bullet": "Built a Thai legal RAG system indexing 660,000+ text vectors on Pinecone with hybrid retrieval (dense embeddings and BM25) to improve statutory search matching. Implemented a LangGraph workflow with document relevance checks and multi-LLM fallback across 4 cloud providers, deployed on GCP Cloud Run."
      },
      {
        "name": "Multi-Agent Financial Research Assistant",
        "type": "Personal Project • Autonomous Agents",
        "period": "Dec 2025 – Sep 2026",
        "bullet": "Built a multi-agent stock research system covering fundamentals, technical indicators, news, and risk review; kept all indicator math in deterministic Pandas functions to avoid LLM calculation errors, deployed on Cloud Run with Firestore."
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
      "title": "StaffLenz AI: Edge Workplace Activity & Desk Zone Analytics",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Real-time edge worker identity stability & desk analytics on multi-camera RTSP",
      "shortSummary": "Real-time edge analytics tracking multi-camera RTSP feeds for desk occupancy, posture stability, and zone alerts.",
      "fullDescription": "Worked on the edge computer vision system at Yourhome for desk occupancy and workplace activity analytics. Implemented multi-camera RTSP ingestion with latest-frame batching buffers and Intel OpenVINO FP16 inference acceleration. Stabilized worker identity recognition using ArcFace face embeddings, head-pose yaw/pitch angle filtering, and temporal caching across polygon desk zones. Built real-time Server-Sent Events (SSE) streaming and automated LINE alert webhook integrations.",
      "highlights": [
        "OpenVINO FP16 inference acceleration for YOLOv11-Pose and InsightFace ArcFace models",
        "Multi-camera RTSP pipeline with drop-oldest latest-frame buffer preventing lag",
        "Polygon desk zone mapping with ray-casting point-in-polygon containment logic",
        "Identity stabilization with head-pose angle filtering and cosine similarity thresholding",
        "Real-time Server-Sent Events (SSE) stream delivery and LINE alert webhook triggers",
        "Automated data retention cleanup worker for historical telemetry compaction"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "YOLOv11-Pose",
        "InsightFace",
        "ArcFace",
        "OpenVINO (FP16)",
        "OpenCV",
        "SuperVision",
        "PyTorch",
        "SSE (Server-Sent Events)",
        "Docker",
        "LINE Notify"
      ],
      "featured": true
    },
    {
      "id": "agentic-scraping-vlm-search",
      "title": "Real Estate Web Scraping & VLM Property Filtering",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Multi-source scraping pipeline & Vision-Language Model property curation",
      "shortSummary": "Automated ingestion pipeline curating property listings via Playwright, Gemini Vision style evaluation, and geocoding.",
      "fullDescription": "Built an automated data ingestion suite at Yourhome extracting property listings across 7 major portals and Facebook Marketplace. Integrated Google Gemini Vision-Language Models (VLM) to analyze room condition, aesthetic styles (Modern, Minimalist, Japandi, Luxury), and K-Means color clustering. Geocoded coordinates via Longdo Maps and Google Maps APIs into Google Cloud Firestore.",
      "highlights": [
        "Multi-source scraping automation with Playwright and Browser-Use",
        "Gemini VLM visual filtering for room style and interior quality classification",
        "Room color palette extraction using OpenCV and K-Means clustering",
        "Geocoding and transit distance computation via Longdo Maps and Google Maps APIs",
        "Deduplication hashing and automated data synchronization to Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "Playwright",
        "Browser-Use",
        "Google Gemini",
        "Gemini VLM",
        "OpenCV",
        "K-Means Clustering",
        "Google Cloud Firestore",
        "Longdo Maps API",
        "Pydantic"
      ],
      "featured": true
    },
    {
      "id": "ai-audio-extraction-speech-to-search",
      "title": "Thai Speech-to-Search Voice Inquiry Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Yourhome Platform",
      "impact": "Asynchronous Thai speech-to-structured search parameters with Groq Whisper & Gemini",
      "shortSummary": "Asynchronous voice search converting colloquial Thai speech into structured property queries with sub-350ms latency.",
      "fullDescription": "Developed an asynchronous voice inquiry processing pipeline for Yourhome. Received Thai voice notes from LINE and web clients, transcribed audio using Groq Whisper API (<320ms latency), and extracted structured search parameters (budgets, property types, bedroom counts, pet policies) using Gemini and Llama 3 with Pydantic validation. Normalized colloquial Thai transit landmarks against 150+ BTS/MRT stations.",
      "highlights": [
        "Sub-350ms Thai Speech-to-Text inference via Groq Whisper API",
        "LLM structured entity extraction with strict Pydantic schema validation",
        "Fuzzy Thai location matching against 150+ Bangkok BTS/MRT stations",
        "Asynchronous FastAPI worker architecture for handling concurrent audio inputs"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Groq Whisper API",
        "Google Gemini",
        "Llama 3",
        "Pydantic",
        "PyThaiNLP",
        "RapidFuzz",
        "FFmpeg"
      ],
      "featured": true
    },
    {
      "id": "multi-agent-bot-tester-qa",
      "title": "QA Test Automation & Database Auditing Framework",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Automated test execution, database auditing via SSH tunnels & Postman regression suites",
      "shortSummary": "Automated test suite executing Playwright browser regressions, Postman API collections, and SSH-tunneled database checks.",
      "fullDescription": "Engineered a test automation framework at Yourhome. Automated browser regression flows with Playwright, parsed Postman collections, queried pre-production MySQL databases through secure SSH tunnels with GCP Secret Manager, and generated automated QA reports synced to Google Sheets.",
      "highlights": [
        "Automated test workflow coordinating execution, verification, and reporting",
        "Postman Collection parsing and automated API schema testing",
        "Secure MySQL verification via paramiko SSH tunnels and GCP Secret Manager",
        "Playwright browser automation capturing visual failure evidence and logs"
      ],
      "techStack": [
        "Python",
        "Playwright",
        "Requests",
        "PyMySQL",
        "SSHTunnel",
        "Google Cloud Secret Manager",
        "GSpread",
        "PyTest",
        "Docker"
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
      "title": "Schema-Driven Dynamic SEO & Sitemap Microservice",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Dynamic XML sitemaps, JSON-LD Schema.org generators & Firestore caching for 50k+ URLs",
      "shortSummary": "High-throughput SEO service generating dynamic XML sitemaps and JSON-LD structured metadata for 50,000+ property pages.",
      "fullDescription": "Designed a schema-first SEO microservice at Yourhome. Generated dynamic paginated XML sitemaps supporting 50,000+ URLs and produced Schema.org JSON-LD structured data (RealEstateListing, Product, BreadcrumbList) for search engine indexing. Implemented Firestore response caching to reduce database overhead.",
      "highlights": [
        "Paginated XML sitemap generator supporting 50,000+ URLs per index chunk",
        "Schema.org JSON-LD metadata generator for real estate listings",
        "Firestore-backed caching layer reducing database load by >90%",
        "FastAPI async routing with gzip compression and cache-control headers"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Google Cloud Firestore",
        "Pydantic",
        "MySQL RDS",
        "Docker",
        "Postman"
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
        "Project-Based Production Scope: Developed for TELEWORK INTEGRATION COMPANY LIMITED to integrate with existing transport-sector software — Lao LPR deployed in production, Thai pipeline unified on permissive PicoDet-S, and lane-straddling detection under active development for production.",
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
      "impact": "Local Windows service & WPF 3D desktop app parsing SICK TEMS binary LiDAR streams (~20–50 KB/vehicle) with automated JSON forwarding to 6 transport systems",
      "shortSummary": "Windows service & WPF desktop app parsing SICK TEMS binary 3D LiDAR point clouds, reconstructing 3D meshes, and forwarding JSON to production transport software.",
      "fullDescription": "Project-based desktop application and Windows background service engineered for TELEWORK INTEGRATION COMPANY LIMITED to ingest raw binary 3D LiDAR point cloud streams from internal SICK TEMS highway gantry ports. Direct scanline mesh stitching with Flat Face Normals reconstructs crisp 3D vehicle models locally, while compact .data files (~20–50 KB/vehicle) and headless JPEG thumbnails are indexed in SQLite WAL with automated retention purging. Generates .glb (glTF 2.0) and JSON v1.1 payloads on-demand and forwards structured JSON via a non-blocking queue to downstream production systems (Weigh-In-Motion, Speed Measurement, Lane-Straddling Detection, Axle-Spacing, Vehicle Classification, and LPR). Prototyped in Python (11 unit tests) and implemented in AI-assisted .NET 8/C# single-file executables validated on CPU-only VMware edge environments.",
      "highlights": [
        "Binary Protocol Ingestion: Parses SICK TEMS Info TCP/WebSocket-relay binary framing, heartbeats, XML metadata, and double-precision 3D point clouds.",
        "Direct Scanline 3D Mesh Reconstruction: Preserves laser sweep order with Flat Face Normals and ground projection (y = 0) without 2.5D grid stair-stepping.",
        "Edge Storage & Retention Optimization: Persists ~20–50 KB raw .data + JPEG thumbnails in SQLite WAL with automated purging and on-demand .glb/JSON generation.",
        "Non-Blocking JSON Forwarding: Asynchronous HTTP POST worker feeding 6 downstream transport modules (WIM weighing, speed, lane, axle, classification, LPR).",
        "VMware Edge Validation: Validated standalone .NET 8 single-file executables (TemsLidar.Service.exe, TemsLidar.Desktop.exe) on CPU-only VMware hosts."
      ],
      "techStack": [
        "C# (.NET 8)",
        "Python",
        "WPF (Viewport3D)",
        "Three.js",
        "glTF 2.0 (.glb)",
        "SQLite (WAL)",
        "TCP / WebSocket",
        "JSON Schema"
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
      "impact": "Multi-channel (Web/LINE/Discord/OpenClaw/CLI) Thai legal RAG chatbot live on Cloud Run: LangGraph agent, hybrid RRF retrieval, LLM failover chain, and weekly auto-ingestion of new legislation",
      "shortSummary": "Multi-channel Thai legal RAG chatbot live on Cloud Run: LangGraph multi-turn agent, hybrid Vector+BM25 (RRF) retrieval, and an LLM failover chain across 7+ providers.",
      "fullDescription": "A production Thai legal RAG chatbot deployed on Google Cloud Run serving five channels (Web, LINE, Discord, OpenClaw, CLI) through a single shared LangGraph agent. The StateGraph pipeline routes intent (legal vs. small talk), rewrites multi-turn queries with chat history, fuses dense vector search with BM25 sparse retrieval via Reciprocal Rank Fusion, and grades retrieved documents with an LLM relevance check before answering — politely declining when groundedness fails to suppress hallucination. Runs a resilient multi-provider LLM failover chain (OpenRouter/UNORouter/Groq/Mistral/Ollama, etc.) with automatic context forwarding, a swappable vector store (ChromaDB local disk rsynced from GCS at startup, or Pinecone cloud for zero cold-start), a Thai-law-aware section splitter that parses every statutory heading variant (Arabic/Thai numerals, มาตราที่ 7/1, ทวิ/ตรี/จัตวา), and a Ratchakitcha crawler that ingests newly gazetted laws weekly with hash-based dedupe. Persists chat history to Firestore and question analytics to BigQuery, with all environment config sealed in Secret Manager.",
      "highlights": [
        "LangGraph Conversation Agent: StateGraph with intent routing, history-aware query rewriting, and multi-turn memory (SqliteSaver checkpointer + Firestore audit history)",
        "Hybrid Retrieval + Doc Grading: Dense vector search + BM25 (PyThaiNLP tokenization) fused with Reciprocal Rank Fusion (RRF), followed by an LLM relevance gate that rejects ungrounded answers",
        "Multi-Channel Delivery: One shared agent powering Web Chat UI (themeable FastAPI UI), LINE Messaging API (instant 200 ack + background processing), Discord bot, OpenClaw gateway, and CLI",
        "Multi-Provider LLM Failover Chain: Primary provider failure (quota/downtime) transparently forwards the same prompt+context to the next provider — OpenRouter, UNORouter, Groq, Mistral, Ollama (local via ngrok) and more via env-only config",
        "Swappable Vector Store: ChromaDB (local disk, background rsync from GCS on Cloud Run) or Pinecone serverless (zero cold-start); one-command migration script with --dry-run",
        "Weekly Auto Law Updates: Ratchakitcha Gazette crawler (HuggingFace Open Law Data / official API) ingests new legislation with Thai-law section splitting and hash dedupe",
        "Dual Cloud Persistence: Firestore (rag-law-db) for per-session chat history + BigQuery (rag_law_query) for question analytics; Secret Manager env sealing"
      ],
      "metrics": [
        {
          "label": "Live Deployment",
          "value": "GCP Cloud Run",
          "sub": "Web · LINE · Discord · OpenClaw · CLI"
        },
        {
          "label": "Retrieval Strategy",
          "value": "Hybrid RRF",
          "sub": "Dense + BM25 + LLM Doc Grading"
        },
        {
          "label": "LLM Failover Chain",
          "value": "7+ Providers",
          "sub": "Auto context forwarding on failure"
        },
        {
          "label": "Fresh Law Ingestion",
          "value": "Weekly",
          "sub": "Ratchakitcha crawler + hash dedupe"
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
      "architecture": "\n+-----------------------------------------------------------------------------------------------+\n|  Channels: Web Chat UI (FastAPI) · LINE (/line/webhook) · Discord Bot · OpenClaw · CLI        |\n|  LINE replies 200 instantly, then processes in background (2s timeout); signature verified    |\n+-----------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LangGraph StateGraph Agent       | --> | Retriever: Hybrid RRF Fusion         | --> | LLM Doc Grading (relevance gate)  |\n| Route Intent -> Query Rewrite    |     | Dense (MiniLM 384d) + BM25           |     | reject -> polite no-data answer   |\n| Multi-turn Memory (SqliteSaver)  |     | (PyThaiNLP tokens), RRF 1/(60+rank)  |     | accept -> grounded generation     |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |                                        |                                        |\n                  v                                        v                                        v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LLM Failover Chain               |     | Vector Store (swappable)             |     | Ratchakitcha Crawler (weekly)     |\n| OpenRouter -> UNORouter -> Groq  |     | ChromaDB (GCS rsync) or Pinecone     |     | new gazetted laws -> splitter ->  |\n| -> Mistral -> Ollama (ngrok)     |     | (zero cold-start), 1-cmd migration   |     | hash-dedupe -> recent_law index   |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |\n                  v\n+-----------------------------------------------------------------------------------------------+\n|  GCP: Cloud Run · Secret Manager (env_law) · Firestore rag-law-db (chat history)              |\n|        · BigQuery rag_law_query (analytics) · GCS chroma-db-law (vector snapshot) · Cloud Build|\n+-----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Hallucination Gate Before Generation**: An LLM doc-grading step verifies retrieved chunks actually answer the question before generation — the agent politely declines rather than inventing law, eliminating confident-but-wrong answers on out-of-corpus queries.",
        "**Free-Tier LLM Failover Chain**: Provider exhaustion (429/quota/downtime) transparently re-forwards the identical prompt + retrieved context to the next provider; missing keys are skipped automatically, keeping the chatbot alive on zero-budget infrastructure.",
        "**Zero-Cold-Start Vector Strategy**: On Cloud Run the ~5GB ChromaDB index rsyncs from GCS in a background thread after port binding (health check passes immediately), or Pinecone serverless eliminates startup download entirely.",
        "**Thai-Statute-Aware Chunking**: The section splitter captures every statutory heading form (มาตรา 5, มาตราที่ 7/1, Thai numerals มาตรา ๓๙, ข้อที่ 5, ทวิ/ตรี/จัตวา) without mid-word cuts, injecting title+section headers into every chunk for precise citation."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/agent.py (LangGraph Legal RAG Agent — Intent Routing, Hybrid RRF, Doc Grading)",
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
      "impact": "Evidence-based multi-agent stock research on LINE/Web/Discord: 4 specialist agents, 8-provider LLM failover chain, deterministic indicator engine, Firestore, live on GCP Cloud Run",
      "shortSummary": "Multi-agent stock research assistant on LINE/Web/Discord: 4 specialist agents, 8-provider LLM failover chain, deterministic pandas indicators, and Firestore persistence on Cloud Run.",
      "fullDescription": "A production evidence-based stock research assistant delivered across LINE, Web, and Discord from one shared command layer. A four-agent pipeline (News Context, Fundamental+Technical, Personalized Advice, and an independent Risk & Evidence Reviewer gate) is orchestrated over a job queue with parallel execution, while all numbers come exclusively from deterministic Python services (pandas RSI/SMA/volatility/support-resistance, balance-sheet ratios with formula rendering) — the LLM only interprets, never computes. Resilience comes from an 8-provider free-tier LLM failover chain with automatic context forwarding and 404 self-healing model discovery, a Thai-first market data provider chain (Settrade Open API → Yahoo → local Cloudflare-Tunnel relay), 15-minute-TTL shared market snapshots, instant webhook acks with 30-second press debounce, and canonical-UUID X-Line-Retry-Key idempotency that blocks duplicate pushes. Fully migrated from Supabase/PostgreSQL+SQLAlchemy to a swappable Firestore/in-memory store layer, sealed with Secret Manager, and deployed on GCP Cloud Run (scale-to-zero).",
      "highlights": [
        "4-Specialist Multi-Agent Workflow: News Context → Fundamental+Technical → Personalized Advice → independent Risk & Evidence Reviewer compliance gate (approve/revise/reject) with version-controlled Markdown system prompts and Pydantic-validated JSON contracts",
        "Free-Tier LLM Failover Chain: 8 providers (Groq, Cerebras, Mistral, Cloudflare, OpenRouter, UnoRouter, 9Router, Ollama) with same-prompt context forwarding and 404 self-healing that auto-discovers renamed models",
        "Evidence-Based, Not LLM Math: All indicators (RSI-14, SMA-20/50, volatility, support/resistance, D/E, ROE, net margin) computed by deterministic pandas services with Thai formula explanations; the LLM only interprets",
        "Thai-First Market Data Chain: Settrade Open API (official SET feed) → Yahoo Finance → local data relay via Cloudflare Tunnel, with 15-min TTL Firestore snapshot cache shared across users",
        "Enterprise Reliability: instant ack + 30s press debounce locks, canonical-UUID X-Line-Retry-Key idempotency, background thread pool for heavy webhook tasks, and a full analysis_runs/agent_outputs audit trail in Firestore",
        "LINE Flex UX: interactive stock cards, impact-ranked news digests with tappable original-source buttons (URLs only from the digest, never LLM-invented), and three-bucket evidence (News / Financials / Statistics)",
        "GCP Cloud-Native: Docker → Cloud Run scale-to-zero with Secret Manager env sealing (ENV_FILE parsing), lazy Firestore/LLM initialization for fast cold starts, and Redis/RQ queue with local thread-pool fallback"
      ],
      "metrics": [
        {
          "label": "Agent Pipeline",
          "value": "4 Agents",
          "sub": "News → Fundamentals → Advice → Risk Gate"
        },
        {
          "label": "LLM Failover Chain",
          "value": "8 Providers",
          "sub": "Auto failover + 404 self-healing"
        },
        {
          "label": "Channels",
          "value": "LINE · Web · Discord",
          "sub": "Shared command dispatch layer"
        },
        {
          "label": "Cloud Deployment",
          "value": "GCP Cloud Run",
          "sub": "Firestore + Secret Manager + RQ"
        }
      ],
      "techStack": [
        "Python",
        "Flask",
        "Pydantic v2",
        "line-bot-sdk",
        "discord.py",
        "Multi-LLM Failover Chain",
        "Groq",
        "Cerebras",
        "OpenRouter",
        "Ollama",
        "yfinance",
        "Pandas",
        "Firestore",
        "Redis + RQ",
        "APScheduler",
        "QuickChart",
        "Docker",
        "GCP Cloud Run",
        "Secret Manager"
      ],
      "architecture": "\n+----------------------------------------------------------------------------------------------+\n|  Channels: LINE (/callback) · Web Chat · Discord Bot — one shared chat_service command layer |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+---------------------+     +------------------------------+     +---------------------------------+\n| Webhook API         | --> | Job Queue: Redis/RQ          | <-- | Schedule Dispatcher (cron)      |\n| Instant ack + 30s   |     | (local thread-pool fallback) |     | due schedules -> digest jobs    |\n| press-debounce lock |     +------------------------------+     +---------------------------------+\n+---------------------+                    |\n                                           v\n+----------------------------------------------------------------------------------------------+\n|  Market Snapshot Service: Settrade Open API -> Yahoo -> Cloudflare-Tunnel relay (Thai-first) |\n|  Firestore cache (15-min TTL, shared) + financial_cache (24-h TTL)                           |\n+----------------------------------------------------------------------------------------------+\n                 |                                        |\n                 v                                        v\n+-------------------------------+      +-----------------------------------------------+\n| News Context Agent            |      | Fundamental + Technical Agent                 |\n| ranked news + provenance      |      | interprets precomputed indicators (never      |\n| (citation contract [1][2]..)  |      | recalculates; numbers from pandas services)   |\n+-------------------------------+      +-----------------------------------------------+\n                 |                                        |\n                 +-------------------+--------------------+\n                                     |\n                                     v\n+----------------------------------------------------------------------------------------------+\n|  Personalized Advice Agent -> Risk & Evidence Reviewer Gate (approve / revise / reject)      |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  Renderers: LINE Flex (stock card / digest / news detail with source buttons) · Web HTML     |\n|  Push with canonical-UUID X-Line-Retry-Key -> report_deliveries idempotency (no dup pushes)  |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  GCP Cloud Run (scale-to-zero) · Secret Manager (ENV_FILE) · Firestore: users, schedules,    |\n|  market_snapshots, analysis_runs / agent_outputs (audit), report_deliveries                  |\n+----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Independent Compliance Gate**: A dedicated Risk & Evidence Reviewer agent rejects unsupported claims, stale data (>15 min), and forbidden guarantee-language before any card reaches the user — decision support, never investment advice.",
        "**LLM Never Does Math**: Every number originates from deterministic pandas services or real provider data; the LLM only interprets precomputed indicators, eliminating hallucinated prices.",
        "**404 Self-Healing Provider Chain**: When a configured model disappears, the provider fetches the live /models list, picks the closest available model, and caches it — stale env config no longer breaks the chain.",
        "**Triple-Layer Idempotency**: Instant ack + 30s press debounce + canonical-UUID X-Line-Retry-Key with report_deliveries checks means webhook redeliveries and job retries never produce duplicate AI calls or cards."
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
      "impact": "Local-first AI BI studio: MSSQL .bak -> DuckDB ETL (200K+ anonymized WIM rows), 71-column semantic view, Qwen3 14B NL2SQL, and Studio/Dashboard snapshot publishing",
      "shortSummary": "Local-first AI BI studio (FastAPI, DuckDB, Ollama Qwen3 14B) with MSSQL .bak ETL, dual-mode Studio/Dashboard publishing, and zero-LLM CTE filter slicers.",
      "fullDescription": "A privacy-first Business Intelligence studio started from an idea of letting customers present and summarize their own data as statistics through a local app, with both the database and the AI running on their own machine. IT teams (Studio) ingest SQLite, DuckDB, SQL Server .bak, CSV, and Excel datasets — including an MSSQL .bak-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (WIM) records (~21.5 MB) into a 71-column zero-copy semantic view with 24-bit status bitmask decoding. A local Qwen3 14B model (Ollama) converts Thai or English questions into SQL, guarded by sqlglot AST validation (single read-only statement, row limit, PII column blocking/masking), hybrid schema retrieval (keyword + nomic-embed-text), and an 8,192-token context budget. IT authors publish frozen 3-state snapshots (draft/published/modified) to End-User Dashboards featuring AI-suggested filter slicers powered by zero-LLM CTE table-shadowing pushdown. Packaged as a Web App (FastAPI + React 19 + TypeScript + bundled ECharts) and Desktop Apps (C# .NET 8 Photino.NET and Python pywebview). Status: working demo, not yet deployed to production.",
      "highlights": [
        "100% Local Privacy-First Stack: Ollama (qwen3:14b, nomic-embed-text), DuckDB/SQLite, and bundled ECharts, so customer data never leaves the machine.",
        "MSSQL .bak to DuckDB ETL & Semantic View: Converts 200,000+ anonymized WIM records (~21.5 MB) into a 71-column zero-copy bilingual view with 24-bit VRStatusCode bitmask decoding.",
        "Dual-Mode Studio/Dashboard & CTE Filter Slicers: Separates IT authoring from end-user dashboards via 3-state snapshot versioning and zero-LLM CTE table-shadowing filter pushdown.",
        "SQL Safety & Context Budgeting: sqlglot AST validation (read-only SELECT, row limit, PII masking) and hybrid schema retrieval within an 8,192-token KV-cache budget.",
        "Web & Desktop Packaging: FastAPI + React 19 + TypeScript UI packaged for Web, C# (.NET 8 Photino.NET), and Python (pywebview)."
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
      "title": "StaffLenz AI: Edge Workplace Activity & Desk Zone Analytics",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Edge AI",
      "badge": "Yourhome Platform",
      "impact": "Real-time edge worker identity stability & desk analytics on multi-camera RTSP",
      "shortSummary": "Real-time edge analytics tracking multi-camera RTSP feeds for desk occupancy, posture stability, and zone alerts.",
      "fullDescription": "Worked on the edge computer vision system at Yourhome for desk occupancy and workplace activity analytics. Implemented multi-camera RTSP ingestion with latest-frame batching buffers and Intel OpenVINO FP16 inference acceleration. Stabilized worker identity recognition using ArcFace face embeddings, head-pose yaw/pitch angle filtering, and temporal caching across polygon desk zones. Built real-time Server-Sent Events (SSE) streaming and automated LINE alert webhook integrations.",
      "highlights": [
        "OpenVINO FP16 inference acceleration for YOLOv11-Pose and InsightFace ArcFace models",
        "Multi-camera RTSP pipeline with drop-oldest latest-frame buffer preventing lag",
        "Polygon desk zone mapping with ray-casting point-in-polygon containment logic",
        "Identity stabilization with head-pose angle filtering and cosine similarity thresholding",
        "Real-time Server-Sent Events (SSE) stream delivery and LINE alert webhook triggers",
        "Automated data retention cleanup worker for historical telemetry compaction"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "YOLOv11-Pose",
        "InsightFace",
        "ArcFace",
        "OpenVINO (FP16)",
        "OpenCV",
        "SuperVision",
        "PyTorch",
        "SSE (Server-Sent Events)",
        "Docker",
        "LINE Notify"
      ],
      "featured": true
    },
    {
      "id": "agentic-scraping-vlm-search",
      "title": "Real Estate Web Scraping & VLM Property Filtering",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Multi-source scraping pipeline & Vision-Language Model property curation",
      "shortSummary": "Automated ingestion pipeline curating property listings via Playwright, Gemini Vision style evaluation, and geocoding.",
      "fullDescription": "Built an automated data ingestion suite at Yourhome extracting property listings across 7 major portals and Facebook Marketplace. Integrated Google Gemini Vision-Language Models (VLM) to analyze room condition, aesthetic styles (Modern, Minimalist, Japandi, Luxury), and K-Means color clustering. Geocoded coordinates via Longdo Maps and Google Maps APIs into Google Cloud Firestore.",
      "highlights": [
        "Multi-source scraping automation with Playwright and Browser-Use",
        "Gemini VLM visual filtering for room style and interior quality classification",
        "Room color palette extraction using OpenCV and K-Means clustering",
        "Geocoding and transit distance computation via Longdo Maps and Google Maps APIs",
        "Deduplication hashing and automated data synchronization to Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "Playwright",
        "Browser-Use",
        "Google Gemini",
        "Gemini VLM",
        "OpenCV",
        "K-Means Clustering",
        "Google Cloud Firestore",
        "Longdo Maps API",
        "Pydantic"
      ],
      "featured": true
    },
    {
      "id": "ai-audio-extraction-speech-to-search",
      "title": "Thai Speech-to-Search Voice Inquiry Pipeline",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "genai-rag",
      "categoryLabel": "GenAI, LLMs & Retrieval",
      "badge": "Yourhome Platform",
      "impact": "Asynchronous Thai speech-to-structured search parameters with Groq Whisper & Gemini",
      "shortSummary": "Asynchronous voice search converting colloquial Thai speech into structured property queries with sub-350ms latency.",
      "fullDescription": "Developed an asynchronous voice inquiry processing pipeline for Yourhome. Received Thai voice notes from LINE and web clients, transcribed audio using Groq Whisper API (<320ms latency), and extracted structured search parameters (budgets, property types, bedroom counts, pet policies) using Gemini and Llama 3 with Pydantic validation. Normalized colloquial Thai transit landmarks against 150+ BTS/MRT stations.",
      "highlights": [
        "Sub-350ms Thai Speech-to-Text inference via Groq Whisper API",
        "LLM structured entity extraction with strict Pydantic schema validation",
        "Fuzzy Thai location matching against 150+ Bangkok BTS/MRT stations",
        "Asynchronous FastAPI worker architecture for handling concurrent audio inputs"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Groq Whisper API",
        "Google Gemini",
        "Llama 3",
        "Pydantic",
        "PyThaiNLP",
        "RapidFuzz",
        "FFmpeg"
      ],
      "featured": true
    },
    {
      "id": "multi-agent-bot-tester-qa",
      "title": "QA Test Automation & Database Auditing Framework",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "data-automation",
      "categoryLabel": "Automation & Data Ingestion",
      "badge": "Yourhome Platform",
      "impact": "Automated test execution, database auditing via SSH tunnels & Postman regression suites",
      "shortSummary": "Automated test suite executing Playwright browser regressions, Postman API collections, and SSH-tunneled database checks.",
      "fullDescription": "Engineered a test automation framework at Yourhome. Automated browser regression flows with Playwright, parsed Postman collections, queried pre-production MySQL databases through secure SSH tunnels with GCP Secret Manager, and generated automated QA reports synced to Google Sheets.",
      "highlights": [
        "Automated test workflow coordinating execution, verification, and reporting",
        "Postman Collection parsing and automated API schema testing",
        "Secure MySQL verification via paramiko SSH tunnels and GCP Secret Manager",
        "Playwright browser automation capturing visual failure evidence and logs"
      ],
      "techStack": [
        "Python",
        "Playwright",
        "Requests",
        "PyMySQL",
        "SSHTunnel",
        "Google Cloud Secret Manager",
        "GSpread",
        "PyTest",
        "Docker"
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
      "title": "Schema-Driven Dynamic SEO & Sitemap Microservice",
      "type": "company",
      "typeLabel": "Production Experience",
      "companyName": "Yourhome Platform",
      "category": "backend-cloud",
      "categoryLabel": "Backend & Cloud Systems",
      "badge": "Yourhome Platform",
      "impact": "Dynamic XML sitemaps, JSON-LD Schema.org generators & Firestore caching for 50k+ URLs",
      "shortSummary": "High-throughput SEO service generating dynamic XML sitemaps and JSON-LD structured metadata for 50,000+ property pages.",
      "fullDescription": "Designed a schema-first SEO microservice at Yourhome. Generated dynamic paginated XML sitemaps supporting 50,000+ URLs and produced Schema.org JSON-LD structured data (RealEstateListing, Product, BreadcrumbList) for search engine indexing. Implemented Firestore response caching to reduce database overhead.",
      "highlights": [
        "Paginated XML sitemap generator supporting 50,000+ URLs per index chunk",
        "Schema.org JSON-LD metadata generator for real estate listings",
        "Firestore-backed caching layer reducing database load by >90%",
        "FastAPI async routing with gzip compression and cache-control headers"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "Google Cloud Firestore",
        "Pydantic",
        "MySQL RDS",
        "Docker",
        "Postman"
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
        "Project-Based Production Scope: Developed for TELEWORK INTEGRATION COMPANY LIMITED to integrate with existing transport-sector software — Lao LPR deployed in production, Thai pipeline unified on permissive PicoDet-S, and lane-straddling detection under active development for production.",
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
      "impact": "Local Windows service & WPF 3D desktop app parsing SICK TEMS binary LiDAR streams (~20–50 KB/vehicle) with automated JSON forwarding to 6 transport systems",
      "shortSummary": "Windows service & WPF desktop app parsing SICK TEMS binary 3D LiDAR point clouds, reconstructing 3D meshes, and forwarding JSON to production transport software.",
      "fullDescription": "Project-based desktop application and Windows background service engineered for TELEWORK INTEGRATION COMPANY LIMITED to ingest raw binary 3D LiDAR point cloud streams from internal SICK TEMS highway gantry ports. Direct scanline mesh stitching with Flat Face Normals reconstructs crisp 3D vehicle models locally, while compact .data files (~20–50 KB/vehicle) and headless JPEG thumbnails are indexed in SQLite WAL with automated retention purging. Generates .glb (glTF 2.0) and JSON v1.1 payloads on-demand and forwards structured JSON via a non-blocking queue to downstream production systems (Weigh-In-Motion, Speed Measurement, Lane-Straddling Detection, Axle-Spacing, Vehicle Classification, and LPR). Prototyped in Python (11 unit tests) and implemented in AI-assisted .NET 8/C# single-file executables validated on CPU-only VMware edge environments.",
      "highlights": [
        "Binary Protocol Ingestion: Parses SICK TEMS Info TCP/WebSocket-relay binary framing, heartbeats, XML metadata, and double-precision 3D point clouds.",
        "Direct Scanline 3D Mesh Reconstruction: Preserves laser sweep order with Flat Face Normals and ground projection (y = 0) without 2.5D grid stair-stepping.",
        "Edge Storage & Retention Optimization: Persists ~20–50 KB raw .data + JPEG thumbnails in SQLite WAL with automated purging and on-demand .glb/JSON generation.",
        "Non-Blocking JSON Forwarding: Asynchronous HTTP POST worker feeding 6 downstream transport modules (WIM weighing, speed, lane, axle, classification, LPR).",
        "VMware Edge Validation: Validated standalone .NET 8 single-file executables (TemsLidar.Service.exe, TemsLidar.Desktop.exe) on CPU-only VMware hosts."
      ],
      "techStack": [
        "C# (.NET 8)",
        "Python",
        "WPF (Viewport3D)",
        "Three.js",
        "glTF 2.0 (.glb)",
        "SQLite (WAL)",
        "TCP / WebSocket",
        "JSON Schema"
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
      "impact": "Multi-channel (Web/LINE/Discord/OpenClaw/CLI) Thai legal RAG chatbot live on Cloud Run: LangGraph agent, hybrid RRF retrieval, LLM failover chain, and weekly auto-ingestion of new legislation",
      "shortSummary": "Multi-channel Thai legal RAG chatbot live on Cloud Run: LangGraph multi-turn agent, hybrid Vector+BM25 (RRF) retrieval, and an LLM failover chain across 7+ providers.",
      "fullDescription": "A production Thai legal RAG chatbot deployed on Google Cloud Run serving five channels (Web, LINE, Discord, OpenClaw, CLI) through a single shared LangGraph agent. The StateGraph pipeline routes intent (legal vs. small talk), rewrites multi-turn queries with chat history, fuses dense vector search with BM25 sparse retrieval via Reciprocal Rank Fusion, and grades retrieved documents with an LLM relevance check before answering — politely declining when groundedness fails to suppress hallucination. Runs a resilient multi-provider LLM failover chain (OpenRouter/UNORouter/Groq/Mistral/Ollama, etc.) with automatic context forwarding, a swappable vector store (ChromaDB local disk rsynced from GCS at startup, or Pinecone cloud for zero cold-start), a Thai-law-aware section splitter that parses every statutory heading variant (Arabic/Thai numerals, มาตราที่ 7/1, ทวิ/ตรี/จัตวา), and a Ratchakitcha crawler that ingests newly gazetted laws weekly with hash-based dedupe. Persists chat history to Firestore and question analytics to BigQuery, with all environment config sealed in Secret Manager.",
      "highlights": [
        "LangGraph Conversation Agent: StateGraph with intent routing, history-aware query rewriting, and multi-turn memory (SqliteSaver checkpointer + Firestore audit history)",
        "Hybrid Retrieval + Doc Grading: Dense vector search + BM25 (PyThaiNLP tokenization) fused with Reciprocal Rank Fusion (RRF), followed by an LLM relevance gate that rejects ungrounded answers",
        "Multi-Channel Delivery: One shared agent powering Web Chat UI (themeable FastAPI UI), LINE Messaging API (instant 200 ack + background processing), Discord bot, OpenClaw gateway, and CLI",
        "Multi-Provider LLM Failover Chain: Primary provider failure (quota/downtime) transparently forwards the same prompt+context to the next provider — OpenRouter, UNORouter, Groq, Mistral, Ollama (local via ngrok) and more via env-only config",
        "Swappable Vector Store: ChromaDB (local disk, background rsync from GCS on Cloud Run) or Pinecone serverless (zero cold-start); one-command migration script with --dry-run",
        "Weekly Auto Law Updates: Ratchakitcha Gazette crawler (HuggingFace Open Law Data / official API) ingests new legislation with Thai-law section splitting and hash dedupe",
        "Dual Cloud Persistence: Firestore (rag-law-db) for per-session chat history + BigQuery (rag_law_query) for question analytics; Secret Manager env sealing"
      ],
      "metrics": [
        {
          "label": "Live Deployment",
          "value": "GCP Cloud Run",
          "sub": "Web · LINE · Discord · OpenClaw · CLI"
        },
        {
          "label": "Retrieval Strategy",
          "value": "Hybrid RRF",
          "sub": "Dense + BM25 + LLM Doc Grading"
        },
        {
          "label": "LLM Failover Chain",
          "value": "7+ Providers",
          "sub": "Auto context forwarding on failure"
        },
        {
          "label": "Fresh Law Ingestion",
          "value": "Weekly",
          "sub": "Ratchakitcha crawler + hash dedupe"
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
      "architecture": "\n+-----------------------------------------------------------------------------------------------+\n|  Channels: Web Chat UI (FastAPI) · LINE (/line/webhook) · Discord Bot · OpenClaw · CLI        |\n|  LINE replies 200 instantly, then processes in background (2s timeout); signature verified    |\n+-----------------------------------------------------------------------------------------------+\n                                          |\n                                          v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LangGraph StateGraph Agent       | --> | Retriever: Hybrid RRF Fusion         | --> | LLM Doc Grading (relevance gate)  |\n| Route Intent -> Query Rewrite    |     | Dense (MiniLM 384d) + BM25           |     | reject -> polite no-data answer   |\n| Multi-turn Memory (SqliteSaver)  |     | (PyThaiNLP tokens), RRF 1/(60+rank)  |     | accept -> grounded generation     |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |                                        |                                        |\n                  v                                        v                                        v\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n| LLM Failover Chain               |     | Vector Store (swappable)             |     | Ratchakitcha Crawler (weekly)     |\n| OpenRouter -> UNORouter -> Groq  |     | ChromaDB (GCS rsync) or Pinecone     |     | new gazetted laws -> splitter ->  |\n| -> Mistral -> Ollama (ngrok)     |     | (zero cold-start), 1-cmd migration   |     | hash-dedupe -> recent_law index   |\n+----------------------------------+     +--------------------------------------+     +-----------------------------------+\n                  |\n                  v\n+-----------------------------------------------------------------------------------------------+\n|  GCP: Cloud Run · Secret Manager (env_law) · Firestore rag-law-db (chat history)              |\n|        · BigQuery rag_law_query (analytics) · GCS chroma-db-law (vector snapshot) · Cloud Build|\n+-----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Hallucination Gate Before Generation**: An LLM doc-grading step verifies retrieved chunks actually answer the question before generation — the agent politely declines rather than inventing law, eliminating confident-but-wrong answers on out-of-corpus queries.",
        "**Free-Tier LLM Failover Chain**: Provider exhaustion (429/quota/downtime) transparently re-forwards the identical prompt + retrieved context to the next provider; missing keys are skipped automatically, keeping the chatbot alive on zero-budget infrastructure.",
        "**Zero-Cold-Start Vector Strategy**: On Cloud Run the ~5GB ChromaDB index rsyncs from GCS in a background thread after port binding (health check passes immediately), or Pinecone serverless eliminates startup download entirely.",
        "**Thai-Statute-Aware Chunking**: The section splitter captures every statutory heading form (มาตรา 5, มาตราที่ 7/1, Thai numerals มาตรา ๓๙, ข้อที่ 5, ทวิ/ตรี/จัตวา) without mid-word cuts, injecting title+section headers into every chunk for precise citation."
      ],
      "codeSnippet": {
        "language": "python",
        "title": "src/agent.py (LangGraph Legal RAG Agent — Intent Routing, Hybrid RRF, Doc Grading)",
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
      "impact": "Evidence-based multi-agent stock research on LINE/Web/Discord: 4 specialist agents, 8-provider LLM failover chain, deterministic indicator engine, Firestore, live on GCP Cloud Run",
      "shortSummary": "Multi-agent stock research assistant on LINE/Web/Discord: 4 specialist agents, 8-provider LLM failover chain, deterministic pandas indicators, and Firestore persistence on Cloud Run.",
      "fullDescription": "A production evidence-based stock research assistant delivered across LINE, Web, and Discord from one shared command layer. A four-agent pipeline (News Context, Fundamental+Technical, Personalized Advice, and an independent Risk & Evidence Reviewer gate) is orchestrated over a job queue with parallel execution, while all numbers come exclusively from deterministic Python services (pandas RSI/SMA/volatility/support-resistance, balance-sheet ratios with formula rendering) — the LLM only interprets, never computes. Resilience comes from an 8-provider free-tier LLM failover chain with automatic context forwarding and 404 self-healing model discovery, a Thai-first market data provider chain (Settrade Open API → Yahoo → local Cloudflare-Tunnel relay), 15-minute-TTL shared market snapshots, instant webhook acks with 30-second press debounce, and canonical-UUID X-Line-Retry-Key idempotency that blocks duplicate pushes. Fully migrated from Supabase/PostgreSQL+SQLAlchemy to a swappable Firestore/in-memory store layer, sealed with Secret Manager, and deployed on GCP Cloud Run (scale-to-zero).",
      "highlights": [
        "4-Specialist Multi-Agent Workflow: News Context → Fundamental+Technical → Personalized Advice → independent Risk & Evidence Reviewer compliance gate (approve/revise/reject) with version-controlled Markdown system prompts and Pydantic-validated JSON contracts",
        "Free-Tier LLM Failover Chain: 8 providers (Groq, Cerebras, Mistral, Cloudflare, OpenRouter, UnoRouter, 9Router, Ollama) with same-prompt context forwarding and 404 self-healing that auto-discovers renamed models",
        "Evidence-Based, Not LLM Math: All indicators (RSI-14, SMA-20/50, volatility, support/resistance, D/E, ROE, net margin) computed by deterministic pandas services with Thai formula explanations; the LLM only interprets",
        "Thai-First Market Data Chain: Settrade Open API (official SET feed) → Yahoo Finance → local data relay via Cloudflare Tunnel, with 15-min TTL Firestore snapshot cache shared across users",
        "Enterprise Reliability: instant ack + 30s press debounce locks, canonical-UUID X-Line-Retry-Key idempotency, background thread pool for heavy webhook tasks, and a full analysis_runs/agent_outputs audit trail in Firestore",
        "LINE Flex UX: interactive stock cards, impact-ranked news digests with tappable original-source buttons (URLs only from the digest, never LLM-invented), and three-bucket evidence (News / Financials / Statistics)",
        "GCP Cloud-Native: Docker → Cloud Run scale-to-zero with Secret Manager env sealing (ENV_FILE parsing), lazy Firestore/LLM initialization for fast cold starts, and Redis/RQ queue with local thread-pool fallback"
      ],
      "metrics": [
        {
          "label": "Agent Pipeline",
          "value": "4 Agents",
          "sub": "News → Fundamentals → Advice → Risk Gate"
        },
        {
          "label": "LLM Failover Chain",
          "value": "8 Providers",
          "sub": "Auto failover + 404 self-healing"
        },
        {
          "label": "Channels",
          "value": "LINE · Web · Discord",
          "sub": "Shared command dispatch layer"
        },
        {
          "label": "Cloud Deployment",
          "value": "GCP Cloud Run",
          "sub": "Firestore + Secret Manager + RQ"
        }
      ],
      "techStack": [
        "Python",
        "Flask",
        "Pydantic v2",
        "line-bot-sdk",
        "discord.py",
        "Multi-LLM Failover Chain",
        "Groq",
        "Cerebras",
        "OpenRouter",
        "Ollama",
        "yfinance",
        "Pandas",
        "Firestore",
        "Redis + RQ",
        "APScheduler",
        "QuickChart",
        "Docker",
        "GCP Cloud Run",
        "Secret Manager"
      ],
      "architecture": "\n+----------------------------------------------------------------------------------------------+\n|  Channels: LINE (/callback) · Web Chat · Discord Bot — one shared chat_service command layer |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+---------------------+     +------------------------------+     +---------------------------------+\n| Webhook API         | --> | Job Queue: Redis/RQ          | <-- | Schedule Dispatcher (cron)      |\n| Instant ack + 30s   |     | (local thread-pool fallback) |     | due schedules -> digest jobs    |\n| press-debounce lock |     +------------------------------+     +---------------------------------+\n+---------------------+                    |\n                                           v\n+----------------------------------------------------------------------------------------------+\n|  Market Snapshot Service: Settrade Open API -> Yahoo -> Cloudflare-Tunnel relay (Thai-first) |\n|  Firestore cache (15-min TTL, shared) + financial_cache (24-h TTL)                           |\n+----------------------------------------------------------------------------------------------+\n                 |                                        |\n                 v                                        v\n+-------------------------------+      +-----------------------------------------------+\n| News Context Agent            |      | Fundamental + Technical Agent                 |\n| ranked news + provenance      |      | interprets precomputed indicators (never      |\n| (citation contract [1][2]..)  |      | recalculates; numbers from pandas services)   |\n+-------------------------------+      +-----------------------------------------------+\n                 |                                        |\n                 +-------------------+--------------------+\n                                     |\n                                     v\n+----------------------------------------------------------------------------------------------+\n|  Personalized Advice Agent -> Risk & Evidence Reviewer Gate (approve / revise / reject)      |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  Renderers: LINE Flex (stock card / digest / news detail with source buttons) · Web HTML     |\n|  Push with canonical-UUID X-Line-Retry-Key -> report_deliveries idempotency (no dup pushes)  |\n+----------------------------------------------------------------------------------------------+\n                 |\n                 v\n+----------------------------------------------------------------------------------------------+\n|  GCP Cloud Run (scale-to-zero) · Secret Manager (ENV_FILE) · Firestore: users, schedules,    |\n|  market_snapshots, analysis_runs / agent_outputs (audit), report_deliveries                  |\n+----------------------------------------------------------------------------------------------+\n",
      "innovations": [
        "**Independent Compliance Gate**: A dedicated Risk & Evidence Reviewer agent rejects unsupported claims, stale data (>15 min), and forbidden guarantee-language before any card reaches the user — decision support, never investment advice.",
        "**LLM Never Does Math**: Every number originates from deterministic pandas services or real provider data; the LLM only interprets precomputed indicators, eliminating hallucinated prices.",
        "**404 Self-Healing Provider Chain**: When a configured model disappears, the provider fetches the live /models list, picks the closest available model, and caches it — stale env config no longer breaks the chain.",
        "**Triple-Layer Idempotency**: Instant ack + 30s press debounce + canonical-UUID X-Line-Retry-Key with report_deliveries checks means webhook redeliveries and job retries never produce duplicate AI calls or cards."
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
      "impact": "Local-first AI BI studio: MSSQL .bak -> DuckDB ETL (200K+ anonymized WIM rows), 71-column semantic view, Qwen3 14B NL2SQL, and Studio/Dashboard snapshot publishing",
      "shortSummary": "Local-first AI BI studio (FastAPI, DuckDB, Ollama Qwen3 14B) with MSSQL .bak ETL, dual-mode Studio/Dashboard publishing, and zero-LLM CTE filter slicers.",
      "fullDescription": "A privacy-first Business Intelligence studio started from an idea of letting customers present and summarize their own data as statistics through a local app, with both the database and the AI running on their own machine. IT teams (Studio) ingest SQLite, DuckDB, SQL Server .bak, CSV, and Excel datasets — including an MSSQL .bak-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (WIM) records (~21.5 MB) into a 71-column zero-copy semantic view with 24-bit status bitmask decoding. A local Qwen3 14B model (Ollama) converts Thai or English questions into SQL, guarded by sqlglot AST validation (single read-only statement, row limit, PII column blocking/masking), hybrid schema retrieval (keyword + nomic-embed-text), and an 8,192-token context budget. IT authors publish frozen 3-state snapshots (draft/published/modified) to End-User Dashboards featuring AI-suggested filter slicers powered by zero-LLM CTE table-shadowing pushdown. Packaged as a Web App (FastAPI + React 19 + TypeScript + bundled ECharts) and Desktop Apps (C# .NET 8 Photino.NET and Python pywebview). Status: working demo, not yet deployed to production.",
      "highlights": [
        "100% Local Privacy-First Stack: Ollama (qwen3:14b, nomic-embed-text), DuckDB/SQLite, and bundled ECharts, so customer data never leaves the machine.",
        "MSSQL .bak to DuckDB ETL & Semantic View: Converts 200,000+ anonymized WIM records (~21.5 MB) into a 71-column zero-copy bilingual view with 24-bit VRStatusCode bitmask decoding.",
        "Dual-Mode Studio/Dashboard & CTE Filter Slicers: Separates IT authoring from end-user dashboards via 3-state snapshot versioning and zero-LLM CTE table-shadowing filter pushdown.",
        "SQL Safety & Context Budgeting: sqlglot AST validation (read-only SELECT, row limit, PII masking) and hybrid schema retrieval within an 8,192-token KV-cache budget.",
        "Web & Desktop Packaging: FastAPI + React 19 + TypeScript UI packaged for Web, C# (.NET 8 Photino.NET), and Python (pywebview)."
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
      "count": 16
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
    "totalProjects": 16,
    "companyProjectsCount": 12,
    "personalProjectsCount": 4,
    "ocrAccuracy": "81.80%",
    "ragGrounding": "Hybrid RRF",
    "sttLatency": "< 320ms"
  }
};
