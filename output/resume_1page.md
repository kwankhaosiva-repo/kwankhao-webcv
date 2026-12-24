# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
AI Engineer experienced in building computer vision pipelines, RAG applications, and backend AI services in Python. Worked on edge CPU inference optimization (OpenVINO, ONNX), Thai/Lao OCR, and automated QA workflows across edge devices and Google Cloud.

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
- Built and benchmarked a real-time edge AI pipeline for person detection and face recognition using YOLOv11-Pose, ArcFace, and OpenVINO, reaching 60+ FPS and sub-50ms latency on edge CPUs with projected cloud GPU savings of $750–$1,260/month at a 100-camera scale.
- Built an 8-profile multi-angle face enrollment system with desk location tracking to improve recognition stability, prototyped for a 100-employee attendance requirement (~34 minutes of manual HR check-in saved daily).
- Built a Thai voice search service using Groq Whisper and Llama 3.3 to convert spoken queries into 25+ database filter parameters at ~2–3s end-to-end cloud latency.
- Built a Python and Playwright testing framework to validate MySQL records across ~1,000 test cases, cutting the QA validation cycle from 3 hours to 30 minutes.

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.
- Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield from multispectral and geospatial data.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- Built a Thai and Lao license plate recognition system using PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy.
- Exported Lao LPR models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (PicoDet-S) at ~200ms per plate on CPU.
- Developing a computer vision module to detect vehicles crossing or straddling lane markings from highway camera images.
- Built a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to parse binary 3D LiDAR point clouds from SICK TEMS sensors and forward JSON telemetry to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), using compact storage (~20–50 KB/vehicle), SQLite WAL, and automated retention purging for GPU-less VMware hosts.

---

## Selected Engineering Projects

### **TeleBI: Local AI Business Intelligence Assistant** | *Personal Project (Demo) • Dec 2026 – Present*  
- Built a local-only AI BI app (FastAPI, DuckDB, Ollama Qwen3 14B) that converts Thai or English questions into SQL dashboards over 200K+ anonymized Weigh-In-Motion records (MSSQL `.bak`-to-DuckDB ETL), with `sqlglot` read-only guardrails and cached SQL filter slicers so customer data never leaves the machine.

### **Thai Legal Advisory Assistant (RagLaw)** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Built a Thai legal RAG system indexing 660,000+ text vectors on Pinecone with hybrid retrieval (dense embeddings and BM25) to improve statutory search matching.
- Implemented a LangGraph workflow with document relevance checks and multi-LLM fallback across 4 cloud providers, deployed on GCP Cloud Run.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Multi-Asset AI & Cloud*  
*Dec 2025 – Dec 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Built a serverless multi-asset research bot (Stocks, Gold, Forex, BTC, Altcoins) on GCP Cloud Run, Cloud Scheduler, and Firestore using deterministic Pandas/risk math (Wilder's RSI, log-return volatility, RVOL, 1–2% position sizing) and multi-provider LLM failover.
- Added shared Firestore caching across users (FRED macro 24h at 2 req/day, CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) and fixed production serverless/data bugs (Cloud Run cron CPU-freeze, UTC/ICT drift, dividend yield scaling), verified with 64 automated tests.

---

## Education & Credentials
**Chulalongkorn University** | *Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  
- **TOEIC:** 580 • **Languages:** Thai (Native)
