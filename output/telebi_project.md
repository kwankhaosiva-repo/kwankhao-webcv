# TeleBI — Local Privacy-First AI Business Intelligence Studio - Project KB & Interview Key

> **Status:** Personal Project (Demo — not yet deployed to production)  
> **Origin:** Idea from my father (software company owner) so customers can explore and summarize their own statistics locally, with both the database and AI running on the customer's machine so no data leaves it.  
> **Planned Path:** Move under `TELEWORK INTEGRATION COMPANY LIMITED` (Project-Based) only after production handover or customer deployment.  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/DB_AI_VISUALIZATION`

---

## 1. Architecture & Core Workflow

1. **Workspace & Database Hub (`src/db/registry.py`, `src/schema/ingestor.py`):**
   - Registers local SQLite/DuckDB databases and ingests `.csv`, `.xlsx`, `.db`, `.duckdb`, or SQL Server `.bak` backups (via local Docker MSSQL + ODBC in `src/wim/extract_mssql.py`).
   - Stores non-destructive metadata (`display_name`, `tags`, `note`, enable/disable) in `schemas/database_metadata.yaml`.
2. **Compact DuckDB Mapping & Zero-Copy Semantic View (`src/wim/`):**
   - Converts raw DOH Weigh-In-Motion (`WIM`/`VWS`) tables (200,000+ anonymized rows) into compact columnar types (`UTINYINT`, `SMALLINT`, `INTEGER`, `FLOAT`, ~21.5 MB).
   - Exposes a zero-copy **72-column** bilingual semantic view (`v_wim_mapped`) with 1-indexed lanes, paired axle weights & legal limits (`axle01_weight_kg` + `legal_axle01_weight_kg` through axle 14), `axle_group_pattern_th`/`_en`, `legal_axle_group1..3_weight_kg`, decoded 24-bit `VRStatusCode` flags, and column descriptions visible in UI tooltips and LLM prompts.
3. **23 Standard DOH WIM Report Templates (`src/wim/report_templates.py`):**
   - Built into **New Project -> Standard Templates (23)** with a Master-Detail 4-box blueprint preview, Thai metric units (`ตัน (t)`, `กม./ชม. (km/h)`), and full TH/EN switching (110+ SQL aliases).
   - Supports **Direct SQL** (`< 1s`, zero hallucination) on `v_wim_mapped` and **AI Auto-Adapt** (`ai_adapt` 4-box skeleton + automatic SQL mapping) on custom databases.
4. **Dual-Mode `Studio` (IT) vs `Dashboard` (End-User) & 3-State Snapshot Versioning (`src/projects/store.py`):**
   - Tracks `draft` -> `published (v1)` -> `modified` (`Update Dashboard v2`). End users see only the frozen published snapshot until IT confirms publishing the next version.
   - Supports ephemeral **AI Summary**, per-box **AI Insight**, **Present** mode, UTF-8 BOM CSV export, and Headless Chrome **PDF Export** (`src/projects/pdf_export.py`).
5. **Universal Filter Slicer Builder & Zero-LLM CTE Table-Shadowing (`src/wim/filter_engine.py`, `ProjectFilterBar.tsx`):**
   - IT adds custom filters (`select`, `datetime_range`, `number_range`, `boolean`) linked to all charts or specific `Box#` targets, or uses **AI Suggest Filters** (`/api/projects/{id}/ai-suggest-filters`).
   - Supports `{{date_range}}` tokens and runs live End-User filtering with **zero LLM calls** by wrapping target chart SQL in a deterministic CTE shadow (`WITH "table" AS (SELECT * FROM main."table" WHERE ...) ...`).
6. **Context-Budgeted Hybrid RAG & Streaming AI Orchestrator (`src/agent/orchestrator.py`, `src/schema/retriever.py`):**
   - Indexes schemas + descriptions in `schemas/<db_id>.yaml`, prunes prompts to Top-K relevant tables inside `ollama_num_ctx` (`8192` tokens), and streams SSE with abort/stop, `@Box#N`/`@Summary`/`@Table` mentions, and multi-box batch directives.
   - Guards every query with **`sqlglot` AST validation** (single read-only `SELECT`, automatic `LIMIT`, blocked/masked PII column rules).
7. **Data Preview, Manage & Interactive ER Diagram (`src/schema/data_studio.py`, `src/schema/relationships.py`, `DbDiagramView.tsx`):**
   - Server-paginated, sorted, filtered preview for 200K+ row datasets; visual `LEFT`/`INNER`/`CROSS JOIN` (including cross-DB joins) and `GROUP BY`.
   - Interactive SVG/HTML **ER Diagram** with Crow's Foot orthogonal connectors, auto-detected DOH WIM Star Schema & SQLite `PRAGMA foreign_key_list` links, draggable nodes, pan/zoom, soft-hide/undo/restore, and 1-click **Auto Join**.

---

## 2. Verified Tech Stack & File Map

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React `19.0.0`, TypeScript `5.7.3` (`strict: true`), Vite `6.0.7`, Apache ECharts `5.5.1` (bundled offline), custom CSS Grid 12-col + `@container` queries, custom SVG/HTML ER Diagram -> compiled to `src/static/dist/` |
| **Backend & AI** | Python `3.11`, FastAPI `0.115.6`, Uvicorn `0.34.0`, Pydantic `2.10.4`, `httpx` `0.28.1`, Ollama `0.4.7` (`qwen3:14b` for NL2SQL/planning/synthesis, `nomic-embed-text:latest` for schema RAG), `sqlglot` `26.3.0` |
| **Data & Export** | DuckDB `1.1.3`, SQLite, Docker MSSQL + ODBC `.bak` ETL, OpenPyXL `3.1.5`, PyYAML `6.0.2`, Headless Google Chrome PDF |
| **Desktop & Tests** | C# `.NET 8.0` + Photino.NET `3.2.3` (`desktop-csharp/MetricLabDesktop`, `osx-arm64` `.app` / `win-x64` `.exe`), Python `pywebview` `5.4` (`desktop/app.py`), `pytest` `8.3.4` (`TestClient`), `tsc --noEmit` |

- **Key Paths:** `frontend/src/{api/client.ts, components/*, i18n/, styles/, types/domain.ts, utils/}`, `src/{main.py, agent/, db/, projects/, schema/, wim/, static/dist/}`, `desktop/`, `desktop-csharp/`, `tests/{test_wim_templates,test_relationships,test_wim_normalizer,test_dashboard_filters,test_projects_and_builder,test_data_studio}.py`.

---

## 3. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์)

**Q1: ทำไมต้องรันทั้ง Database และ LLM บนเครื่อง Local ทั้งหมด แทนที่จะต่อ Cloud LLM อย่าง GPT/Gemini?**
- **เฉลย:** โจทย์หลักมาจากความกังวลด้าน Data Privacy และความปลอดภัยของข้อมูลลูกค้า/หน่วยงานภาครัฐ เช่น ข้อมูลสถานีชั่งน้ำหนัก (`WIM`) ที่ไม่ต้องการให้ส่งข้อมูลหรือ schema ออกนอกองค์กร จึงออกแบบให้ 100% offline: DuckDB/SQLite + Ollama (`qwen3:14b` ซึ่งเก่ง SQL และภาษาไทย + `nomic-embed-text`) + Apache ECharts ที่ bundle ไว้ในเครื่อง

**Q2: ป้องกันไม่ให้ Local LLM สร้าง SQL อันตราย (เช่น `DROP TABLE`) หรือหลุดข้อมูล PII ยังไง?**
- **เฉลย:** ทุกคำสั่ง SQL ที่ LLM สร้างต้องผ่าน `sqlglot` AST validation ก่อนรันจริง โดยบังคับให้เป็น single-statement read-only `SELECT` เท่านั้น, เติม `LIMIT` อัตโนมัติ, และมีกฎ block/mask คอลัมน์ PII ในระดับ schema guard ก่อนส่งผลกลับ

**Q3: เวลา End User กดเปลี่ยนตัวกรองวันที่หรือเลนบน Dashboard ต้องเรียก LLM เขียน SQL ใหม่ทุกรอบไหม?**
- **เฉลย:** ไม่ต้องเรียก LLM เลยครับ ใช้เทคนิค **CTE Table-Shadowing Filter Pushdown** (`src/wim/filter_engine.py`) โดยห่อ SQL เดิมของแต่ละกราฟด้วย `WITH "table" AS (SELECT * FROM main."table" WHERE ...) ...` ทำให้การกรองบนหน้า Dashboard ทำงานแบบ deterministic ในระดับ sub-second ไม่มี hallucination และไม่กิน GPU/CPU ของโมเดล

**Q4: ทำไมต้องแยกโหมด `Studio` (IT) ออกจาก `Dashboard` (End-User) พร้อม 3-state Snapshot Versioning?**
- **เฉลย:** เพื่อไม่ให้ผู้ใช้งานทั่วไปเห็นกราฟที่ IT กำลังแก้ค้างอยู่หรือเผลอแก้ SQL พัง ระบบเก็บสถานะ `draft` -> `published` -> `modified` โดย End-User จะเห็นเฉพาะ published snapshot ล่าสุดที่ผ่านการตรวจสอบแล้ว และมีปุ่มดู AI Summary / Export PDF / กด filter เองได้ปลอดภัย

**Q5: ทำไมต้องแปลง MSSQL `.bak` เข้า DuckDB แล้วสร้าง view `v_wim_mapped` (72 คอลัมน์)?**
- **เฉลย:** ไฟล์ backup WIM ดิบเก็บ enum เป็นรหัสตัวเลข, บิตแฟล็ก 24-bit (`VRStatusCode`), และ integer 64-bit กระจายหลายตาราง ถ้าให้ LLM 14B เขียน join/decode bitmask เองทุกครั้งจะช้าและผิดพลาดง่าย การ ETL เข้า DuckDB ด้วย compact types (`UTINYINT`/`SMALLINT`/`FLOAT`) แล้วสร้าง zero-copy view `v_wim_mapped` ช่วยลดขนาด 200K+ แถวเหลือ ~21.5 MB และทำให้ทั้ง 23 Standard Templates รัน Direct SQL ได้ต่ำกว่า 1 วินาทีโดยไม่พึ่ง LLM
