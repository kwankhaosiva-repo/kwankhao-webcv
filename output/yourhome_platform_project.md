# Yourhome Platform — AI Engineer Work Experience Knowledge Base

> **Role:** AI Engineer (Full-Time)  
> **Period:** Mar 2026 – Aug 2026 (`Bangkok, Thailand`)  
> **Scope:** Edge Computer Vision (PoC), Voice-to-Search Pipeline, Real Estate Scoring, Automated QA & Data Validation

---

## 1. Key Systems & Verified Tech Stack
1. **StaffLenz AI (Real-Time Edge Vision PoC)**
   - **Tech Stack:** Python, FastAPI, YOLOv11-Pose (17 keypoints), InsightFace (ArcFace 512D), Intel OpenVINO (FP16), OpenCV, ByteTrack, Ray-Casting Polygon Desk Zoning, SSE, Docker.
   - **Verified Results:** 60+ FPS and sub-50ms inference latency on edge CPUs; projected cloud GPU savings of $750–$1,260/month at a 100-camera scale; 8-profile multi-angle face enrollment with Yaw/Pitch/Roll filtering; attendance tracking prototyped for a 100-employee requirement (~34 minutes of manual HR check-in saved daily).
2. **Voice-Based Database Search (`PainpointToday_STT`)**
   - **Tech Stack:** Python, FastAPI, FFmpeg, Groq Whisper-large-v3 (<1s Thai STT), Llama 3.3 70B JSON mode / Gemini fallback, Pydantic, PyThaiNLP, RapidFuzz.
   - **Verified Results:** Maps unstructured Thai speech into 25+ database filter parameters with ~2–3s end-to-end cloud latency.
3. **Automated Testing & Data Validation (`Yourhome_BotTester`)**
   - **Tech Stack:** Python, Playwright, PyMySQL, SSHTunnel, GCP Secret Manager, Postman Collections, Google Sheets API (`gspread`), Regex.
   - **Verified Results:** Audits MySQL records against reference math across ~1,000 test cases, reducing the QA validation cycle from 3 hours to 30 minutes (6x faster).
4. **Property Scoring & Multi-Source Scraping**
   - **Tech Stack:** Python, Playwright, Gemini VLM, OpenCV (K-Means color clustering), OSRM / Google Maps / Longdo Maps APIs, MySQL, Cloud Firestore.
   - **Verified Results:** Multi-factor real estate scoring (transit walking distances, amenity density, price/sqm baselines) with MySQL-to-Firestore sync.
