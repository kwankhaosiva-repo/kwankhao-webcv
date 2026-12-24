# Thai & Lao License Plate Recognition & Lane-Straddling — Project Knowledge Base

> **Engagement:** Project-Based • **TELEWORK INTEGRATION COMPANY LIMITED**  
> **Role:** AI Engineer (Project-based)  
> **Period:** Project engagements: Sep 2025 & Sep 2026 – Present  
> **Confidentiality:** No public GitHub link on Resume or Web CV (proprietary transport-sector integration)

---

## 1. System Scope & Production Status
- **Lao LPR Modules:** Exported to standalone ONNX (Opset 18) and integrated into existing transportation software for Department of Land Transport operations.
- **Thai LPR Pipeline:** Standardized on commercially permissive models (`PicoDet-S` [Apache-2.0]) with matching train-serve preprocessing, achieving ~200ms per plate on CPU.
- **Vehicle Lane-Straddling Detection (`lane_engine.py`):** Developing a 4-point corridor BEV homography (`3.5m x 35m`) system to detect vehicles crossing or straddling lane markings from camera images.

## 2. Verified Tech Stack
- **Models & Vision:** PyTorch, PicoDet-S (Apache-2.0), LibreDFINE (MIT), MobileNetV2 (50-class Thai chars), MobileNetV3-Small (4-corner keypoint regressor + Thai/Lao country classifier), MobileNetV4-S (Lao chars), Grayscale ResNet18 (province), ResNet18-BiLSTM-CTC fallback, OpenCV (`warpPerspective`), Planar Homography (BEV).
- **Serving & Cloud:** ONNX Runtime (Opset 18), FastAPI, Docker, Google Cloud Run, Cloud Firestore, Google BigQuery.

## 3. Verified Benchmarks (from `README.md`)
- **Combined Character Recall (Top-1):** **99.42%** (5,990 validation crops across Thai & Lao).
- **Combined Province Accuracy:** **98.80%** (2,306 crops across 77 Thai + 19 Lao provinces).
- **Single-Frame Whole-Plate Match:** **86.40%** on 1,872 unseen real vehicle plates (**>95.5%** via 3–5 frame temporal consensus voting).
- **CPU Inference Latency:** **~200ms** full-pipeline per plate on CPU (`<95ms` per component).
- **Train-Serve Parity Gain:** **+5.8%** provincial accuracy from aligning input resolution contracts and ambient median padding.
