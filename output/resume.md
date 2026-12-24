# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
AI Engineer experienced in building computer vision pipelines, RAG applications, and backend AI services in Python. Worked on edge CPU inference optimization (OpenVINO, ONNX, PicoDet-S, ArcFace) reaching 60+ FPS on consumer CPUs, hybrid retrieval across 660K+ vectors (Pinecone, BM25, LangGraph), and cloud services on Google Cloud Run and BigQuery.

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
- Built and benchmarked an edge-to-cloud vision pipeline (StaffLenz AI, PoC) combining multi-stream RTSP cameras, YOLOv11-Pose (17 keypoints), and ArcFace (512D embeddings) compiled via Intel OpenVINO FP16, reaching 60+ FPS on edge CPUs with sub-50ms inference latency and projected cloud GPU savings of \$750–\$1,260/month at a 100-camera scale.
- Built an 8-profile multi-angle face enrollment system and cosine similarity index with head-pose filtering (Yaw/Pitch/Roll) validated across 10 subjects, alongside ray-casting desk zoning; prototyped automated attendance for a 100-employee requirement (~34 minutes of manual HR check-in saved daily).
- Built an asynchronous Thai voice search pipeline using in-memory FFmpeg transcoding, Groq Whisper-large-v3 (<1s Thai STT), and dual-LLM extraction (Groq Llama 3.3 70B JSON mode <0.5s with Gemini 2.5 Flash fallback), mapping speech into 25+ database filters at ~2–3s end-to-end cloud latency.
- Built an automated QA verification framework using Playwright, regex validation, and SSH tunneling to audit production MySQL compatibility scoring against Python reference math across ~1,000 test cases, cutting validation time from ~3 hours to ~30 minutes (6× faster); also automated multi-channel property ingestion with Gemini multimodal room style classification.

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.
- Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- Built a local Windows Background Service and WPF Desktop Application (.NET 8/C# and Python, AI-assisted) to parse binary LiDAR point clouds from internal SICK TEMS ports, reconstruct 3D vehicle meshes, and forward non-blocking JSON telemetry to production weighing, speed, lane-straddling, axle-spacing, classification, and LPR systems.
- Kept CPU and disk overhead low on GPU-less VMware edge hosts using compact `.data` files (~20–50 KB/vehicle), SQLite WAL indexing, automated retention purging, and on-demand `.glb`/JSON generation; validated standalone `.exe` binaries (`TemsLidar.Service.exe`, `TemsLidar.Desktop.exe`) prior to handoff.
- Built a 2-stage plate localization and rectification pipeline (PicoDet-S plate detection followed by MobileNetV3 4-corner keypoint regression for perspective transform) and Thai/Lao routing using commercially permissive models (Apache-2.0/MIT/BSD-3) exported to ONNX (Opset 18), avoiding AGPL constraints.
- Exported Lao LPR recognition models to ONNX for integration into existing transport-sector software for Department of Land Transport operations, and standardized a commercially permissive Thai pipeline on PicoDet-S at ~200ms per plate on CPU (<=200ms latency target).
- Evaluated across 8,296 validation crops (derived from 2,300+ manually annotated plates across 77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus).
- Developing a highway lane-straddling detection engine (`lane_engine.py`) for production deployment using 4-point planar corridor calibration (3.5m × 35m) and shadow-immune cab/wheel baseline geometry on a top-down Bird's Eye View (BEV) plane.
- Added asynchronous persistence to stream plate crops and detection metadata to Cloud Firestore and BigQuery without blocking the real-time inference loop.

---

## Selected Engineering Projects

### **TeleBI: Local AI Business Intelligence Assistant** | *Personal Project (Demo) • Dec 2026 – Present*  
- Built a local-only BI studio (React 19, TypeScript, FastAPI, ECharts) where Ollama Qwen3 14B converts Thai or English questions into SQL dashboards, separating IT authoring (`Studio`) from end-user `Dashboard` views via 3-state snapshot versioning and zero-LLM CTE filter slicers.
- Built an MSSQL `.bak`-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (`WIM`) records into compact columnar storage (~21.5 MB) with a 71-column bilingual semantic view, 24-bit status bitmask decoding, and `sqlglot` AST read-only/PII guardrails.
- Implemented hybrid schema retrieval (keyword + `nomic-embed-text`) within an 8,192-token context budget, cross-database SQL joins, and web/desktop builds (C# `.NET 8` Photino.NET and Python `pywebview`).

### **Thai Legal Advisory Assistant (RagLaw)** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Built a Thai legal RAG system indexing 660,000+ legal text vectors (Supreme Court rulings, Civil/Commercial Code, Criminal Code) on Pinecone Serverless.
- Built a custom regex-based legal chunker (`thai_law_splitter`) to preserve statutory section, paragraph, and subsection boundaries with automatic metadata injection.
- Added colloquial-to-statutory query rewriting, hybrid search (dense multilingual embeddings + sparse BM25 with Reciprocal Rank Fusion), and a LangGraph workflow with multi-LLM failover across 4 cloud providers on Google Cloud Run.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Multi-Asset AI & Cloud*  
*Dec 2025 – Dec 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Built a zero-cost serverless multi-asset research bot (Stocks, Gold, Forex, BTC, Altcoins) on GCP Cloud Run, Cloud Scheduler, and Firestore with deterministic financial/risk math (Wilder's RSI, log-return volatility, RVOL, 1–2% position sizing) and multi-provider free-tier LLM failover (`Groq`, `Cerebras`, `Mistral`, `OpenRouter`).
- Designed a shared multi-tier Firestore caching layer for rate-limited APIs (FRED `DFII10`/`DTWEXBGS` 24h at 2 req/day system-wide, CoinGecko FDV/Supply and DefiLlama TVL 6h, Finnhub news 2h, market snapshots 15m).
- Resolved production serverless and data bugs (Cloud Run cron CPU-freeze dropping async LINE pushes, UTC/ICT timezone deduplication drift, Firestore reserved-ID cache failures, `yfinance` 100x dividend yield mis-scaling, multi-stock digest crashes) with 64 automated tests passing.

---

## Education
**Chulalongkorn University**, Bangkok, Thailand  
*Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  

---

## Additional Credentials & Languages
- **Languages:** Thai (Native), English (TOEIC: 580)
- **Extracurricular & Leadership:** Freelance Musician / Band Performer (Paid live performances, team coordination and stage presence)
