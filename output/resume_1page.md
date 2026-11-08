# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/Kwankhao_WebCVPort)

---

## Professional Summary
AI Engineer with hands-on experience developing computer vision systems, LLM applications, and cloud-based AI services. Experienced in CPU-optimized inference, hybrid RAG, and AI automation for operational efficiency and cost optimization.

---

## Technical Skills
- **Programming & Core:** Python, SQL, Bash, MATLAB, Pandas, NumPy
- **AI/ML & Computer Vision:** PyTorch, OpenCV, OpenVINO (FP16), ONNX Runtime, PicoDet-S, LibreDFINE, YOLOv11/v8, InsightFace (ArcFace), MobileNetV2/V3/V4, CTC OCR, Planar Homography (BEV)
- **GenAI, LLMs & Retrieval:** Hybrid RAG, LangGraph, Pinecone Serverless, Dense Embeddings, BM25, Reciprocal Rank Fusion (RRF), Multi-LLM Routers, Function Calling / JSON Mode
- **Backend & Cloud Infrastructure:** FastAPI, Docker, Google Cloud Run, Cloud Firestore, BigQuery, GCP Secret Manager, Cloud Build, MySQL (SSH Tunneling), Playwright, Pydantic, Regex

---

## Work Experience

### **Yourhome Platform** | AI Engineer  
*Bangkok, Thailand* • *Mar 2026 – Aug 2026*
- **StaffLenz AI — Real-Time Edge Vision Platform (PoC):** Developed and benchmarked an edge-to-cloud vision pipeline combining YOLOv11-Pose, ArcFace (512D), and OpenVINO FP16; achieved 60+ FPS on edge CPUs with sub-50ms inference latency, demonstrating potential to avoid an estimated $750–$1,260/month in cloud GPU costs at a 100-camera scale.
- **Biometric Stability, Spatial Analytics & Attendance:** Developed an 8-profile multi-angle face enrollment system (Yaw/Pitch/Roll filtering) to minimize identity mismatches alongside polygon desk zoning; prototyped automated attendance tracking for a 100-employee requirement, projected to save ~34 minutes of manual HR check-in daily.
- **Voice Query Ingestion Pipeline:** Built asynchronous real estate query pipeline utilizing Groq Whisper-large-v3 (<1s Thai STT) and Llama 3.3 70B JSON mode, mapping unstructured speech into 25+ database filters with ~2–3s end-to-end cloud latency and replacing manual form filtering.
- **Automated QA & Logic Auditing Framework:** Developed Playwright & Python automated QA framework auditing pre-production MySQL database records via secure SSH tunneling across ~1,000 Feng Shui compatibility scoring test cases, compressing QA cycle time from 3 hours to ~30 minutes.

### **Sky Visual Imaging Venture (SKYVIV)** | AI & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- **Aerial CV & Geospatial Modeling:** Trained YOLO and OpenCV crack detection models on aerial drone imagery; built Random Forest and Gradient Boosting regression models in MATLAB for agricultural crop-yield prediction and NDVI analysis.

---

## Selected Engineering Projects

### **Thai & Lao License Plate Recognition & Traffic Analytics** | *Applied Computer Vision*  
*Sep 2025 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/Thai-License-Plate-Recognition-API-old)
- Engineered modular multi-stage LPR pipeline using commercially permissive models (PicoDet-S [Apache-2.0], LibreDFINE [MIT], MobileNetV4, CTC OCR) exported to ONNX (Opset 18), avoiding copyleft AGPL licensing constraints.
- Resolved train-serve distribution shift via input resolution parity and ambient median padding (+5.8% accuracy); achieved ~200ms full-pipeline CPU inference (<95ms per component) within the 500ms checkpoint time budget.
- Evaluated across 2,300+ combined Thai & Lao validation crops, achieving 99.42% character recall, 98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus); prototyped a 4-point homography lane-straddling detection engine.

### **Thai Legal Advisory Assistant (RagLaw)** | *Personal Project • Hybrid RAG & LLMs*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Indexed 660,000+ legal text vectors on Pinecone Serverless with hierarchical chunking; engineered Statutory Query Transformation resolving colloquial queries into formal articles prior to hybrid dense-BM25 retrieval (RRF).
- Implemented a LangGraph-based workflow with doc grading and multi-LLM failover routing across 4 cloud providers on GCP Cloud Run.

### **Multi-Agent Financial Research Assistant** | *Personal Project • Autonomous Agents*  
*Dec 2025 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Built multi-agent equity analysis system (Fundamental, Technical, News, Risk Reviewer) decoupling quantitative formulas into deterministic Pandas calculations to reduce mathematical errors from LLM-generated outputs; deployed on Cloud Run with Firestore.

---

## Education & Credentials
**Chulalongkorn University** | *Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  
- **Coursework & Credentials:** AI for Engineers, Geospatial Data Science, Numerical Methods • TOEIC: 580 • Thai (Native)
