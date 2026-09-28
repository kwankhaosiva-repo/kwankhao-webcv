/* Auto-generated Portfolio Dataset for Kwankhao Sivasomboon */
window.PORTFOLIO_DATA = {
  "resume": {
    "name": "Kwankhao Sivasomboon",
    "title": "Junior AI Engineer",
    "headline": "Junior AI Engineer · Computer Vision · GenAI/RAG · Backend & Cloud",
    "photo": "assets/profile_photo.jpg",
    "contact": {
      "email": "Kwankhaosiva@gmail.com",
      "phone": "(+66) 95-959-6921",
      "linkedin": "https://linkedin.com/in/kwankhao-sivasomboon",
      "github": "https://github.com/Kwankhao-Sivasomboon",
      "location": "Bangkok, Thailand"
    },
    "summary": "Junior AI Engineer with 6 months of hands-on startup experience building practical AI systems across Computer Vision, GenAI/RAG, and backend microservices. Experienced in deploying model pipelines with Python, FastAPI, PyTorch, Docker, and GCP.",
    "skills": {
      "programming": [
        "Python",
        "SQL",
        "PostgreSQL",
        "MySQL",
        "Pandas",
        "NumPy",
        "MATLAB",
        "JavaScript",
        "HTML/CSS"
      ],
      "computer_vision": [
        "PyTorch",
        "YOLOv11",
        "YOLO11-Pose",
        "OpenCV",
        "OpenVINO (FP16)",
        "InsightFace",
        "ArcFace",
        "ResNet-CRNN",
        "CTC Loss",
        "MobileNetV2",
        "RF-DETR",
        "D-FINE",
        "ONNX Runtime",
        "SuperVision",
        "Contour Analysis"
      ],
      "genai_rag": [
        "Google Gemini",
        "Groq Whisper",
        "Ollama",
        "LangChain",
        "LangGraph",
        "Hybrid RAG",
        "ChromaDB",
        "Pinecone",
        "BM25",
        "Reciprocal Rank Fusion (RRF)",
        "Multi-LLM Failover Chains",
        "Pydantic",
        "Structured Outputs",
        "LLM Doc Grading & Evaluation"
      ],
      "backend_cloud": [
        "FastAPI",
        "Pydantic",
        "REST APIs",
        "Docker",
        "Google Cloud Platform (GCP)",
        "Cloud Run",
        "Cloud Build",
        "Artifact Registry",
        "Firestore",
        "BigQuery",
        "Secret Manager",
        "SSE (Server-Sent Events)",
        "Git / GitHub Actions",
        "Linux / Bash"
      ],
      "data_automation": [
        "Playwright",
        "Requests",
        "SSHTunnel",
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
        "role": "AI Engineer (Junior)",
        "company": "Yourhome Platform",
        "period": "Mar 2026 – Aug 2026 (6 mos)",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Developed **StaffLenz AI**, an edge computer vision platform for workplace analytics using multi-camera RTSP, YOLOv11-Pose, InsightFace ArcFace, and OpenVINO FP16 inference.",
          "Stabilized worker identity recognition using cosine similarity thresholding, head-pose angle filtering, and polygon desk zone containment logic.",
          "Streamed live workplace telemetries and alert triggers to management dashboards using Server-Sent Events (SSE) and LINE Notify webhooks.",
          "Built an asynchronous Thai speech-to-search pipeline using Groq Whisper STT (<350ms) and Gemini structured output extraction with Pydantic validation.",
          "Engineered an automated test framework with Playwright and SSH-tunneled MySQL verification to catch backend regressions before production release.",
          "Containerized and prepared microservices for GCP deployment using Docker, Cloud Build, and Cloud Run."
        ]
      },
      {
        "role": "AI & Geospatial Intern",
        "company": "Sky Visual Imaging Venture Company Ltd. (SKYVIV)",
        "period": "May 2024 – Jul 2024",
        "location": "Bangkok, Thailand",
        "achievements": [
          "Designed a computer vision pipeline with CNN classification and OpenCV tracking to detect structural cracks on drone pipe inspection footage.",
          "Trained Random Forest and Gradient Boosting regression models to forecast agricultural crop yields from Sentinel-2 multispectral satellite data (NDVI/EVI)."
        ]
      }
    ],
    "education": [
      {
        "institution": "Chulalongkorn University, Thailand",
        "degree": "B.Eng. Survey Engineering",
        "period": "2021 – 2025",
        "coursework": [
          "Artificial Intelligence for Engineers",
          "Geospatial Data Science and Analysis",
          "Photogrammetry & Remote Sensing",
          "Computer Programming & Algorithms"
        ]
      }
    ],
    "projects": [
      {
        "name": "Multi-Country License Plate Recognition (Thai & Lao) API",
        "type": "Personal Project",
        "period": "Aug 2025 – Dec 2025",
        "bullet": "Engineered an enterprise Multi-Country LPR system (Thai & Lao) using 100% commercially permissive models (Apache-2.0/MIT); implemented 2-stage MobileNetV3 4-corner keypoint rectification, RF-DETR character localization, and dual-engine OCR (50-class MobileNetV2 at 99.71% Top-1 and ResNet-CTC) with a grayscale ResNet34 classifier achieving 99.90% Top-1 across 77 Thai provinces on a leak-free split — closing a rare-class failure gap from 89.09% via a pseudo-label crop harvester (7.6k+983 crops), augmented class balancing, and a geometric junk-box filter; enforced DLT legal syntax, deployed the Dockerized FastAPI system to GCP Cloud Run (~75–95ms CPU latency), and persisted results via async workers to Firestore and BigQuery."
      },
      {
        "name": "LINE Stock Analysis AI Agent",
        "type": "Personal Project",
        "period": "Dec 2025 – Feb 2026",
        "bullet": "Built a multi-agent stock research assistant on LINE/Web/Discord with 4 specialist agents (News, Fundamental+Technical, Advice) behind an independent Risk & Evidence review gate; engineered an 8-provider free-tier LLM failover chain with 404 self-healing model discovery, deterministic pandas indicator services (RSI, SMA, support/resistance) so the LLM interprets but never computes, a Thai-first Settrade→Yahoo market data chain with 15-minute TTL Firestore snapshots, triple-layer webhook idempotency (instant ack, press debounce, X-Line-Retry-Key), and deployed on GCP Cloud Run with Firestore and Secret Manager."
      },
      {
        "name": "Hybrid RAG & Thai Legal Retrieval",
        "type": "Personal Project",
        "period": "2025 – 2026",
        "bullet": "Deployed a multi-channel (Web/LINE/Discord) Thai legal RAG chatbot on GCP Cloud Run using a LangGraph agent with intent routing, multi-turn query rewriting, and hybrid Dense+BM25 retrieval fused via Reciprocal Rank Fusion; added an LLM doc-grading gate that declines ungrounded answers, a multi-provider LLM failover chain with automatic context forwarding, a swappable ChromaDB/Pinecone vector store with GCS-snapshot cold-start avoidance, a weekly Ratchakitcha crawler for newly gazetted laws, and Firestore/BigQuery persistence with Secret Manager config sealing."
      }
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
      "fullDescription": "Engineered a test automation framework at Yourhome. Automated browser regression flows with Playwright, parsed Postman collections, queried AWS RDS MySQL databases through secure SSH tunnels with GCP Secret Manager, and generated automated QA reports synced to Google Sheets.",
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
      "fullDescription": "Built a backend data processing microservice at Yourhome calculating multi-factor property scores: transit walking distances (OSRM / Google Maps APIs), neighborhood amenity density, and price-per-square-meter value metrics relative to local distributions. Maintained dual-write consistency between AWS RDS MySQL and Google Cloud Firestore.",
      "highlights": [
        "Composite property scoring engine with parameterized weighting",
        "Transit walking distance and travel time calculation with OSRM and Maps APIs",
        "Price-per-sqm value scoring relative to neighborhood baseline distributions",
        "Dual-sync consistency between MySQL RDS and Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "MySQL RDS",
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
    }
  ],
  "personalProjects": [
    {
      "id": "thai-lpr-deep-learning-ocr",
      "title": "Multi-Country License Plate Recognition (Thai & Lao LPR) & OCR Pipeline",
      "type": "personal",
      "typeLabel": "Independent Project · Deployed on GCP Cloud Run",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Deep Learning",
      "badge": "Independent Project",
      "image": "assets/LPR.jpeg",
      "impact": "100% commercially permissive (Apache-2.0/MIT) LPR system live on GCP Cloud Run: 99.90% province accuracy, 99.71% character Top-1, and ~75–95ms CPU latency",
      "shortSummary": "Commercially permissive (Apache-2.0/MIT) Multi-Country LPR system deployed on GCP Cloud Run with 4-corner keypoint rectification, dual-engine OCR (99.71%), and 77-province ResNet34 (99.90%).",
      "fullDescription": "An enterprise-grade, commercially permissive (Apache-2.0 / MIT / BSD-3) deep learning microservice and interactive web dashboard for real-time Thai and Lao license plate recognition, rebuilt as a v2 production system and deployed to Google Cloud Run. The pipeline completely eliminates restrictive AGPL copyleft lock-in by using D-FINE-Nano/PicoDet-S for plate detection, a MobileNetV3 4-corner keypoint regressor with subpixel homography unwarping (to canonical 320x160 frontal view), country layout routing (with an inverted 'Flip-and-Detect' workflow for Lao plates), and an RF-DETR-Base character box detector feeding a dual-engine character recognition system combining 50-class balanced MobileNetV2 (v4: 99.71% Top-1 / 99.91% Top-3) and ResNet18-BiLSTM-CTC. The province classifier (grayscale ResNet34, v4) achieves 99.90% Top-1 across all 77 Thai provinces on a leak-free validation split. Enforces Department of Land Transport (DLT) legal syntax rules and spatial gap gating to eliminate mounting screw false positives, exports cleanly to standalone ONNX (Opset 18) with ~75–95ms end-to-end CPU inference and native C# (.NET) readiness, and persists every recognition to dual cloud storage (Firestore + BigQuery) via a zero-latency async worker.",
      "highlights": [
        "100% Commercially Permissive: Engineered with Apache-2.0, MIT, and BSD-3 architectures (D-FINE, PicoDet, RF-DETR, MobileNetV3, ResNet), avoiding restrictive AGPL copyleft liability or commercial royalties.",
        "2-Stage Subpixel Corner Rectification: MobileNetV3 4-corner coordinate regressor (~3.2ms CPU) paired with OpenCV homography unwarping to canonical 320x160 perspective.",
        "Multi-Country & Flip-and-Detect: Handles Thai and Lao plate geometries with 99.9% layout classifier; vertically inverts Lao plates to reuse component detectors, halving memory footprint.",
        "Dual-Engine Character OCR: RF-DETR-Base char box detection feeding a fused 50-class balanced MobileNetV2 (v4: 99.71% Top-1 / 99.91% Top-3) and continuous ResNet18-BiLSTM-CTC sequence model to resolve difficult stroke ambiguities (e.g. ศ vs ผ).",
        "77-Province ResNet34 Classifier: Grayscale ResNet34 (v4) capturing tonal Thai vowel accents, delivering 99.90% Val Top-1 across all 77 Thai provinces (1 error / 1,002) on a leak-free grouped split.",
        "Pseudo-Label Data Flywheel (v4): Harvested 7.6k character crops + 983 province crops from real serve traffic via the production pipeline, balanced rare classes with augmented variants (not copies), re-split leak-free by source image — rare-class failures (v3: 89.09% Top-1) jumped to 99.71%.",
        "Geometric Junk-Box Filter: filter_implausible_char_boxes() rejects dash-slivers, plate-border strips, and sub-40%-median-height fragments before classification (box-count match 81.3% → 84.6%, zero true-character drops).",
        "DLT Legal Syntax Guard: Enforces Thai Department of Land Transport syntax invariants and spatial-gap gating (Method A+C) to prevent screw and rivet artifacts from hallucinating digits.",
        "GCP Cloud-Native Production Deployment: Dockerized FastAPI microservice on Cloud Run (~75–95ms CPU latency) with Cloud Run native auto-detection and zero-latency async persistence to dual cloud storage (Firestore documents + BigQuery analytics rows).",
        "Cross-Platform ONNX & C# Ready: Standalone ONNX (Opset 18) export with C# (.NET / OpenCvSharp / OnnxRuntime) integration requiring zero custom C++ plugins."
      ],
      "metrics": [
        {
          "label": "Thai Province Top-1",
          "value": "99.90%",
          "sub": "77 Thai provinces (ResNet34 v4, leak-free)"
        },
        {
          "label": "Thai Character Top-1",
          "value": "99.71%",
          "sub": "50-class balanced MobileNetV2 v4 (99.91% Top-3)"
        },
        {
          "label": "End-to-End Latency",
          "value": "75–95ms",
          "sub": "Full pipeline on standard CPU"
        },
        {
          "label": "Cloud Deployment",
          "value": "GCP Live",
          "sub": "Cloud Run + Firestore + BigQuery"
        }
      ],
      "techStack": [
        "Python",
        "PyTorch",
        "D-FINE Nano",
        "PicoDet-S",
        "RF-DETR-Base",
        "MobileNetV3",
        "ResNet34",
        "BiLSTM",
        "CTC Loss",
        "Pseudo-Labeling",
        "OpenCV",
        "ONNX Runtime",
        "C# (.NET)",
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
      "fullDescription": "Engineered a test automation framework at Yourhome. Automated browser regression flows with Playwright, parsed Postman collections, queried AWS RDS MySQL databases through secure SSH tunnels with GCP Secret Manager, and generated automated QA reports synced to Google Sheets.",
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
      "fullDescription": "Built a backend data processing microservice at Yourhome calculating multi-factor property scores: transit walking distances (OSRM / Google Maps APIs), neighborhood amenity density, and price-per-square-meter value metrics relative to local distributions. Maintained dual-write consistency between AWS RDS MySQL and Google Cloud Firestore.",
      "highlights": [
        "Composite property scoring engine with parameterized weighting",
        "Transit walking distance and travel time calculation with OSRM and Maps APIs",
        "Price-per-sqm value scoring relative to neighborhood baseline distributions",
        "Dual-sync consistency between MySQL RDS and Google Cloud Firestore"
      ],
      "techStack": [
        "Python",
        "FastAPI",
        "MySQL RDS",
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
      "title": "Multi-Country License Plate Recognition (Thai & Lao LPR) & OCR Pipeline",
      "type": "personal",
      "typeLabel": "Independent Project · Deployed on GCP Cloud Run",
      "category": "cv-edge",
      "categoryLabel": "Computer Vision & Deep Learning",
      "badge": "Independent Project",
      "image": "assets/LPR.jpeg",
      "impact": "100% commercially permissive (Apache-2.0/MIT) LPR system live on GCP Cloud Run: 99.90% province accuracy, 99.71% character Top-1, and ~75–95ms CPU latency",
      "shortSummary": "Commercially permissive (Apache-2.0/MIT) Multi-Country LPR system deployed on GCP Cloud Run with 4-corner keypoint rectification, dual-engine OCR (99.71%), and 77-province ResNet34 (99.90%).",
      "fullDescription": "An enterprise-grade, commercially permissive (Apache-2.0 / MIT / BSD-3) deep learning microservice and interactive web dashboard for real-time Thai and Lao license plate recognition, rebuilt as a v2 production system and deployed to Google Cloud Run. The pipeline completely eliminates restrictive AGPL copyleft lock-in by using D-FINE-Nano/PicoDet-S for plate detection, a MobileNetV3 4-corner keypoint regressor with subpixel homography unwarping (to canonical 320x160 frontal view), country layout routing (with an inverted 'Flip-and-Detect' workflow for Lao plates), and an RF-DETR-Base character box detector feeding a dual-engine character recognition system combining 50-class balanced MobileNetV2 (v4: 99.71% Top-1 / 99.91% Top-3) and ResNet18-BiLSTM-CTC. The province classifier (grayscale ResNet34, v4) achieves 99.90% Top-1 across all 77 Thai provinces on a leak-free validation split. Enforces Department of Land Transport (DLT) legal syntax rules and spatial gap gating to eliminate mounting screw false positives, exports cleanly to standalone ONNX (Opset 18) with ~75–95ms end-to-end CPU inference and native C# (.NET) readiness, and persists every recognition to dual cloud storage (Firestore + BigQuery) via a zero-latency async worker.",
      "highlights": [
        "100% Commercially Permissive: Engineered with Apache-2.0, MIT, and BSD-3 architectures (D-FINE, PicoDet, RF-DETR, MobileNetV3, ResNet), avoiding restrictive AGPL copyleft liability or commercial royalties.",
        "2-Stage Subpixel Corner Rectification: MobileNetV3 4-corner coordinate regressor (~3.2ms CPU) paired with OpenCV homography unwarping to canonical 320x160 perspective.",
        "Multi-Country & Flip-and-Detect: Handles Thai and Lao plate geometries with 99.9% layout classifier; vertically inverts Lao plates to reuse component detectors, halving memory footprint.",
        "Dual-Engine Character OCR: RF-DETR-Base char box detection feeding a fused 50-class balanced MobileNetV2 (v4: 99.71% Top-1 / 99.91% Top-3) and continuous ResNet18-BiLSTM-CTC sequence model to resolve difficult stroke ambiguities (e.g. ศ vs ผ).",
        "77-Province ResNet34 Classifier: Grayscale ResNet34 (v4) capturing tonal Thai vowel accents, delivering 99.90% Val Top-1 across all 77 Thai provinces (1 error / 1,002) on a leak-free grouped split.",
        "Pseudo-Label Data Flywheel (v4): Harvested 7.6k character crops + 983 province crops from real serve traffic via the production pipeline, balanced rare classes with augmented variants (not copies), re-split leak-free by source image — rare-class failures (v3: 89.09% Top-1) jumped to 99.71%.",
        "Geometric Junk-Box Filter: filter_implausible_char_boxes() rejects dash-slivers, plate-border strips, and sub-40%-median-height fragments before classification (box-count match 81.3% → 84.6%, zero true-character drops).",
        "DLT Legal Syntax Guard: Enforces Thai Department of Land Transport syntax invariants and spatial-gap gating (Method A+C) to prevent screw and rivet artifacts from hallucinating digits.",
        "GCP Cloud-Native Production Deployment: Dockerized FastAPI microservice on Cloud Run (~75–95ms CPU latency) with Cloud Run native auto-detection and zero-latency async persistence to dual cloud storage (Firestore documents + BigQuery analytics rows).",
        "Cross-Platform ONNX & C# Ready: Standalone ONNX (Opset 18) export with C# (.NET / OpenCvSharp / OnnxRuntime) integration requiring zero custom C++ plugins."
      ],
      "metrics": [
        {
          "label": "Thai Province Top-1",
          "value": "99.90%",
          "sub": "77 Thai provinces (ResNet34 v4, leak-free)"
        },
        {
          "label": "Thai Character Top-1",
          "value": "99.71%",
          "sub": "50-class balanced MobileNetV2 v4 (99.91% Top-3)"
        },
        {
          "label": "End-to-End Latency",
          "value": "75–95ms",
          "sub": "Full pipeline on standard CPU"
        },
        {
          "label": "Cloud Deployment",
          "value": "GCP Live",
          "sub": "Cloud Run + Firestore + BigQuery"
        }
      ],
      "techStack": [
        "Python",
        "PyTorch",
        "D-FINE Nano",
        "PicoDet-S",
        "RF-DETR-Base",
        "MobileNetV3",
        "ResNet34",
        "BiLSTM",
        "CTC Loss",
        "Pseudo-Labeling",
        "OpenCV",
        "ONNX Runtime",
        "C# (.NET)",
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
      "count": 14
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
    "totalProjects": 14,
    "companyProjectsCount": 10,
    "personalProjectsCount": 4,
    "ocrAccuracy": "99.71%",
    "ragGrounding": "Hybrid RRF",
    "sttLatency": "< 320ms"
  }
};
