# Thai & Lao License Plate Recognition & Highway Lane Straddling - Project KB & Interview Key

> **Engagement:** Project-Based | **TELEWORK INTEGRATION COMPANY LIMITED**  
> **Role:** AI Engineer (Project-based)  
> **Period:** Project engagements: Sep 2025 & Sep 2026 - Present  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/Thai-License-Plate-Recognition-API-old` (verified against `README.md`, HEAD `1097bbc`, 153 commits)  
> **Confidentiality:** No public GitHub link on Resume or Web CV (proprietary transport-sector integration)

---

## 1. System Scope & Implementation Status (Live vs Standalone)
- **Live LPR Microservice (`src/api_server.py`):**
  - **Thai LPR (`v6pico320`):** 100% commercially permissive stack (Apache-2.0 / MIT / BSD-3) running on CPU (`FORCE_CPU=True`, `OMP_NUM_THREADS=2`), ~200ms/plate target (~70-85ms E2E CPU reported on `v6pico320`).
  - **Lao LPR (v6/v7 ONNX):** Exported to standalone ONNX for C# (.NET / `OpenCvSharp4` / `Microsoft.ML.OnnxRuntime`) integration into existing transportation software for Department of Land Transport operations.
  - **Web Dashboard (`static/`):** Vanilla HTML/CSS/JS bilingual (TH/EN) dashboard with PBKDF2 + HS256 JWT auth, Live Monitor (image/batch/video/RTSP MJPEG), History, lightbox zoom/pan, CSV export, and async **Firestore + BigQuery** sync.
- **Standalone Highway Lane Straddling Engine (`src/lane_engine.py`, NOT wired into `api_server.py`):**
  - Detects vehicles (`LibreDFINEn`, MIT) + front wheels/cab (`front_wheel_detector_v6.onnx`, MIT), projects tire ground-contact points via auto-squared planar Homography (`3.5m x 25-35m` BEV), renders a Synthetic Top-Down BEV Radar with `TemporalLaneTracker`, mirrored in `src/LaneStraddlingEngine.cs` (12 unit tests passing in `tests/test_lane_engine.py`).
- **7 C# (.NET) Inference Ports (`src/*.cs`):** `LaneStraddlingEngine.cs`, `PlateCornerRegressor.cs`, `LaoCharDetectorM3A.cs`, `LaoCharRecognizerMNv4.cs`, `LaoProvinceDetector1Stage.cs`, `LaoProvinceClassifier2Stage.cs`, `CharacterDatasetBalancer.cs`.

---

## 2. End-to-End Architecture Flow

```text
Input (Image / Batch / Video / RTSP -> MOG2 motion gate + 5s vehicle session aggregator)
  -> M1 Plate Detector: PicoDet-S v6pico320 (320x320, 4.02 MB ONNX, Apache-2.0)
  -> Crop + 12% margin -> 224x224 patch
  -> M1.1 4-Corner Keypoint Regressor: MobileNetV3 (0.32 MB ONNX, 8 coords, BSD-3)
  -> cv2.warpPerspective -> canonical 320x160 frontal plate
  -> M1.5 Country Classifier: MobileNetV3-Small (256x128, 6.09 MB ONNX, BSD-3 -> TH vs LA)
       |-- Thai (Chars Top / Prov Bottom):
       |     M2 Component Det: PicoDet-S v6pico320 (upscale 640x320 -> 320x320, 3.96 MB ONNX)
       |     M3A Char Box: PicoDet-S v6pico320 (320x320, m3a_conf=0.22) + greedy NMS + geometry filter
       |       -> MobileNetV2 50-class Cls (64x64, autocontrast + ambient pad, 9.40 MB .pth)
       |       +  ResNet18-BiLSTM-CTC OCR (ocr_model_v3.pth, 256x64 gray)
       |       -> align_and_fuse_thai_sequences() + Spatial Gap Gating + DLT Syntax Guard
       |     M3B Thai Province: ResNet18-Gray v6pico320 (256x80, ambient pad, 77 classes)
       |-- Lao (Prov Top / Chars Bottom):
             cv2.flip(plate, 0) -> M2 detector -> invert y-coords back
             M3A Char Box: PicoDet-S Lao v6 ONNX (320x320, 4.02 MB) + Spatial Gap Recovery
               -> MobileNetV4 Lao v7 ONNX (224x224, 30 classes, 10.10 MB)
             M3B Lao Province: ResNet18-Gray v6 (256x64, 19 classes) [or 1-stage PicoDet-S Lao v6 ONNX]
  -> Stage 4: DLT Regex Validation + Confidence Gate (CONF_GATE_ENABLED=True)
  -> Persistence: Firestore-first on Cloud Run (lpr-db / recognition_history) + SQLite local fallback
                  + Async ThreadPoolExecutor(2) -> BigQuery (lpr_query.lpr_history, 11 cols, hourly part, 90d exp)
```

---

## 3. Verified Tech Stack, Cloud & Files
- **Backend & ML:** Python 3.10 (Conda `thai-lpr`), FastAPI, Uvicorn, Pydantic, `PyJWT==2.8.0`, PyTorch (CPU wheels in Docker), `libreyolo==1.5.0` (MIT), `rfdetr==1.10.1` (Apache-2.0), `onnx==1.17.0`, `onnxruntime==1.23.2`, `onnxslim`, OpenCV, Pillow, Pandas, `scikit-learn`.
- **Cloud & CI/CD:** GCP Cloud Run (port `8080`, ADC Runtime SA), GCS (`gs://lpr-weight`, 28 production model/JSON artifacts kept outside Git), Cloud Build (`cloudbuild.yaml`), Artifact Registry (`asia-southeast1`), Firestore (`lpr-db`), BigQuery (`lpr_query.lpr_history`), SQLite (`data/lpr_history.db`, `data/lpr_users.db`).
- **Key Files:** `src/api_server.py` (~4,228 lines), `src/config.py`, `src/preprocess_registry.py` (immutable `ModelPreprocessSpec`), `src/preprocess.py`, `src/models.py`, `src/validators.py`, `src/auth_manager.py`, `src/history_manager.py`, `src/cloud_storage_manager.py`, `src/download_weights.py`, `src/rtsp_streamer.py`, `src/lane_engine.py`, `src/*.cs` (7 C# ports), `tests/` (5 test files).

---

## 4. Evolution, Benchmarks & Honest Data Caveats (Interview Gold)
- **Model 1 CPU Latency (Apple Silicon):** PicoDet-S (`3.8-4.0 MB`, ~6.5 ms) vs PicoDet-M (`8.2-8.9 MB`, ~12 ms) vs D-FINE Nano (`15.9 MB`, ~27 ms) vs D-FINE Small (`40 MB`, ~63.5 ms) vs RF-DETR-Small (`109-122 MB`, ~84 ms).
- **M3A Char-Box Comparison (131 imgs / 655 GT boxes):** `picodet_s_v2` achieved **P@0.5 = 0.762, R@0.5 = 0.930, Duplicate = 0.8%** (vs `dfine_small_v2` 50.8% duplicates before greedy NMS).
- **Recognition Evolution (v1 -> v6):**
  - *v1/old:* High numbers (99.58% char) were inflated by train/val split leakage from same source captures.
  - *v2/v3 (leak-free grouped split):* Honestly exposed rare-class starvation (Thai Char 89.09%, Thai Prov 99.84%, Lao Char 99.41%).
  - *v4/v5 (harvest + balanced augmentation):* Thai Char 99.54-99.71%, Thai Prov R18 100% (matched R34 -> faster R18 picked).
  - *v6pico320 (active):* Unified M1/M2/M3A on PicoDet-S `320x320` + strict `preprocess_registry.py` (`EVAL == TRAIN`) + Lao v6/v7 ONNX (19 prov, 30 char).
  - *Resume benchmark baseline:* 99.42% combined character recall (5,990 crops), 98.80% combined province accuracy (2,306 crops across 77 Thai + 19 Lao), 86.40% single-frame whole-plate (>95.5% 3-5 frame consensus), ~200ms CPU target.
- **Known Caveats (Hardening Notes):** Always override `JWT_SECRET_KEY` and disable `ALLOW_DEV_ADMIN=True` before public exposure; C# deployments using `province_model_grayscale_thai_v6pico320.onnx` must copy its `.onnx.data` sidecar; formal leak-free high-res production eval for `v6pico320` is still pending.

---

## 5. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์)

**Q1: ทำไมต้องเปลี่ยนจาก YOLO มาเป็น PicoDet-S (`v6pico320`) และ MobileNetV2/V3/V4?**
- **เฉลย:** 2 เหตุผลหลักครับ: (1) **Commercial License** — หลีกเลี่ยง AGPL-3.0 ของ Ultralytics โดยใช้โมเดล Apache-2.0 / MIT / BSD-3 ทั้งระบบ (2) **CPU Latency & ขนาดไฟล์** — PicoDet-S `320x320` มีขนาด ONNX แค่ ~4 MB รันบน CPU ได้ ~6.5 ms และมี duplicate box ต่ำกว่า D-FINE มาก (0.8% vs 50.8% ก่อน NMS) ทำให้ทั้ง pipeline รันบน CPU ได้ดีโดยไม่ต้องพึ่ง GPU

**Q2: ทำไมใช้ 2-Stage Keypoint Regression (Detection + MobileNetV3 4-Corner) แทน 1-Stage OBB?**
- **เฉลย:** โมเดล OBB 1-stage หนักกว่า (~92-120 ms CPU) และต้องใช้ custom rotated-NMS operator ซึ่ง export ไปรันใน C# ONNX Runtime ลำบาก การ crop ป้ายพร้อม margin 12% แล้วส่งเข้า MobileNetV3 4-corner regressor (0.32 MB ONNX) ได้พิกัดมุมแม่นยำและใช้ `cv2.warpPerspective` ดึงเป็นป้ายตรง `320x160` ด้วย ONNX มาตรฐานได้ทันที

**Q3: เล่าเรื่อง Data Leakage ที่ตรวจเจอตอนทำ v1→v6 และวิธีแก้ปัญหา Train-Serve Mismatch หน่อย?**
- **เฉลย:** ช่วง v1 ค่า validation สูงมาก (99.5%+) แต่พอทำ audit (`GEOMETRY_AUDIT_V2.md`) พบว่ามี train/val leakage จากภาพต้นทางเดียวกัน จึงสร้าง leak-free grouped split (`split_recognition_dataset_v2.py`) ซึ่งเปิดเผยปัญหา rare-class starvation ของพยัญชนะไทยบางตัว จากนั้นจึงทำ harvest + balanced augmentation (`v4`/`v5`) และสร้าง `src/preprocess_registry.py` เป็น single source of truth ล็อกกฎ `EVAL == TRAIN` (เช่น ambient corner padding และ autocontrast) พร้อม contract test เพื่อไม่ให้ train กับ serve เพี้ยนกัน

**Q4: ระบบ Lane-Straddling (`lane_engine.py`) แก้ปัญหาเงารถกับ Perspective Shear ยังไง?**
- **เฉลย:** ใช้ 3 เทคนิค: (1) `canonicalize_road_quad(auto_square=True)` ปรับระดับแกน Y ด้านไกลและใกล้ให้ขนานกันอัตโนมัติก่อนคำนวณ Homography `3x3` ลง BEV (`3.5m x 25-35m`), (2) ตรวจจับล้อหน้าและหัวเก๋งด้วย `front_wheel_detector_v6.onnx` — ถ้าเห็นล้อเดียวจะ project อีกล้อใน BEV แล้ว clamp แกน Y ให้อยู่ระดับกันชน (`±8 px`) เพื่อกันจุดลอย, (3) คำนวณระยะคร่อมเลนเป็นเซนติเมตรจากความกว้างหน้ายางจริงและแสดงผลบน Synthetic Top-Down BEV Radar พร้อม `TemporalLaneTracker` กัน false positive จากเงาแดด

**Q5: จัดการเรื่อง Model Weights, CI/CD และ Cloud Persistence บน GCP ยังไง?**
- **เฉลย:** ไม่ commit ไฟล์ weights หรือ service account key ลง Git — เก็บ 28 ไฟล์โมเดลไว้ใน GCS (`gs://lpr-weight`) แล้วให้ `cloudbuild.yaml` ดึงมา build Docker image ขึ้น Artifact Registry และรันบน Cloud Run ด้วย ADC (Runtime Service Account) ส่วนประวัติการอ่านป้ายบน Cloud Run จะเขียน Firestore (`lpr-db`) เป็นหลัก และส่ง BigQuery (`lpr_query.lpr_history`, แบ่ง partition รายชั่วโมง หมดอายุ 90 วัน) แบบ async ผ่าน `ThreadPoolExecutor(2)` เพื่อไม่ให้บล็อก inference loop
