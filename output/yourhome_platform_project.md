# Yourhome Platform - AI Engineer Work Experience Knowledge Base

> **Role:** AI Engineer (Full-Time)  
> **Period:** Mar 2026 - Aug 2026 (`Bangkok, Thailand`)  
> **Source Repos:** `PainpointToday/Yourhome_MonitorWorkerActivity`, `PainpointToday_STT`, `Yourhome_BotTester`, `Yourhome_WalkingDistance`

---

## 1. StaffLenz AI: Edge Workplace Activity & Face Recognition (PoC)
- **Goal & Constraint:** PoC and architecture blueprint for a 100-camera / 100-employee requirement where streaming 100 raw video feeds to Cloud GPUs was cost-prohibitive.
- **Architecture Flow:**
  ```text
  Local USB Webcam / 1080p RTSP -> Drop-oldest background frame buffer
    -> YOLOv11-Pose (17 keypoints) + ByteTrack (60-frame buffer) + EMA smoothing
    -> InsightFace ArcFace (512D, buffalo_l) compiled to OpenVINO FP16 on Edge CPU
    -> Head-pose filtering (Yaw/Pitch/Roll) + Cosine Similarity (0.35-0.40 threshold) vs 8-profile gallery
    -> Ray-Casting Point-in-Polygon desk zoning -> SSE JSON telemetry -> Cloud Run Dashboard + Firestore
  ```
- **Challenges & Trade-offs:**
  - *dlib 128D vs ArcFace 512D:* High ceiling camera tilt caused facial distortion that broke `dlib` Euclidean distance. Switched to ArcFace (Additive Angular Margin Loss, 512D) plus an 8-angle enrollment gallery per person (validated on 10 subjects).
  - *RTSP lag & CPU saturation:* Running Face ID on every frame saturated CPU. Added ByteTrack to carry identity across frames, EMA smoothing to reduce flicker, and a drop-oldest RTSP buffer thread.
  - *Scaling answer (for interviews):* Distributed edge nodes (Mini-PC / Intel Core Ultra per 4-8 cameras) sending JSON events only (MQTT/HTTPS) instead of raw video.
- **Tech Stack:** Python 3.11, FastAPI, Uvicorn, Ultralytics YOLOv11-Pose, InsightFace (ArcFace `buffalo_l`), OpenCV, ByteTrack, ONNX Runtime, Intel OpenVINO 2025 (FP16), SSE, Ngrok, Docker, Google Cloud Run, Firestore.
- **Verified Results:** 60+ FPS and sub-50ms inference latency on edge CPUs; projected cloud GPU savings of $750-$1,260/month at 100-camera scale; attendance prototype projected to save ~34 min/day of manual HR check-in.

## 2. Thai Speech-to-Search Voice Ingestion (`PainpointToday_STT`)
- **Architecture Flow:**
  ```text
  Audio/Text Input -> FFmpeg in-memory remux/transcode (ADTS->M4A or 16kHz mono WAV)
    -> Groq Whisper-large-v3 (<1s Thai STT) + silence/filler hallucination stripping
    -> Local preset shortcut matcher -> LLM Orchestrator (Primary: Groq Llama 3.3 70B JSON mode <0.5s; Fallback: Gemini 2.5 Flash)
    -> Hierarchical Fuzzy Normalizer (difflib.SequenceMatcher: Province -> District -> Road -> BTS/MRT -> University -> Condo/House master CSVs + lat/lng)
    -> Pydantic v2 models (CustomerInfo / PropertySearchInfo: 25 physical fields) -> Fire-and-forget Firestore logger
  ```
- **Key Engineering Choices:** Lazy initialization keeps FastAPI startup under 1 second for Cloud Run; HTTPX keep-alive pooling for Gemini fallback; asks polite Thai follow-up questions when customer profiles are incomplete.
- **Tech Stack:** Python 3.10+, FastAPI, Uvicorn, Pydantic v2, Groq (Whisper-large-v3 + Llama 3.3 70B), Gemini 2.5 Flash, HTTPX, FFmpeg, Cloud Firestore, Jinja2.
- **Verified Results:** Maps unstructured Thai speech into 25+ database filter parameters with ~2-3s end-to-end cloud latency.
- **Key Files:** `api/v1_router.py`, `src/audio_prepare.py`, `src/stt_service.py`, `src/llms_service.py`, `src/location_normalizer.py`, `src/models.py`.

## 3. Automated Testing & Data Validation (`Yourhome_BotTester`)
- **Architecture Flow:**
  ```text
  Google Sheets Backlog ("Internal Testing") -> orchestrator_agent.py
    |-- UI Path: test_agent.py (Playwright on Flutter Web: Semantics Tree dump + popup clearing + Gemini Vision x/y click fallback)
    |-- API Path: api_fuzz_tester.py (matrix permutations: price, rental, score, distance sorting/pagination)
    |-- DB Path: database_agent.py (Paramiko SSH tunnel via GCP Secret Manager PEM -> MySQL your_home_preprod:3306)
    -> score_calculator.py (local Python Feng Shui / Numerology reference math)
    -> Compare API vs DB vs Local math -> Write Test Passed/Failed + evidence back to Google Sheets
  ```
- **Challenges Solved:** Flutter Web renders on canvas without standard DOM selectors; solved by activating the accessibility placeholder and dumping the Semantics Tree plus Gemini Vision coordinate estimation when text matching fails.
- **Tech Stack:** Python, Playwright, PyMySQL, Paramiko / SSHTunnel, GCP Secret Manager, Gemini 3.1 Flash Lite, Postman Collections, Google Sheets API (`gspread`), Regex.
- **Verified Results:** Audits ~1,000 test cases against MySQL and reference math, cutting QA validation time from ~3 hours to ~30 minutes (6x faster).
- **Key Files:** `src/orchestrator_agent.py`, `src/test_agent.py`, `src/autonomous_tester.py`, `src/api_fuzz_tester.py`, `src/score_calculator.py`, `src/database_agent.py`, `src/sheet_agent.py`.

## 4. Property Scoring & Geospatial Engine (`Yourhome_WalkingDistance`)
- **Architecture Flow:** FastAPI / batch jobs -> `async_request_queue.py` (serial rate-limit queues) -> Longdo Map API (real walking route vs Haversine) + DB Service (SSH MySQL / Firestore) + Gemini Flash TH/EN translation -> 5 deterministic scoring engines -> Composite Score (0-100).
- **Scoring Breakdown (5 Components):**
  - *Location (0-100):* Nearest BTS/MRT/Bus (fallback: university) minus sinuosity/detour penalty (`actual_route / haversine`: 1.0-1.25 = 0, 1.26-1.6 = -15, >1.6 = -30; halved for gated communities).
  - *Spec (0-100):* Photo count completeness + common facilities + room amenities vs peer group.
  - *Value (0-100):* Price/sq.m. vs district peer median (7 discrete bands).
  - *Google Rating (0-100):* Nearby POI reviews weighted by lifestyle mode (General, Health, Book, Chill, Shopping).
  - *Composite (0-100):* Weighted sum handling partial metrics.
- **Tech Stack:** Python 3.10+, FastAPI, Longdo Map API, Gemini 1.5 Flash, MySQL (Paramiko SSH), Cloud Firestore, Pandas, NumPy.
- **Key Files:** `src/app.py`, `src/services/async_request_queue.py`, `src/services/longdo_service.py`, `src/skills/location_longdo_walking.py`, `src/skills/detour_penalty.py`, `src/skills/composite_property_score.py`.
