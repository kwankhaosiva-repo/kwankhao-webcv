# SICK TEMS 3D LiDAR Vehicle Reconstruction & Integration Platform

> **Engagement:** Project-Based • **TELEWORK INTEGRATION COMPANY LIMITED**  
> **Role:** AI & Systems Engineer (Project-based)  
> **Scope:** Local Desktop Application + Windows Background Service (Production-Integration Ready)  
> **Confidentiality:** No public GitHub repository (proprietary transport-sector integration)

---

## 1. Engagement & Ownership Context
- **Business Purpose:** Developed a local Windows Background Service and Desktop Application to ingest raw binary 3D LiDAR point cloud streams from **SICK TEMS** hardware via an internal port/relay, reconstruct 3D vehicle models locally, and forward structured JSON telemetry to the company's production transportation systems.
- **Production Integration Handoff:** The company consumes the forwarded JSON (`POST` payloads containing vehicle dimensions, speed, lane, occluded side, point cloud data, and 3D thumbnail) to connect with downstream transport modules:
  - Weigh-In-Motion (WIM) / Weighing Systems
  - Speed Measurement
  - Lane-Straddling Detection
  - Axle-Spacing Measurement
  - Vehicle Classification Comparison
  - License Plate Recognition (LPR)
- **Local Presentation:** The WPF Desktop App provides live local 3D vehicle visualization, history browsing, and manual/automatic JSON forwarding for internal demos and operations.
- **Honest Ownership Framing (Interview-Ready):**
  - **Owned directly:** System architecture, background service vs. UI decoupling (`127.0.0.1:8765`), data storage & retention design (`.data` + SQLite WAL + on-demand `.glb`/JSON), edge CPU/disk optimization for GPU-less VMware environments, JSON forwarding automation, and standalone `.exe` validation on VMware.
  - **AI-Assisted Implementation:** Built using AI-assisted coding in C# (`.NET 8`) and Python (`tems_3d` prototype with 11 unit tests), without claiming deep manual syntax mastery in C#.

---

## 2. Architecture & Engineering Highlights
1. **Binary Stream Ingestion:** Connects to SICK TEMS Info via TCP or WebSocket-to-TCP relay, parsing framing, heartbeats, XML vehicle metadata, and double-precision 3D point clouds.
2. **3D Mesh Reconstruction:** Direct scanline stitching with Flat Face Normals and ground-edge projection (`y = 0`) to preserve crisp vehicle geometry (truck cabs, trailers) without 2.5D grid stair-stepping artifacts.
3. **Edge Storage & Retention Optimization:** Persists only compact raw binary `.data` files (~20–50 KB/vehicle) and headless JPEG thumbnails indexed in **SQLite WAL**, generating `.glb` (glTF 2.0) and full JSON v1.1 payloads **on-demand** with automated retention purging.
4. **Non-Blocking JSON Forwarding:** Asynchronous worker queue with length filtering, retry/timeout handling, and SQLite delivery status tracking (`pending` / `sent` / `failed`).
5. **Standalone Deployment:** Validated `.NET 8` single-file self-contained executables (`TemsLidar.Service.exe`, `TemsLidar.Desktop.exe`) on CPU-only VMware edge environments.

---

## 3. Resume-Ready Bullets (HR-Friendly, Readable)

### For AI Engineer Resume (`resume_1page`)
- **3D LiDAR Vehicle Reconstruction & Integration:** Developed a local Windows service and WPF desktop app (AI-assisted .NET 8/C# and Python) to parse binary 3D LiDAR point clouds from SICK TEMS hardware, reconstruct 3D vehicle models, and forward JSON telemetry to weighing, speed, lane, axle, classification, and LPR systems.
- **Edge Storage & CPU Optimization:** Designed compact binary storage (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand 3D/JSON generation for GPU-less VMware edge machines, validating standalone `.exe` builds before production handoff.

### For Data / AI Professional Resume (`resume_data`)
- **3D LiDAR Telemetry & Data Pipeline:** Built a local Windows service and desktop app to ingest binary 3D LiDAR streams from SICK TEMS hardware, store compact raw `.data` (~20–50 KB/vehicle) in SQLite WAL with automated retention purging, and forward structured JSON telemetry to downstream weighing, speed, axle, and classification systems.

### For Full Technical Resume (`resume.md`, 2-page)
- **SICK TEMS 3D LiDAR Ingestion & Mesh Reconstruction:** Architected a local Windows Background Service and WPF Desktop Application (AI-assisted `.NET 8`/C# and Python) parsing binary LiDAR point clouds from internal SICK TEMS ports, performing direct scanline 3D mesh reconstruction, and forwarding non-blocking JSON payloads to production weighing, speed, lane-straddling, axle-spacing, classification, and LPR systems.
- **Edge Storage, SQLite WAL & VMware Validation:** Optimized CPU and disk usage on GPU-less VMware edge hosts by persisting compact `.data` files (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand `.glb`/JSON generation; validated standalone `.exe` binaries (`TemsLidar.Service.exe`, `TemsLidar.Desktop.exe`) prior to production handoff.
