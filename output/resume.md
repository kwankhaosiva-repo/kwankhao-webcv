# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
AI Engineer experienced in designing and shipping computer vision pipelines, RAG applications, behavioral ETL systems, and backend AI services in Python. Focused on solving practical latency, cost, and data-quality constraints across edge CPUs and Google Cloud, from system architecture to automated testing.

---

## Technical Skills
- **Programming & Data:** Python, SQL, Pandas, NumPy, MATLAB
- **AI & Computer Vision:** PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime
- **GenAI & Retrieval:** LLM Applications, RAG, LangGraph, Multi-Agent Systems, Ollama, Embeddings, BM25, Pinecone
- **Backend, Data & QA:** FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, DuckDB, SQLite, BigQuery, Firestore, Playwright

---

## Work Experience

### **Yourhome Platform** | AI Engineer  
*Bangkok, Thailand* • *Mar 2026 – Aug 2026*
- Designed an edge-to-cloud workplace monitoring PoC for a 100-camera and 100-worker requirement, moving pose and face recognition (YOLOv11-Pose via OpenVINO, ArcFace via ONNX, replacing dlib) onto local CPUs to avoid cloud GPU costs; validated across 2 live cameras (USB and RTSP) and 10 subjects using 8-angle enrollment, ByteTrack tracking, and a FastAPI/Firestore/Cloud Run dashboard.
- Solved slow local speech-to-text by building an async Thai/English voice search microservice on Cloud Run (Groq Whisper, Llama 3.3, Gemini fallback) with in-memory FFmpeg audio handling and hierarchical fuzzy matching against bundled location/project CSVs, mapping spoken queries into 42 structured search fields in ~2–3s.
- Replaced slow manual regression testing with a deterministic Python API and preprod MySQL audit suite (via SSH bastion and Secret Manager) validating 3 compatibility API versions across 846–876 test calls against local scoring logic, cutting validation time from 1–4 hours to 15–30 minutes after pivoting from unreliable LLM/Playwright UI automation.
- Consolidated production AWS RDS MySQL logs, GA4, and Search Console into an automated daily analytics pipeline on Cloud Run and Cloud Scheduler, adding 30-minute session grouping, memory slimming, compressed Firestore storage, and crawler filtering (removing up to 84.6% Googlebot noise on sampled days) for executive funnel reporting.
- Standardized multi-source real estate listings across 3 Cloud Run services and 5 Firestore databases, combining Gemini Vision (14-color room analysis, style classification, cover-photo ranking) with a deterministic rule-based fallback mapper, image deduplication, and a Firestore-cached multilingual SEO sitemap service (30+ pages indexed in GSC).

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.
- Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- Architected a local Windows background service and desktop app (.NET 8/C# and Python, AI-assisted, plus a Three.js web viewer) to ingest binary 3D LiDAR streams from internal SICK TEMS hardware, reconstruct 3D vehicle meshes, and forward JSON telemetry via a non-blocking queue to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR).
- Designed compact raw storage (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand 3D/JSON generation so the software runs cleanly on GPU-less VMware edge hosts; validated standalone `.exe` builds before production handoff.
- Developed a 2-stage Thai and Lao license plate localization and perspective-correction pipeline (PicoDet-S + 4-corner MobileNetV3) using commercially permissive models (Apache-2.0/MIT/BSD-3) exported to ONNX, avoiding AGPL licensing restrictions.
- Exported Lao recognition models to ONNX for integration into existing transportation software for Department of Land Transport operations, and standardized the Thai pipeline on PicoDet-S at ~200ms per plate on CPU.
- Evaluated across 8,296 validation crops (from 2,300+ manually annotated plates across 77 Thai and 19 Lao provinces), reaching 99.42% character recall, 98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame consensus).
- Developing a highway lane-straddling detection module using top-down Bird's Eye View (BEV) calibration and shadow-immune vehicle geometry, with async Firestore and BigQuery logging.

---

## Selected Engineering Projects

### **TeleBI: Local AI Business Intelligence Assistant** | *Personal Project (Demo) • Dec 2026 – Present*  
- Designed a 100% local BI studio (React, TypeScript, FastAPI, ECharts, Ollama Qwen3 14B) so organizations can ask Thai or English questions over internal databases without sending data to the cloud, separating IT report authoring from end-user dashboards with snapshot versioning and zero-LLM SQL filter slicers.
- Built an offline MSSQL-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion records (~21.5 MB) into a 72-column bilingual semantic view with 23 standard report templates, interactive ER diagrams, and read-only SQL/PII guardrails.
- Packaged the studio for both web and desktop (C# .NET 8 Photino.NET and Python pywebview) with context-budgeted hybrid schema retrieval and cross-database SQL joins.

### **Thai Legal Advisory Assistant** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Built a multi-channel Thai legal RAG chatbot (Web, LINE, Discord, OpenClaw, CLI) indexing 660,000+ statutory vectors on Pinecone Serverless within free-tier limits, with weekly Royal Gazette PDF crawling and SHA-256 deduplication.
- Solved Thai legal chunking and colloquial search mismatches with a custom statutory section splitter, query rewriting, weighted hybrid search (0.7 dense / 0.3 Thai BM25), and 4-provider LLM failover on Cloud Run, verified by 12 unit tests.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Multi-Asset AI & Cloud*  
*Dec 2025 – Dec 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Engineered a free-tier serverless research bot (Stocks, Gold, Forex, Crypto) on Cloud Run, Cloud Scheduler, and Firestore that computes all technical indicators (Wilder's RSI, VWAP20, POC60) and 1–2% risk sizing deterministically in Pandas before LLM interpretation, backed by an 8-provider failover chain.
- Added shared Firestore caching to stay within free API limits (FRED 24h at 2 calls/day, CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) and resolved 12 production scheduler, timezone, and data-scaling bugs, verified by 65 automated tests.

---

## Education
**Chulalongkorn University**, Bangkok, Thailand  
*Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  

---

## Additional Credentials & Languages
- **Languages:** Thai (Native), English (TOEIC: 580)
- **Extracurricular & Leadership:** Freelance Musician / Band Performer (Paid live performances, team coordination and stage presence)
