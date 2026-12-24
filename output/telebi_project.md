# TeleBI — Local Privacy-First AI Business Intelligence Studio

> **Current status:** Personal Project (Demo). Not yet deployed to production.  
> **Origin:** Idea from my father (software company owner): let customers present and summarize their own data as statistics through a local app, with the database and the AI both running on the customer's machine so no data leaves it.  
> **Planned path:** Move into the TELEWORK INTEGRATION COMPANY LIMITED project-based section only after it is handed over or deployed for a real customer.  
> **Source:** `DB_AI_VISUALIZATION/README.md` and `FOR_RESUME.md` (commit `a32bc2b`, 2026-12-14).

---

## 1. What it is
- A local-first Business Intelligence (BI) studio. IT teams (`Studio`) ingest SQLite, DuckDB, SQL Server `.bak`, CSV, and Excel datasets, design AI-assisted multi-chart templates with custom filter slicers, and publish versioned snapshots to End Users (`Dashboard`) for zero-latency interactive filtering.
- Natural language (Thai or English) is converted to SQL by a local LLM (`qwen3:14b` via Ollama), chosen for its SQL and Thai capability.
- Everything runs offline: database, model, embeddings (`nomic-embed-text`), and bundled Apache ECharts.
- Ships as a Web App (FastAPI + React 19 + TypeScript) and Desktop Apps (C# `.NET 8` + Photino.NET, Python `pywebview`).

## 2. Verified Tech Stack
- **Languages:** Python 3.11, TypeScript 5.7 (`strict: true`), JavaScript (ES2022), SQL (DuckDB, SQLite, T-SQL), C# (.NET 8)
- **Frontend:** React 19, Vite 6, Apache ECharts 5.5 (bundled offline), CSS Grid (12-column), SSE
- **Backend & AI:** FastAPI, Uvicorn, Pydantic v2, Ollama (`qwen3:14b`, `nomic-embed-text`), NL2SQL, Hybrid Schema RAG, Context-Window Compression (`8192` tokens), AI Filter Slicer Recommendation
- **Data & Security:** DuckDB, SQLite, MSSQL `.bak` ETL (Docker SQL Server + ODBC), Zero-Copy Semantic Views, 24-bit Bitmask Decoding, `sqlglot` AST SQL Validation, CTE Table-Shadowing Filter Pushdown, PII Column Blocking/Masking, OpenPyXL, Cross-DB SQL Joins
- **Desktop & Testing:** Photino.NET 3.2, `pywebview`, Pytest, Headless Chrome PDF Export

## 3. Architecture & Engineering Decisions (Interview Talking Points)
| Decision | Reason |
| :--- | :--- |
| Local LLM + Local DB only | Customer data never leaves the machine, directly addressing enterprise/government privacy requirements. |
| MSSQL `.bak` -> DuckDB ETL + Zero-Copy Semantic View (`v_wim_mapped`) | Raw Weigh-In-Motion (`WIM`/`VWS`) backups use bloated 64-bit integers and numeric enum codes across multiple tables. Compact columnar typing (`UTINYINT`/`SMALLINT`/`FLOAT`) keeps 200,000+ rows at ~21.5 MB, while a 71-column bilingual view with 24-bit `VRStatusCode` decoding avoids redundant storage and join boilerplate. |
| Dual-Mode `Studio`/`Dashboard` + 3-state Snapshot Versioning | Separates IT authoring (`draft`/`published`/`modified`) from end-user consumption (`published_snapshot_json`) so end users never see half-edited dashboards. |
| Zero-LLM CTE Table-Shadowing Filter Pushdown | Filter slicers (`select`, `datetime_range`, `number_range`, `boolean`) rewrite queries using `WITH "tbl" AS (SELECT * FROM main."tbl" WHERE ...)` so end-user filtering runs in sub-second time with zero LLM calls. |
| `sqlglot` AST guard before execution | Enforces one read-only `SELECT`, row limits (`max_rows=500`), and PII column blocking/masking. |
| Context-budgeted Hybrid Schema RAG | Combines keyword matching, column descriptions, and `nomic-embed-text` similarity to prune to Top-K tables and compress chat turns inside an 8,192-token budget. |

## 4. Resume Bullets (Current: Personal Project / Demo)

**AI Engineer (`resume_1page`)**
- **TeleBI: Local AI BI Assistant (Demo):** Built a privacy-first local BI studio (React, TypeScript, FastAPI, Ollama Qwen3 14B) with `sqlglot` read-only SQL guardrails, hybrid schema retrieval, and dual-mode `Studio`/`Dashboard` snapshot publishing with zero-LLM CTE filter slicers.

**Data / AI Professional (`resume_data`)**
- **TeleBI: Local AI BI & DuckDB ETL Studio (Demo):** Built a local analytics and MSSQL `.bak`-to-DuckDB ETL pipeline processing 200,000+ Weigh-In-Motion (`WIM`) records into a 71-column zero-copy semantic view, with natural-language-to-SQL dashboards (Qwen3 14B), read-only `sqlglot` validation, and zero-LLM CTE filter pushdown.

**Full Technical (`resume.md`, 2-page)**
- Built a privacy-first BI studio (React 19, TypeScript, FastAPI, ECharts) where a local Qwen3 14B model (Ollama) converts Thai or English questions into SQL and renders multi-chart dashboards, separating IT authoring (`Studio`) from end-user `Dashboard` views via 3-state snapshot versioning and zero-LLM CTE table-shadowing filter slicers.
- Engineered an MSSQL `.bak`-to-DuckDB ETL pipeline converting 200,000+ Weigh-In-Motion (`WIM`) records into compact columnar storage (~21.5 MB) with a 71-column bilingual semantic view, 24-bit status bitmask decoding, and `sqlglot` AST read-only/PII guardrails.
- Implemented hybrid schema retrieval (keyword + `nomic-embed-text`) with 8,192-token context compression, cross-database SQL joins, and web/desktop packaging (C# `.NET 8` Photino.NET and Python `pywebview`).
