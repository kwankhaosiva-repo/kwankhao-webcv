# SICK TEMS 3D LiDAR Vehicle Reconstruction & Integration Platform - Project KB & Interview Key

> **Engagement:** Project-Based • **TELEWORK INTEGRATION COMPANY LIMITED**  
> **Role:** AI & Systems Engineer (Project-based)  
> **Scope:** Local Desktop Application (`WPF + WebView2`) + Windows Background Service (`TEMS LIDAR CS`) + Legacy Web Converter (`VM-Share`)  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/LIDAR_CAR`  
> **Confidentiality:** No public GitHub repository (proprietary transport-sector integration)

---

## 1. Engagement Context & Honest Ownership Framing
- **Business Goal:** Ingest raw binary 3D LiDAR point cloud streams in real time from **SICK TEMS Info** hardware (TCP socket or WebSocket relay), save compact raw data locally, reconstruct 3D vehicle meshes (`.glb`/`.ply` + headless JPEG thumbnails), visualize locally, and automatically forward JSON v1.1 telemetry to **6 downstream transport systems**:
  1. Weigh-In-Motion (WIM / Weighing)
  2. Speed Measurement
  3. Lane-Straddling Detection
  4. Axle-Spacing Measurement
  5. Vehicle Classification
  6. License Plate Recognition (LPR)
- **Honest Ownership (Interview-Safe):**
  - **Owned directly:** System architecture, service-vs-UI decoupling (`127.0.0.1:8765`), compact storage & retention strategy (`.data` + SQLite WAL + on-demand `.glb`/JSON), CPU/disk optimization for GPU-less VMware edge hosts, non-blocking JSON queue design, legacy web 3D parity, and standalone `.exe` validation on Windows VMware before production handoff.
  - **AI-assisted implementation:** C# (`.NET 8`) and Python (`tems_3d`) code written/compiled with AI-assisted coding (do not claim deep manual C# syntax mastery).

---

## 2. System Architecture & Data Flow

```text
SICK TEMS Info Hardware (TCP socket or ws://.../tcp-relay)
  -> [Transport.cs] ITemsTransport (TcpTemsTransport / WsTemsTransport)
  -> [Protocol.cs] TemsProtocol (Decode binary frames, XML metadata, Little-Endian double PointCloud)
  -> [TemsClient.cs] SaveVehicle():
       |-- [VehicleStorage.cs] Save raw .data (~20-50 KB) + INSERT SQLite WAL (data/tems_history.db)
       |-- [Completion.cs] FillPointCloud() (preserve sweep order + drop left/right edges to y=0 every 0.5m)
       |-- [ThumbnailRenderer.cs] Native GDI+ RenderJpeg (1280x960, q=85) -> .jpg
       +-- [TemsEngineManager.cs] OnVehicleSaved():
             |-- length < min_forward_length_cm -> status: "skipped"
             |-- forward_delay_ms > 0 -> Task.Delay -> LocalJsonForwarder
             +-- normal -> Channel<string> unbounded queue -> HTTP POST JSON v1.1 (on-demand compile)
                           -> 6 downstream transport systems (status tracked in SQLite)

[TemsLidar.Service] (Windows Service: "TEMS LIDAR CS")
  -> Runs TemsEngineManager + HttpApiServer (127.0.0.1:8765, HttpListener REST + embedded viewer.html)

[TemsLidar.Desktop] (WPF Shell 1200x800 + WebView2)
  -> Checks 127.0.0.1:8765; attaches to running Service, or starts embedded TemsEngineManager + HttpApiServer
  -> Loads viewer.html (Three.js 0.170.0) in WebView2 (fallback: Edge/Chrome --app= mode)

[VM-Share Legacy Web Integration]
  -> JsonTo3DConverter.cs (converts Forward JSON or binary .ptc -> Scene3DResult + VehicleMeta POCO)
  -> viewer_3d_es5.js + viewer_3d_from_converter.html (Three.js 0.128.0 Pure ES5, 1:1 lighting/materials parity)
```

---

## 3. Verified Tech Stack, Storage & API

| Layer | C# Production (`LIDAR_CAR_CS`) | Python Reference (`LIDAR_CAR`) |
| :--- | :--- | :--- |
| **Runtime** | C# 12 / `.NET 8` (`net8.0-windows`), `PublishSingleFile`, `SelfContained`, `ReadyToRun`, `DebugType=none` | Python 3.11+ (Conda `lidar-car`, 11 unit tests in `tests/`) |
| **Service & UI** | `Microsoft.Extensions.Hosting.WindowsServices 8.0.1`, WPF + `Microsoft.Web.WebView2 1.0.2903.40`, Three.js `0.170.0` (ES Modules + `OrbitControls` + `GLTFLoader`) | `pywin32`, `tkinter` + `viewer.html` |
| **Legacy Web** | `JsonTo3DConverter.cs` (POCO `VehicleMeta`) + `viewer_3d_es5.js` (Three.js `0.128.0` Pure ES5) | — |
| **3D & Imaging** | Direct Scanline Stitching + Flat Face Normals -> `.glb` (glTF 2.0); `System.Drawing.Common 8.0.11` GDI+ headless JPEG (`1280x960`) | `.glb` / `.ply` + `pillow==13.0.0` software 3D rasterizer |
| **Storage & API** | `Microsoft.Data.Sqlite 8.0.11` (SQLite WAL `data/tems_history.db`, table `vehicles`), `HttpListener` (`127.0.0.1:8765`), `System.Threading.Channels` | `sqlite3` WAL, `ThreadingHTTPServer`, `socket`/`websockets` |

- **Local REST API (`127.0.0.1:8765`, loopback-only, `Cache-Control: no-store`):**
  - `GET`: `/`, `/api/connection`, `/api/settings`, `/api/logs` (max 250 lines), `/api/history`, `/api/vehicles/{id}/thumb`, `/scene.json`, `/model.glb` (on-demand), `/export.json` (on-demand).
  - `POST`: `/api/connect`, `/api/disconnect`, `/api/settings` (persists `tems_config.json`), `/api/retention/purge`, `/api/vehicles/{id}/forward`.

---

## 4. File Responsibilities (`Where Things Live`)
- **C# Core (`LIDAR_CAR_CS/TemsLidar.Core/`):** `Models.cs`, `Transport.cs`, `Protocol.cs`, `TemsClient.cs`, `Completion.cs`, `Exporters.cs`, `ThumbnailRenderer.cs`, `VehicleStorage.cs`, `LocalJsonForwarder.cs`, `TemsEngineManager.cs`, `HttpApiServer.cs`, `viewer.html`.
- **C# Apps:** `TemsLidar.Service/{Program.cs, Worker.cs}`, `TemsLidar.Desktop/{MainWindow.xaml, MainWindow.xaml.cs}`, `scripts/{build_exe.bat, install_service.bat, run_desktop.bat}`.
- **Legacy Web (`VM-Share/`):** `JsonTo3DConverter.cs`, `viewer_3d_es5.js`, `viewer_3d_from_converter.html`.
- **Python Reference (`LIDAR_CAR/`):** `main.py`, `config.py`, `windows_service.py`, `tems_3d/{client,protocol,pointcloud,completion,exporters,thumbnail,storage,forwarder,desktop_app}.py`, `tests/` (11 unit tests), `scripts/local_receiver_demo.py`.

---

## 5. Key Engineering Decisions
1. **Store only `.data` + `.jpg`, build `.glb`/JSON on-demand:** Keeps disk footprint at ~20-50 KB/vehicle and avoids heavy mesh/JSON CPU spikes on GPU-less VMware machines unless viewed or forwarded.
2. **Service/UI Decoupling on `127.0.0.1:8765`:** Closing the Desktop UI never interrupts TCP ingestion, retention purging, or JSON forwarding; loopback binding keeps the API off the LAN.
3. **Unbounded `Channel<string>` forwarding queue:** Downstream HTTP delays or outages never block the real-time SICK TEMS binary receive loop; delivery states (`pending`/`sent`/`failed`/`skipped`/`delayed`) persist in SQLite.
4. **Direct Scanline Stitching + Flat Face Normals (no 2.5D 10cm grid):** SICK TEMS delivers ordered laser sweeps; stitching adjacent scanlines directly (dropping outer edges to `y=0` in `0.5m` steps, capping front/back without a bottom floor plate) eliminates stair-stepping artifacts and keeps vertical truck walls crisp.
5. **Dual Rendering (`WebView2` r170 + Pure ES5 r128):** Desktop matches the modern web viewer via WebView2 (with Edge/Chrome `--app=` fallback), while `VM-Share` supports older production web apps using ES5 / `Newtonsoft.Json` with 1:1 color/lighting parity.

---

## 6. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์)

**Q1: โปรเจกต์นี้คุณทำส่วนไหนเองบ้าง และส่วนไหนใช้ AI ช่วยเขียนโค้ด?**
- **เฉลย:** ผมออกแบบสถาปัตยกรรมระบบทั้งหมดครับ ตั้งแต่การแยก Windows Service ออกจาก Desktop UI, การออกแบบ storage ให้เก็บแค่ไฟล์ดิบ `.data` + `.jpg` ลง SQLite WAL แล้วสร้าง `.glb`/JSON แบบ on-demand เพื่อประหยัด CPU/ดิสก์บนเครื่อง VMware ที่ไม่มี GPU, ออกแบบ queue ส่ง JSON แบบ non-blocking พร้อม retention purge และทดสอบ build `.exe` บน VMware ส่วนการเขียนและคอมไพล์โค้ด C# `.NET 8` กับ Python ผมใช้ AI-assisted coding โดยตรวจสอบผ่าน Python unit tests (11 tests) และการทดสอบรับเฟรม/ส่ง JSON จริงครับ

**Q2: ทำไมไม่แปลง Point Cloud เป็น `.glb` และ JSON เก็บไว้ตั้งแต่รับข้อมูลเข้ามาเลย?**
- **เฉลย:** เครื่องปลายทางเป็น Edge/VMware ที่ไม่มี GPU และมีรถผ่านต่อเนื่อง การเก็บเฉพาะ `.data` (~20-50 KB/คัน) กับรูป thumbnail `.jpg` ช่วยประหยัดดิสก์และลดภาระ CPU ไม่ต้องสร้าง mesh หรือ serialize JSON ก้อนใหญ่สำหรับรถที่ไม่มีคนเปิดดู เมื่อมีการกดดู 3D หรือระบบส่ง JSON (`LocalJsonForwarder`) ทำงานค่อยสร้าง on-demand

**Q3: ทำไมเลือก Direct Scanline Stitching แทนการทำ 2.5D Grid Resampling?**
- **เฉลย:** ข้อมูลจาก SICK TEMS เรียงตามลำดับการกวาดของเลเซอร์อยู่แล้ว ถ้าเอาไป resample ลง grid 10 cm จะเกิดขั้นบันไดและทำลายขอบแนวตั้งของตัวถังรถบรรทุก การเชื่อมจุดระหว่าง scanline ติดกันโดยตรงร่วมกับ Flat Face Normals และการดึงขอบซ้าย-ขวาลง `y=0` ให้รูปทรงคมชัดและตรงกับภาพต้นฉบับของ SICK มากกว่า

**Q4: ถ้าระบบปลายทาง (เช่น ระบบชั่งน้ำหนักหรือ LPR) ล่มหรือตอบช้า จะกระทบการรับข้อมูลจาก LiDAR ไหม?**
- **เฉลย:** ไม่กระทบครับ เพราะ `LocalJsonForwarder` ใช้ `Channel<string>` เป็น non-blocking queue แยกออกจากลูปรับ TCP/WS ของ `TemsClient` ทุกคันจะถูกบันทึกลง `.data` และ SQLite WAL ก่อน พร้อมเก็บสถานะ `pending`/`sent`/`failed`/`skipped`/`delayed` ทำให้ไม่เสียเฟรมรถและสั่งกดส่งซ้ำผ่าน API `/api/vehicles/{id}/forward` ได้
