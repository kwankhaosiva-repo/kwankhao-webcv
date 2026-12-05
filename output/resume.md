# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
AI Engineer with experience developing computer vision systems, Generative AI applications, and cloud-based AI services. Skilled in optimizing AI model inference, building RAG systems, and automating workflows across edge and cloud environments, with a focus on performance and operational efficiency. Proven track record deploying hardware-accelerated edge inference (OpenVINO, ONNX, PicoDet-S, LibreDFINE, ArcFace) achieving 60+ FPS on consumer CPUs, building high-accuracy retrieval systems (Pinecone, BM25, LangGraph) across 660K+ vectors, and engineering resilient cloud services on Google Cloud Run and BigQuery.

---

## Technical Skills
- **Programming & Data:** Python, SQL, Pandas, NumPy, MATLAB
- **AI & Computer Vision:** PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime
- **GenAI & Retrieval:** LLM Applications, RAG, LangGraph, Embeddings, BM25, Pinecone
- **Backend & Cloud:** FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, BigQuery, Firestore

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
- **Computer Vision Infrastructure Inspection & LiDAR:** Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.
- **Geospatial Predictive Modeling:** Developed Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- **SICK TEMS 3D LiDAR Ingestion & Mesh Reconstruction:** Architected a local Windows Background Service and WPF Desktop Application (AI-assisted `.NET 8`/C# and Python) parsing binary LiDAR point clouds from internal SICK TEMS ports, performing direct scanline 3D mesh reconstruction, and forwarding non-blocking JSON payloads to production weighing, speed, lane-straddling, axle-spacing, classification, and LPR systems.
- **Edge Storage, SQLite WAL & VMware Validation:** Optimized CPU and disk usage on GPU-less VMware edge hosts by persisting compact `.data` files (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand `.glb`/JSON generation; validated standalone `.exe` binaries (`TemsLidar.Service.exe`, `TemsLidar.Desktop.exe`) prior to production handoff.
- Engineered a 2-stage plate localization and rectification workflow (PicoDet-S rectangular plate detection followed by MobileNetV3 4-corner keypoint regression for perspective transform) and explicit Thai/Lao routing using commercially permissive models (Apache-2.0/MIT/BSD-3) exported to ONNX (Opset 18), avoiding AGPL copyleft licensing constraints.
- Exported production Lao LPR recognition models to ONNX for integration into existing transport-sector software for Department of Land Transport operations, and standardized a commercially permissive Thai pipeline on PicoDet-S at ~200ms per plate on CPU (<=200ms latency target).
- Evaluated across 2,300+ combined validation crops (77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus).
- Developing a highway lane-straddling detection engine (`lane_engine.py`) for production deployment utilizing 4-point planar corridor calibration ($3.5\text{m} \times 35\text{m}$) and shadow-immune cab/wheel baseline geometry on a top-down Bird's Eye View (BEV) radar plane.
- Implemented high-throughput asynchronous persistence streaming plate crops and detection metadata to Cloud Firestore and BigQuery without blocking the real-time inference loop.

---

## Selected Engineering Projects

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

---

## Additional Credentials & Languages
- **Languages:** Thai (Native), English (TOEIC: 580)
- **Extracurricular & Leadership:** Freelance Musician / Band Performer (Paid live performances, team coordination and stage presence)
