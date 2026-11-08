# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/Kwankhao_WebCVPort)

---

## Professional Summary
AI Engineer with hands-on experience developing computer vision systems, LLM applications, and cloud-based AI services. Experienced in CPU-optimized inference, hybrid RAG, and AI automation for operational efficiency and cost optimization. Proven track record deploying hardware-accelerated edge inference (OpenVINO, ONNX, PicoDet-S, LibreDFINE, ArcFace) achieving 60+ FPS on consumer CPUs, building high-accuracy retrieval systems (Pinecone, BM25, LangGraph) across 660K+ vectors, and engineering resilient cloud services on Google Cloud Run and BigQuery.

---

## Technical Skills
- **Programming & Core:** Python, SQL, Bash, MATLAB, Pandas, NumPy
- **AI/ML & Computer Vision:** PyTorch, OpenCV, OpenVINO (FP16), ONNX Runtime, PicoDet-S, LibreDFINE, YOLOv11/v8, InsightFace (ArcFace 512D), MobileNetV2/V3/V4, ResNet18, CTC OCR, Planar Homography (BEV)
- **GenAI, LLMs & Retrieval:** Hybrid RAG, LangChain, LangGraph, Multi-Agent Orchestration, Pinecone Serverless, Dense Embeddings, BM25, Reciprocal Rank Fusion (RRF), Multi-Provider LLM Routers, Function Calling / JSON Mode
- **Backend & Cloud Infrastructure:** FastAPI, Uvicorn, Docker, Google Cloud Run, Cloud Firestore, Google BigQuery, GCP Secret Manager, Cloud Build, MySQL (SSH Tunneling), Playwright, FFmpeg, Pydantic, Regex, REST APIs, Git

---

## Work Experience

### **Yourhome Platform** | AI Engineer  
*Bangkok, Thailand* • *Mar 2026 – Aug 2026*
- **Edge Vision & Biometric Platform (StaffLenz AI — PoC):** Developed and benchmarked an edge-to-cloud vision pipeline combining multi-stream RTSP cameras, YOLOv11-Pose (17 keypoints), and ArcFace (512D embeddings) compiled via Intel OpenVINO FP16, delivering real-time pose tracking and identity matching at 60+ FPS on edge CPUs with sub-50ms inference latency — demonstrating potential to avoid an estimated \$750–\$1,260/month in cloud GPU costs at a 100-camera scale by executing entirely on CPU/NPU edge hardware.
- **Biometric Stability, Spatial Analytics & Attendance:** Developed an 8-profile multi-angle face enrollment system and cosine similarity indexing with head-pose angle filtering (Yaw/Pitch/Roll) validated across 10 subjects to minimize identity mismatches, alongside ray-casting point-in-polygon desk zoning; prototyped automated attendance tracking for a 100-employee requirement, projected to save ~34 minutes of manual HR check-in cycles daily.
- **Voice-to-Parameter Ingestion Pipeline:** Built asynchronous real estate query pipeline utilizing in-memory FFmpeg stream transcoding, Groq Whisper-large-v3 (<1s Thai STT), and dual-LLM extraction (Groq Llama 3.3 70B JSON mode <0.5s with Gemini 2.5 Flash fallback), mapping unstructured speech into 25+ database filters with ~2–3s end-to-end cloud latency and replacing manual form filtering.
- **Automated QA & Multi-Source ETL:** Developed automated verification framework using Playwright, regex pattern validation, and secure SSH tunneling to audit production Feng Shui/numerology compatibility scoring against Python reference math across ~1,000 test cases, compressing QA cycle time from ~3 hours of manual validation to ~30 minutes (6× faster); automated multi-channel real estate ingestion pipelines with TLS emulation and Gemini multimodal room style classification.

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- **Computer Vision Infrastructure Inspection:** Trained and evaluated YOLO and OpenCV object detection models on high-resolution aerial drone imagery for automated structural crack and defect detection.
- **Geospatial Predictive Modeling:** Developed Random Forest and Gradient Boosting regression models in MATLAB for agricultural crop-yield forecasting and NDVI vegetation index analysis across multi-temporal satellite datasets.

---

## Selected Engineering Projects

### **Thai & Lao License Plate Recognition & Traffic Analytics** | *Applied Computer Vision*  
*Sep 2025 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/Thai-License-Plate-Recognition-API-old)
- Designed modular multi-stage LPR pipeline using 100% commercially permissive architectures (PicoDet-S [Apache-2.0], LibreDFINE-Nano [MIT], MobileNetV4, CTC OCR) exported to ONNX (Opset 18) to avoid copyleft AGPL licensing constraints inherent in standard YOLO models.
- Resolved train-serve distribution shift by standardizing preprocessing contracts (dynamic ambient median background padding and native stretch resolution parity), improving provincial classification accuracy by +5.8% and stabilizing CPU inference at ~75–95ms for detection stages (~200ms full-pipeline).
- Evaluated across 2,300+ combined validation crops (77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus).
- Prototyped a highway lane straddling detection engine (`lane_engine.py`) utilizing 4-point planar corridor calibration ($3.5\text{m} \times 35\text{m}$) and shadow-immune cab/wheel baseline geometry; projected vehicle footprints onto a top-down Bird's Eye View (BEV) radar plane to evaluate lane boundary crossings.
- Implemented high-throughput asynchronous persistence streaming plate crops and detection metadata to Cloud Firestore and BigQuery without blocking the real-time inference loop.

### **Thai Legal Advisory Assistant (RagLaw)** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Built production-ready Thai legal RAG system indexing 660,000+ legal text vectors (Supreme Court precedent rulings, Civil/Commercial Code, Criminal Code) on Pinecone Serverless.
- Engineered custom hierarchical legal chunker (`thai_law_splitter`) using regex patterns to parse and preserve statutory section, paragraph, and subsection boundaries with automatic metadata injection.
- Developed automated Statutory Query Transformation converting informal colloquial speech (slang, ambiguous scenarios) into structured legal search queries and formal statutory articles, bridging semantic search gaps.
- Designed hybrid search combining dense multilingual embeddings and sparse BM25, re-ranked via Reciprocal Rank Fusion (RRF) with doc grading to eliminate hallucinations; implemented a LangGraph-based workflow with multi-LLM failover routing across 4 cloud providers on Google Cloud Run.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Autonomous Agents*  
*Dec 2025 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Architected multi-agent equity analysis workflow coordinating specialized agents (Fundamental Valuation, Technical Analysis, News Sentiment, and Risk Reviewer Gatekeeper).
- Decoupled quantitative calculations from LLM inference by enforcing deterministic Pandas computation for all financial indicators (EMA, RSI, MACD, historical volatility) to reduce mathematical errors from LLM-generated outputs.
- Implemented resilient multi-provider LLM failover router with automatic retry, payload forwarding, and token cost optimization; deployed containerized service on GCP Cloud Run with Cloud Firestore caching.

---

## Education
**Chulalongkorn University**, Bangkok, Thailand  
*Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  
- **Relevant Coursework:** Artificial Intelligence for Engineers, Geospatial Data Science and Analysis, Numerical Methods, Spatial Database Systems

---

## Additional Credentials & Languages
- **Languages:** Thai (Native), English (TOEIC: 580)
- **Extracurricular & Leadership:** Freelance Musician / Band Performer (Paid live performances, team coordination and stage presence)
