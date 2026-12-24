# Thai & Lao License Plate Recognition & Lane-Straddling - Project Knowledge Base

> **Engagement:** Project-Based | **TELEWORK INTEGRATION COMPANY LIMITED**  
> **Role:** AI Engineer (Project-based)  
> **Period:** Project engagements: Sep 2025 & Sep 2026 - Present  
> **Confidentiality:** No public GitHub link on Resume or Web CV (proprietary transport-sector integration)

---

## 1. System Scope & Production Status
- **Lao LPR Modules:** Exported to standalone ONNX (Opset 18) and integrated into existing transportation software for Department of Land Transport operations.
- **Thai LPR Pipeline:** Standardized on commercially permissive models (`PicoDet-S` [Apache-2.0], `MobileNetV2/V3` [BSD-3], `D-FINE` [MIT]) with matching train-serve preprocessing, achieving ~200ms per plate on CPU.
- **Vehicle Lane-Straddling Detection (`src/lane_engine.py`):** Developing a 4-point planar corridor BEV homography (`3.5m x 35.0m`) system to detect vehicles crossing or straddling lane markings from CCTV images.

## 2. End-to-End Architecture Flow

```text
Input (Image / Video / CCTV RTSP)
  -> Stage 1: Plate Localization (PicoDet-S 416x416, Apache-2.0, ~6.5ms CPU)
  -> Crop + 12% margin -> 224x224 patch
  -> Stage 1.1: 4-Corner Keypoint Regressor (MobileNetV3, 8 coords, ~3.2ms CPU)
  -> cv2.warpPerspective -> canonical 320x160 frontal plate
  -> Stage 1.5: Country / Layout Classifier (MobileNetV3-Small, Thai vs Lao, ~1.5ms CPU)
       |-- Thai (Chars Top / Prov Bottom):
       |     Stage 2: PicoDet-S Component Detector (plate_char / province, ~10ms CPU)
       |     Stage 3A: PicoDet-S Char Box (~16ms) + MobileNetV2 50-class Cls + ResNet18-BiLSTM-CTC OCR (~8.5ms)
       |     Stage 3B: Grayscale ResNet18 Thai Province (77 classes, 256x80)
       |     Stage 4: Method A+C Spatial-Gated Alignment & DLT Syntax Guard
       |-- Lao (Prov Top / Chars Bottom):
             cv2.flip(plate, 0) -> reuse Stage 2 detector -> invert y-coords back
             Stage 3A: PicoDet-S Char Box (~6.2ms ONNX) + Spatial Gap Recovery + MobileNetV4-S (30 classes, ~1.8ms)
             Stage 3B: Grayscale ResNet18 Lao Province (19 classes, 256x64)
  -> Async Cloud Persistence (ThreadPoolExecutor(4) -> Firestore lpr-db + BigQuery lpr_query)
```

## 3. How It Was Built & Key Engineering Decisions (Interview Notes)
- **2-Stage Keypoint Regressor vs. 1-Stage OBB:** 1-stage rotated detectors view the plate as ~3% of a 640x640 scene and can clip edges at distance. Cropping the plate into a dedicated 224x224 patch gives MobileNetV3 subpixel corner precision (1-2 px) at <3.2ms CPU.
- **Flip-and-Detect for Lao Plates:** Lao plates flip the Thai layout vertically (province on top, numbers on bottom). Inverting with `cv2.flip(plate, 0)` lets both countries share Stage 2 component detection, cutting model count and memory in half.
- **Spatial Gap Recovery & DLT Syntax Guard:**
  - Inter-glyph gap > `1.35x median width` triggers geometric interpolation for obscured/faint characters.
  - `has_invalid_thai_consonant_placement` enforces Thai DLT grammar (no consonants after digits; commercial truck plates `NN-NNNN` forbid consonants) and falls back to continuous CTC OCR when violated.
- **Train-Serve Preprocessing Parity (+5.8% gain):** Classifiers (`train_grayscale_province_*.py`) were trained with ambient-tone letterboxing, not pure stretch. Keeping `ENABLE_AMBIENT_CORNER_PAD = True` recovered 5.8 percentage points on province accuracy (87.5% -> 93.3% on 120 validation images).
- **Motion Gating & 5-Second Vehicle Session Consolidation:** MOG2 + Gaussian blur skips static road frames (0 ms idle latency). Passing vehicles are tracked in a 5-second window using majority voting and logit probability aggregation to save 1 clean record per vehicle.
- **Non-Blocking Cloud Logging:** Firestore (base64 crop thumbnails) and BigQuery (structured SQL analytics) run on a `ThreadPoolExecutor(max_workers=4)` so cloud I/O adds 0 ms to the inference loop.
- **Lane-Straddling Shadow Immunity (`lane_engine.py`):** Caps front-wheel width ratio (`front_w = min(bbox_w, lane_w * 0.70)`) to avoid low-angle sun shadows triggering false lane-crossing alerts, rendered on a synthetic top-down BEV radar map.

## 4. Verified Tech Stack
- **Models & Vision:** PyTorch, PicoDet-S (Apache-2.0, 3.8 MB ONNX), D-FINE Nano (MIT, alt), RF-DETR (Apache-2.0, alt), MobileNetV2 (50-class Thai chars, BSD-3), MobileNetV3-Small (4-corner regressor + country cls, BSD-3), MobileNetV4-Conv-Small (30-class Lao chars, Apache-2.0), Grayscale ResNet18 (Thai 77 / Lao 19 provinces, BSD-3), ResNet18-BiLSTM-CTC OCR, OpenCV (`warpPerspective`, MOG2), Planar Homography (BEV).
- **Serving & Cloud:** ONNX Runtime (Opset 18), FastAPI, Docker, Google Cloud Run, Cloud Firestore (`lpr-db`), Google BigQuery (`lpr_query.lpr_history`).

## 5. Model 1 Localization Benchmark (Apple Silicon CPU / MPS)
| Model | Resolution | ONNX Size | CPU Latency | License |
| --- | :---: | :---: | :---: | --- |
| PicoDet-S (default) | 416x416 (stretch) | 3.8 MB | 6.5 ms | Apache-2.0 |
| PicoDet-M | 416x416 (stretch) | 8.9 MB | 12.0 ms | Apache-2.0 |
| D-FINE Nano | 640x640 (stretch) | 15.0 MB | 27.0 ms | MIT |
| D-FINE Small | 640x640 (stretch) | 40.0 MB | 63.5 ms | MIT |

## 6. Verified Recognition Benchmarks (from `README.md`)
- **Combined Character Recall (Top-1):** **99.42%** (5,990 validation crops across Thai & Lao).
- **Combined Province Accuracy:** **98.80%** (2,306 crops across 77 Thai + 19 Lao provinces).
- **Single-Frame Whole-Plate Match:** **86.40%** on 1,872 unseen real vehicle plates (**>95.5%** via 3-5 frame temporal consensus voting).
- **CPU Inference Latency:** **~200ms** full-pipeline per plate on CPU (`<95ms` per component).
- **Key Source Files:** `src/config.py`, `src/preprocess_registry.py`, `src/lane_engine.py`, `src/test_preprocess_contract.py` (46 automated contract checks).
