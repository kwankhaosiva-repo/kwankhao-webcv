# AI Engineer Resume & WebCV Deliverables

This directory contains the canonical resume, Microsoft Word (.docx) document, interactive HTML WebCV, and regeneration scripts for **Kwankhao Sivasomboon** (AI Engineer).

All achievements, model architectures, metrics, and technical stacks are strictly verified against actual project codebases, benchmarks, and technical documentation.

---

## Deliverables Summary

| File | Type | Description |
|---|---|---|
| [`resume.md`](./resume.md) | **Markdown** | **Canonical Source of Truth (Comprehensive 2-Page AI Engineer)**. ATS-friendly, categorized skills, verified quantifiable metrics following `[Action Verb] + [Technical What] + [Impact] + [Tech Used]`. |
| [`resume.docx`](./resume.docx) | **Microsoft Word** | Polished, ATS-friendly Word document (Comprehensive 2-page AI Engineer) with 0.6-inch margins, Calibri typography, XML paragraph bottom borders, tab-aligned dates, and `keep_with_next` orphan prevention. |
| [`resume_1page.md`](./resume_1page.md) | **Markdown** | **Condensed Source of Truth (Single-Page AI Engineer)**. Ultra-tight single-page markdown resume. |
| [`resume_1page.docx`](./resume_1page.docx) | **Microsoft Word** | Polished, single-page Word document (AI Engineer) with 0.40-inch margins, 8.8pt body font, 100% stable 1-page fit. |
| [`resume_data.md`](./resume_data.md) | **Markdown** | **Data Analyst / Applied Data Scientist (Single-Page)**. Tailored for Data Analyst, Business Analyst, and Applied Data Science roles highlighting SQL, BigQuery, regression modeling, and spatial analytics. |
| [`resume_data.docx`](./resume_data.docx) | **Microsoft Word** | Polished, single-page Word document (Data Analyst / Data Specialist) with 0.40-inch margins, 8.8pt body font, 100% stable 1-page fit. |
| [`webcv.html`](./webcv.html) | **HTML / WebCV** | Self-contained, responsive WebCV built in the **Executive Engineering Workbench** aesthetic. Includes Carbon Dark & Swiss Paper Light theme toggles, verified stat metrics, collapsible accordion sections, benchmark tables, and architecture flowcharts. |
| [`generate_resume_docx.py`](./generate_resume_docx.py) | **Python Script** | Script utilizing `python-docx` to regenerate all Word resumes (`resume.docx`, `resume_1page.docx`, and `resume_data.docx`) and synchronize to `assets/`. |

---

## How to Regenerate Deliverables

### 1. Regenerate `resume.docx`
Ensure dependencies are installed:
```bash
pip install python-docx==1.2.0
```
Run the generator:
```bash
python3 output/generate_resume_docx.py
```

### 2. View or Test `webcv.html` Locally
You can open `output/webcv.html` directly in any web browser, or serve it via Python:
```bash
python3 -m http.server 8000 --directory output
```
Then navigate to `http://localhost:8000/webcv.html`.

---

## Verified Evidence & Source Verification

All claims in these deliverables are grounded in primary sources:
1. **Thai & Lao License Plate Recognition API**: PicoDet-S / D-FINE, 4-point perspective warp, MobileNetV3 / ResNet18, CTC OCR fallback, ONNX Opset 18 (<95ms CPU inference), 1,872 plate evaluation (81.80% recall, 92.47% province accuracy), GCP Cloud Run.
2. **Thai Legal Advisory Assistant (RagLaw)**: 660K+ vectors indexed in Pinecone Serverless, `thai_law_splitter` hierarchical regex chunker, Dense + BM25 hybrid search via Reciprocal Rank Fusion (RRF), multi-LLM failover router across 4 providers.
3. **Multi-Agent Financial Research Assistant (SM_Stock_AIAgent)**: LangGraph 4-agent workflow (Fundamental, Technical, News, Reviewer), deterministic Pandas indicator computation preventing LLM math hallucinations, 8-provider LLM failover router, Cloud Run + Firestore.
4. **StaffLenz AI (Worker Analytics & Edge Vision)**: Multi-camera RTSP streaming, YOLOv11-Pose (17 keypoints), InsightFace (512D ArcFace) quantized with Intel OpenVINO 2025 FP16 (60+ FPS on edge CPU, <50ms latency), 8-profile multi-angle face enrollment (cosine threshold 0.35–0.40), dynamic ray-casting polygon desk zoning, Docker PyTorch CPU image reduction (2.5 GB to ~150 MB).
5. **Speech-to-Text & Ingestion Pipeline**: In-memory FFmpeg stream transcode, Groq Whisper-large-v3 (<1s Thai STT), dual-LLM extraction (Groq Llama 3.3 70B JSON mode <0.5s + Gemini 2.5 Flash fallback), `difflib` hierarchical fuzzy location normalizer.
6. **Automated QA & Fuzzing (BotTester)**: Multi-agent testing for Flutter Web & backend REST APIs using Playwright, Gemini Vision semantic coordinate estimation, and secure SSH tunneling to MySQL.
7. **Sky Visual Imaging Venture (SKYVIV)**: Aerial drone YOLO crack detection & MATLAB Random Forest/Gradient Boosting crop-yield regression from satellite NDVI data.
8. **Education**: Chulalongkorn University, B.Eng. in Survey Engineering (2021–2025). Coursework: AI for Engineers, Geospatial Data Science.
