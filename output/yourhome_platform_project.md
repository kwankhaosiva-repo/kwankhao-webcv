# Yourhome Platform - AI Engineer Work Experience Knowledge Base & Interview Key

> **Role:** AI Engineer (Full-Time)  
> **Period:** Mar 2026 - Aug 2026 (`Bangkok, Thailand`)  
> **Verified Source Repos:**
> 1. `PainpointToday/Yourhome_MonitorWorkerActivity` (`FOR_RESUME.md` — StaffLenz AI)
> 2. `PainpointToday/PainpointToday_STT` (`README.md` — Thai/EN Voice-to-Search Pipeline)
> 3. `PainpointToday/Yourhome_BotTester` (`for_resume.md` — QA Automation & Two-Phase API Fuzzing)
> 4. `PainpointToday/Yourhome_AnalysisDB` (`resume_project_summary.md` — First-Party Behavioral Analytics & BI)
> 5. `PainpointToday/PainpointToday_AgentScraping` (`README.md` — Multi-Source Real Estate ETL & Visual AI Enrichment)
> 6. `PainpointToday/Yourhome_SEO` (`for resume .md` — Dynamic SEO & Multilingual Sitemap Microservice)
> 7. `PainpointToday/Yourhome_WalkingDistance` (Property Scoring & Walking Distance Engine)

> **Safe Framing Reminder (Interviews & Resume):** Never describe data ingestion as "scraping behind paywalls" or "bypassing member logins". Use accurate engineering terms: *Multi-Source Real Estate ETL & Visual AI Enrichment*, *First-Party Production Behavioral Analytics*, and *Authorized Preprod QA Auditing*. Never quote unverified benchmarks (e.g., 60+ FPS or 80%+ cost savings on StaffLenz AI, `<50ms` or `50k+ URLs` on SEO) where no committed benchmark log exists.

---

## 1. StaffLenz AI: Edge-to-Cloud Workplace Activity & Face Recognition (`Yourhome_MonitorWorkerActivity`)

### Scope & Verified Facts
- **PoC & Architecture Blueprint** targeting **100 CCTV cameras / 100 workers**; validated end-to-end across **2 live cameras (USB webcam + RTSP IP camera)** and **10 subjects (8 reference photos/person: frontal, ±30° side, tilt down)**.
- **Architecture Flow:**
  ```text
  USB / RTSP Camera -> WebcamStream thread (CAP_PROP_BUFFERSIZE=1, FFmpeg nobuffer/low_delay, 30-frame flush)
    -> AIWorker thread (optional motion_detector -> YOLO_FRAME_SKIP=3)
    -> YOLOv11n-Pose (Intel OpenVINO FP16 IR, imgsz=640, 17 keypoints; PyTorch fallback)
    -> Smart Ghost Filter (>=1 keypoint conf > 0.15) -> supervision.ByteTrack (frame_rate=30, track_buffer=60)
    -> EMA Box Smoothing (alpha=0.65, hold=0.85s) -> MJPEG /video_feed/{id} (12 FPS, q=55, w=960)
    -> Async Face ID: ThreadPoolExecutor(4) -> InsightFace buffalo_l (ArcFace 512D / ONNX Runtime)
         quality gates (det>=0.25, px>=22, yaw<=0.50), dedupe (0.97), adaptive cosine (0.35-0.36 base, 0.04 margin)
    -> zone_analyzer.py (supervision.PolygonZone, 3 anchors OR: CENTER/BOTTOM_CENTER/TOP_CENTER)
    -> Zone State Machine (WORKING / IDLE / SLEEPING / WRONG_WORKER / ABSENT)
    -> SSE /api/events + local-first activity_logger (data/activity_logs/) + hourly sync -> Firestore
    -> Edge-to-Cloud Bridge: scripts/start_ngrok_sync.py -> Firestore + Cloud Run (stafflenz-monitor, 2 vCPU, 2Gi)
  ```
- **Tech Stack:** Python 3.11, FastAPI, Uvicorn, Jinja2, Vanilla JS + HTML5 Canvas + SSE, Ultralytics YOLOv11n-Pose, Intel OpenVINO (`quantize: 16`), InsightFace `buffalo_l` (ArcFace 512D), ONNX Runtime, OpenCV, `supervision` (`ByteTrack`, `PolygonZone`), PyTorch CPU wheel (`~150 MB` vs `~2.5 GB` CUDA wheel), Firestore (`monitor-worker-504404` / DB `monitor-worker`), Firebase Admin SDK, PyJWT (`HS256`), Docker, GCP Cloud Build / Cloud Run, Ngrok.
- **Key Files:** `run.py`, `src/app.py` (4,400 lines), `src/config/app_config.py`, `src/skills/{face_identifier,zone_analyzer,motion_detector,firestore_saver,activity_logger,auth_verifier,history_manager,webhook_sender}.py`, `scripts/start_ngrok_sync.py`.
- **Known Gotchas & Tech Debt (Honest Interview Points):**
  - No committed FPS/cost benchmark logs in repo (`YOLO_FRAME_SKIP=3`, `MJPEG_TARGET_FPS=12`); do not claim measured `60+ FPS` or `80%+` savings without measurement.
  - `line_alerter.py` and `yolo_batch_queue.py` exist in `src/skills/` but are not wired into `src/app.py`.
  - Schema drift between `firestore_saver.py` (`hour_logs/.../logs`) and `history_manager.py` (flat `activity_logs`) + missing `base64`/`MAX_INLINE_JPEG_BYTES` import in `firestore_saver.py`.
  - Pre-production security hardening needed: `AUTH_REQUIRED=False`/`ALLOW_DEV_ADMIN=True` defaults, salted SHA-256 -> Argon2/bcrypt, move RTSP passwords to Secret Manager, remove unverified JWT fallback.

---

## 2. Thai/EN Voice-to-Search Ingestion Pipeline (`PainpointToday_STT`)

### Scope & Verified Facts
- **Problem & Evolution:** Evolved from local `faster-whisper` (`small`/`int8`) + disk temp files + 2-call Gemini prototype to a low-latency async FastAPI microservice on Cloud Run (`1 vCPU / 512Mi`, `--cpu-throttling`, prod `min-instances 1`).
- **Architecture Flow (`POST /api/v1/analyze_voice_properties`):**
  ```text
  Audio bytes in RAM (zero disk I/O, reject <8000 bytes)
    -> Deferred Lazy Init Middleware (asyncio.Lock; /healthz skips heavy imports)
    -> audio_prepare.py (FFmpeg pipe:0/pipe:1: remux ADTS .aac -> .m4a -c:a copy, or 16kHz mono .wav)
    -> stt_service.py (AsyncGroq whisper-large-v3, language="th" + hallucination/garbage phrase filter)
    -> location_normalizer.py (normalize_transcript: STT aliases + n-gram 4->1 project fix + token fuzzy)
    -> Shortcut/Preset Scanner (Firestore stt_reference_cache + facility aliases; exact match skips LLM = 0.0s)
    -> llms_service.py (Primary: Groq llama-3.3-70b-versatile JSON mode temp=0.1;
                        Fallback: Gemini 2.5 Flash REST over keep-alive httpx.AsyncClient timeout=15s)
    -> spec_fields.py + models.py (Pydantic v2 PropertySearchInfo: 42 fields)
    -> Layered Disambiguation (explicit prefix -> province -> bkk_admin_areas -> bkk_roads -> transit -> university)
    -> condo_project_matcher.py (upstream /api/public/*-projects, up to 18 query variants -> project/developer IDs)
    -> _finalize_property_search_response() (attach transit lat/lng + TH/EN locale_labels)
  ```
- **Data Stores:** Bundled master CSVs (`data/reference/`, 8 files, 1,937 rows: 811 condo projects, 654 BKK roads, 180 BKK districts/sub-districts, 139 BTS/MRT stations with lat/lng, 62 universities, 60 house projects, 20 major road aliases, 11 spec defs); Firestore `stt_reference_cache` (**reference cache only**, analytics logging removed in `1eb9fc9`); local-only `dataset_logs.csv` when outside Cloud Run.
- **Tech Stack:** Python 3.11, FastAPI, Uvicorn, Pydantic v2, `groq` (`AsyncGroq`), `httpx`, `google-cloud-firestore`, `difflib.SequenceMatcher`, FFmpeg, Docker, GCP Cloud Run (`asia-southeast1`).
- **Key Files:** `web_app.py`, `api/v1_router.py`, `src/{config,service_container,audio_prepare,stt_service,llms_service,models,location_normalizer,bkk_admin_areas,bkk_roads,locale_labels,spec_fields,condo_project_matcher,reference_csv_loader,reference_data_store,reference_data_refresh,firestore_client,data_collector}.py`.
- **Latency & Known Gaps:** User-observed latency `<1s` model stage, `~2-3s` end-to-end on Cloud Run (code instruments `stt_duration`/`llm_extract_duration`/`total_duration`; no committed p50/p95 log in repo). Note: `analyze_text_properties` currently sets `apply_reference_mapping=False`; `GCP_PowerShell.txt` keys should be rotated to Secret Manager; no formal `tests/` suite yet.

---

## 3. QA Automation & Two-Phase API Fuzzing (`Yourhome_BotTester`)

### Scope & Verified Facts
- **Primary Working Path (Track B — Deterministic API Fuzz & Local Score Audit):**
  - Validates **3 compatibility API versions** (`/optional-gender`, `/no-dob`, `/v3`) across **274-284 pruned filter combinations** (budget, listing type, property type/condition, location/distance, target POIs, building/land size, house color, `condo_project_id`) + **8 all-null sort modes** = **282-292 calls/sheet (846-876 API calls per full 3-version run)**.
  - Cross-checks backend responses against preprod MySQL (`your_home_preprod` via EC2 SSH bastion using `pymysql` + `sshtunnel`, credentials from GCP Secret Manager via `gcloud`) — prefetching `property_color_analyses`, batch-checking `university_property_cache` & `station_property_cache` (eliminating N+1 queries), and querying `property_locations` for true house numbers.
  - Re-computes Numerology + Feng Shui compatibility scores locally (`src/score_calculator.py` + `mapping.json`: alphabet mapping, Kua number, door/bed direction, 14-color room/furniture weighted breakdown, tolerance `±0.5`) and exports results in batches of 800 rows to Google Sheets (`gspread`).
  - **Impact:** Cut manual regression effort from **~1-4 hours to ~15-30 minutes per run** (user-observed, ~75-87.5% time saved). Also built `ghost_property_tester.py` to detect search-vs-detail mismatches (`page_NOT_FOUND` tab).
- **Strategic Pivot (Track A — Experimental AI/UI):** Evaluated Gemini `3.1-flash-lite-preview` for Sheet-driven QA planning and Playwright on Flutter Web (activating `flt-semantics-placeholder` Accessibility Tree + Vision click fallback). Because LLM planning hallucinated on numerical edge cases and Flutter canvas UI was brittle, pivoted the core verification path to deterministic Python API + DB assertions.
- **Key Files:** `src/{api_fuzz_tester,score_calculator,database_agent,sheet_agent,ghost_property_tester,compare_api_vs_local_score,api_logic_tester,orchestrator_agent,autonomous_tester,test_agent,test_engine}.py`, `mapping.json`.

---

## 4. First-Party Behavioral Analytics & Executive BI (`Yourhome_AnalysisDB`)

### Scope & Verified Facts
- **Purpose:** Single source of truth for C-level stakeholders consolidating 3+ months (`ANALYTICS_START_DATE=2026-03-25`+) of YourHome user journeys, search intents, demographics, click flows, GA4, and GSC into one automated platform.
- **Architecture & Daily Batch Sync (`POST /api/refresh?wait=true`, Cloud Scheduler `08:00 Asia/Bangkok`):**
  ```text
  1. src/fetch_google_data.py -> GA4 Data API v1beta + GSC API -> data/google_analytics_data.json
  2. src/process_user_journey.py:
       - Pull geocode/IP caches from Firestore (yh-db-analysis2)
       - EC2 SSH Bastion -> AWS RDS MySQL (your_true_home, read-only):
           pre-filter distinct active non-bot IPs -> pull api_logs + JOIN properties/property_specs
       - slim_api_logs_dataframe() + gc.collect() (extract _resp_total/_resp_image_count, drop huge JSON blob)
       - Behavioral Modeling: 30-min inactivity session split + <=5s burst merge + action categorization priority
       - 3-tier geocoding (Firestore cache -> offline BKK districts -> OSM Nominatim) + ip-api.com batch
       - Sync official OpenAI bot IP feeds (gptbot/searchbot/chatgpt-user JSON) -> ip_exclusion_registry
  3. src/save_to_firestore.py -> split large arrays (db_events, db_flows, db_intents) + zlib compress (bypass 1 MiB limit)
  4. FastAPI (src/app.py on Cloud Run asia-southeast3, 2Gi RAM, 1 vCPU, 1800s timeout, GZipMiddleware):
       - Serves Segmented_User_Journey_Dashboard.html (Tailwind, Chart.js, Leaflet) + /berdee live MySQL diagnostic
       - In-memory TTL cache (120s-300s) + stale-while-revalidate + live GA4/GSC range queries + Meta/TikTok connectors
  ```
- **Verified Impact & Bot Filtering:** Two-layer IP filtering strips search & AI crawlers at SQL/sync time (on sampled high-traffic days, Googlebot `66.249.*` accounted for **84.6%** — 247/292 — of Property Detail hits) and subtracts internal staff IPs (`house` + `dashboard`) client-side in real time.
- **Honest Lesson Learned:** Custom HTML/Chart.js gave 100% control over custom 5s burst/priority logic, but maintenance is heavy; next iteration would push clean modeled tables into **BigQuery** + **Looker Studio / Power BI**.

---

## 5. Multi-Source Real Estate ETL & Visual AI Enrichment (`PainpointToday_AgentScraping`)

### Scope & Verified Facts (Safe Framing)
- **Architecture:** **3 Cloud Run Docker microservices** (`Dockerfile.scrape_url_api` -> `src/api/scrape_url_api.py`, `Dockerfile` -> `main_api_true_color.py`, `Dockerfile.worker` + `cloudbuild.yaml` -> `main_worker.py`, all `--workers 1`) + **5 isolated Firestore databases** (`livinginsider-scraping`, `homejet-scraping`, `dd-property`, `line-voom`, `cookie-session`) + Flask `webhook_server.py` (LINE + OpenClaw + FB Graph v19.0).
- **Resilient Ingestion & Normalization:**
  - Multi-tier HTTP/protocol layer across 7 ingestion domains (`curl_cffi` Chrome120 TLS impersonation, `httpx`, `__NEXT_DATA__` parsers, Playwright stealth fallback) + **4-hour Cookie Heartbeat Daemon** syncing rotating sessions via Firestore `cookie-session/System_Cookies`.
  - **Hybrid Mapper:** Google Gemini (`2.5-flash`, fallback `1.5-flash`) + **989-line deterministic rule-based mapper** (`property_parameter_mapper.py`) + Starlette `PermissiveJSONMiddleware` (prevents HTTP 422 on unescaped newlines).
  - **Cost-Aware Hybrid Geocoding (`location_resolver.py`):** Maps link coords -> Longdo Map API primary for Thai projects -> Google Places API v1 (`places:searchText`) fallback.
- **Multimodal Visual AI (V3) & Media Pipeline:**
  - **True Color V3 (`main_api_true_color.py`):** Gemini `2.5-flash` (fallback `3.1-flash-lite-preview`) classifies **14 standard room colors** weighted **76% wall/floor : 24% furniture** with Light Sanitization and **verify-before-upload** (`area_color_v2` Firestore persistence check before writing production specs).
  - **Smart Image Ranking (`task/image_ranking/`):** Rewrites raw AWS S3 URLs to CDN (prevents HTTP 403), resizes to 512px WebP in memory, and uses Gemini + Pydantic `ImageRankResult` to reject invalid/watermarked images and rank cover photos.
  - **In-Memory Media Optimization:** Converts photos to **512px AVIF (`quality=85`)** via `pillow-avif-plugin` + `imagehash.phash` deduplication.
  - **Agentic VLM Search (`src/agentic_property_search/`):** Benchmarked Playwright + `gemini-3.5-flash` vision search against parallel structured scrapers across 6 sources.
- **Note:** Do not quote unmeasured "80% CDN savings" or "<2s latency" (no benchmark log in repo); frame around verified engineering outcomes.

---

## 6. Dynamic SEO & Multilingual Sitemap Microservice (`Yourhome_SEO`)

### Scope & Verified Facts
- **Architecture:** Containerized **Python 3.11 + FastAPI** microservice on **GCP Cloud Run** (`sitemap-api-production`, `asia-southeast1`, `512Mi`, `1 CPU`, `min-instances 0`, `max-instances 5`, subdomain `sitemap.yourhome.co.th`).
- **Core Features:**
  - **Paginated Multilingual XML Sitemaps (`1,000 URLs/page`):** Supports `GET`/`HEAD`, `hreflang` (`th`, `en`, `x-default`), and `<image:image>` across static, properties, articles, presets, listings, and developers (note: `developers.xml` queries live; XML intentionally omits `<?xml-stylesheet?>` to avoid Googlebot parsing issues).
  - **Firestore Chunked Caching + Cloud Scheduler (`GET /internal/refresh-cache`):** 5 collections (`SitemapCache`, `ArticleSitemapCache`, `PresetsSitemapCache`, `ListingsSitemapCache` at **2,500 items/doc**; `PropertySeoCache` with TTL `3600s` + incremental `prewarm_seo_cache` at 400 ops/batch) decoupling crawler traffic from backend APIs and AWS RDS MySQL `articles` (designed with optional SSH bastion + GCP Secret Manager PEM).
  - **Shared URL Slug & Feature-Flagged Schema.org JSON-LD (`SEO_SCHEMA_ENABLED=false` default):** `slug_helper.py` standardizes URLs across sitemap and canonical tags; deterministic `seo_service.py` generates `Apartment`/`Townhouse`/`SingleFamilyResidence`, `Offer`, `AggregateRating`, and `FAQPage`.
- **Verified Outcome & Lesson:** Submitted and monitored in **Google Search Console (GSC)**, successfully indexing **30+ search pages/feeds**. Learned that subdomain isolation (`sitemap.yourhome.co.th`) and domain authority limit page-1 rankings on head keywords like "หาบ้าน" (needs root-domain reverse proxy + content authority).

---

## 7. Property Scoring & Walking Distance Engine (`Yourhome_WalkingDistance`)
- FastAPI / batch scoring microservice using `async_request_queue.py`, Longdo Map walking routes vs Haversine sinuosity penalty (`actual_route / haversine`: 1.0-1.25 = 0, 1.26-1.6 = -15, >1.6 = -30), MySQL (SSH) + Firestore sync, and 5 deterministic scoring engines (Location, Spec, Value price/sqm vs peer median, Lifestyle Google Rating, Composite 0-100).

---

## 8. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์ — Yourhome Platform)

**Q1 (StaffLenz AI): ทำไมเปลี่ยนจาก `dlib` 128D เป็น InsightFace ArcFace `buffalo_l` 512D และถ้าต้องสเกลจาก 2 กล้องไป 100 กล้องจะทำยังไง?**
- **เฉลย:** `dlib` 128D เปราะต่อมุมกล้อง CCTV ที่ก้ม-เงยและต้อง compile C++ (`cmake`/`build-essential`) ทำให้ Docker build หนักมาก จึงย้ายมาเป็น ArcFace 512D (Additive Angular Margin Loss) รันผ่าน ONNX Runtime คู่กับ quality gates (blur/yaw/px) และ 8 รูปอ้างอิง/คน ส่วนการสเกลเป็น 100 กล้องจะไม่ส่ง raw video 100 สตรีมขึ้นคลาวด์ แต่ใช้ **Distributed Edge Nodes** (Mini-PC Intel 1 เครื่องต่อ 4-8 กล้อง) รัน OpenVINO/ONNX หน้างานแล้วส่งเฉพาะ JSON metadata events ผ่าน MQTT/HTTPS ขึ้น Cloud และแก้ tech debt เรื่อง schema drift/auth hardening ก่อน production

**Q2 (STT Voice Search): ทำไมต้องทำ In-Memory FFmpeg และ Deferred Lazy Init บน Cloud Run?**
- **เฉลย:** (1) ไฟล์เสียง `.aac` ดิบแบบ ADTS ถ้าเปลี่ยนนามสกุลเป็น `.m4a` เฉยๆ จะ sync เพี้ยนหรือโดน Groq ปฏิเสธ เลยทำ `audio_prepare.py` remux ด้วย FFmpeg (`-c:a copy` หรือ transcode 16kHz mono WAV) ผ่าน `pipe:0`/`pipe:1` ใน RAM เพื่อไม่ต้องเขียนดิสก์ (2) บน Cloud Run `1 vCPU / 512Mi` การ import `google-cloud-firestore` (gRPC/protobuf) และโหลดบริการทั้งหมดตอน boot อาจไม่ทัน startup probe จึงทำ deferred lazy init ใต้ `asyncio.Lock` ให้ `/healthz` ตอบทันที และใช้ bundled CSVs (8 ไฟล์ 1,937 แถว) เป็น reference หลัก

**Q3 (BotTester QA): ทำไมตอนแรกทดลองใช้ AI Agent (Gemini + Playwright) แล้วสุดท้ายเปลี่ยนมาเน้น Deterministic API Fuzzing?**
- **เฉลย:** เพราะงาน Software Verification ต้องการความแม่นยำและทำซ้ำได้ 100% ตอนทดลองให้ Gemini Flash Lite วางแผนทดสอบจาก Google Sheets พบว่าเกิด hallucination กับเงื่อนไขตัวเลข/edge cases และ Flutter Web เรนเดอร์บน canvas ทำให้ DOM/Semantics Tree เปราะบาง จึง pivot เอาเส้นทางหลักมาเป็น Deterministic Two-Phase API Fuzzing (846-876 API calls ครอบคลุม 3 เวอร์ชัน) เทียบกับ `score_calculator.py` + preprod MySQL ผ่าน SSH tunnel (prefetch ตารางสีและ batch POI cache กัน N+1 query) ลดเวลา regression จาก ~1-4 ชม. เหลือ ~15-30 นาที

**Q4 (AnalysisDB): จัดการตาราง `api_logs` ขนาดใหญ่ใน Cloud Run 2Gi และข้อจำกัด 1 MiB ของ Firestore ยังไง และรู้ได้ยังไงว่าไหนคือบอท?**
- **เฉลย:** ใช้ 3 ชั้น: (1) pre-filter เฉพาะ unique non-bot IPs ที่มี key actions ใน SQL แทน full table scan, (2) `slim_api_logs_dataframe()` สกัดเฉพาะ `_resp_total`/`_resp_image_count` จาก JSON blob แล้วทิ้ง column `response` พร้อม `gc.collect()`, (3) แยก array ใหญ่ออกเป็น `db_events`/`db_flows`/`db_intents` แล้วบีบอัดด้วย `zlib` ส่วนการแยกบอทใช้ 2 ชั้น: ตัดบอท (static CIDR + official OpenAI JSON feeds) ตั้งแต่ SQL/sync time (วันตัวอย่างเจอ Googlebot `66.249.*` สูงถึง 84.6% ของ Property Detail hits) และลบ Staff IP ที่ฝั่ง client แบบ real-time

**Q5 (AgentScraping / Visual AI): ทำไมต้องใช้ Hybrid Mapper และ Verify-Before-Upload ใน True Color V3?**
- **เฉลย:** ข้อความประกาศอสังหาฯ มีรูปแบบไม่แน่นอนและบางครั้ง JSON payload มี unescaped newline จึงใส่ `PermissiveJSONMiddleware` คู่กับ Gemini `2.5-flash` + 989-line deterministic rule-based mapper เป็น fallback เมื่อ AI ล่ม ส่วน True Color V3 วิเคราะห์ 14 เฉดสี (ผนัง/พื้น 76% : เฟอร์นิเจอร์ 24%) จะบังคับตรวจว่า `area_color_v2` บันทึกลง Firestore สำเร็จจริง (`_verify_v2_saved()`) ก่อนยิงอัปเดต Production API พร้อม HTTP 429 exponential backoff เพื่อกันข้อมูลวิเคราะห์หายกลางทาง

**Q6 (Yourhome SEO): ทำไมเว็บขึ้น Google แล้ว (>30 หน้า) แต่คีย์เวิร์ดใหญ่อย่าง "หาบ้าน" ยังไม่ติดหน้าแรก และทำไมต้องแยก `slug_helper.py`?**
- **เฉลย:** แยก `slug_helper.py` เป็น single source of truth เพื่อไม่ให้ URL ใน sitemap กับ canonical URL ของ frontend เพี้ยนกัน และแบ่ง Firestore cache เป็น chunk 2,500 รายการเพื่อไม่ให้เกินลิมิต 1 MiB ส่วนเหตุผลที่คีย์เวิร์ดใหญ่ยังไม่ติดหน้าแรกเป็นบทเรียนสำคัญด้าน Technical SEO: การวาง service ไว้บน subdomain แยก (`sitemap.yourhome.co.th`) ไม่ได้ถ่ายทอด Domain Authority เท่าโครงสร้าง root domain/reverse proxy และยังต้องอาศัย content + backlink authority ควบคู่ด้วย
