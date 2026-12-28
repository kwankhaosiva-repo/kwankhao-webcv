# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
AI Engineer experienced in designing and shipping computer vision pipelines, RAG applications, and backend AI services in Python. Focused on solving real operational constraints across edge CPUs and Google Cloud, from model selection and architecture design to automated validation.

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
- Designed an edge-to-cloud workplace monitoring PoC for a 100-camera requirement, moving pose and face recognition (YOLO, ArcFace, OpenVINO) onto local CPUs to avoid cloud GPU costs; validated on 2 live cameras and 10 subjects using 8-angle enrollment.
- Solved slow local speech recognition by moving Thai/English voice search to a cloud FastAPI service (Groq Whisper, Llama 3.3, Gemini fallback), mapping spoken queries into 42 structured search fields in ~2–3s.
- Standardized unstructured real estate listings across 5 Firestore databases using 3 Cloud Run services, pairing Gemini Vision (room color, style, and cover-photo ranking) with deterministic fallback rules and image deduplication so the pipeline stayed reliable when AI calls failed.
- Replaced slow manual regression testing with an automated Python API and MySQL audit suite covering 3 API versions (846–876 test calls) against local scoring rules, cutting validation time from 1–4 hours to 15–30 minutes.

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.
- Trained Random Forest and Gradient Boosting regression models in MATLAB to predict agricultural crop yield from multispectral and geospatial data.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- Developed a Thai and Lao license plate recognition system in PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy across validation benchmarks.
- Exported Lao recognition models to ONNX for integration into existing transportation software, and rebuilt the Thai pipeline on commercially permissive models to run at ~200ms per plate on standard CPUs.
- Developing a highway camera module to detect vehicles crossing or straddling lane markings.
- Architected a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to ingest binary 3D LiDAR streams from SICK TEMS hardware and forward JSON telemetry to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), keeping storage compact (~20–50 KB/vehicle) with SQLite WAL and automated purging for GPU-less VMware hosts.

---

## Selected Engineering Projects

### **TeleBI: Local AI Business Intelligence Assistant** | *Personal Project (Demo) • Dec 2026 – Present*  
- Designed a 100% local AI BI studio (FastAPI, React, DuckDB, Ollama Qwen3 14B) so organizations can query 200K+ Weigh-In-Motion records in Thai or English without sending data off-premise, adding read-only SQL validation, 23 standard report templates, and fast SQL-based dashboard filters.

### **Thai Legal Advisory Assistant** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Built a multi-channel Thai legal RAG chatbot (Web, LINE, Discord, CLI) indexing 660,000+ statutory vectors on Pinecone within free-tier limits, combining colloquial query rewriting and hybrid search (dense vectors + Thai BM25) to reduce wrong citations.
- Added a LangGraph workflow with multi-provider LLM failover across 4 providers, weekly Royal Gazette ingestion, and Cloud Run deployment to keep responses grounded and available under rate limits.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Multi-Asset AI & Cloud*  
*Dec 2025 – Dec 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Engineered a serverless multi-asset research bot (Stocks, Gold, Forex, Crypto) on Cloud Run and Firestore that runs all technical indicators and 1–2% risk sizing in Python/Pandas before LLM interpretation, using shared API caching (2 macro calls/day) and 8-provider failover; verified with 65 automated tests.

---

## Education & Credentials
**Chulalongkorn University** | *Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  
- **TOEIC:** 580 • **Languages:** Thai (Native)
