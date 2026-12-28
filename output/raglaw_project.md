# Thai Legal Advisory Assistant (RagLaw) - Project Knowledge Base & Interview Key

> **Engagement:** Personal Project | Hybrid RAG & LLMs  
> **Period:** Mar 2026 - Sep 2026  
> **GitHub:** `github.com/kwankhaosiva-repo/RAG_Local_Law-old`  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/RagLaw`  
> **Live Service:** `https://rag-law-226111202600.asia-southeast1.run.app` (Google Cloud Run, project `rag-law-509304`)

---

## 1. System Architecture & Data Flow

### A. Online Request Flow
```text
Channels:
  Web Chat UI (src/web/index.html) -> POST /chat
  LINE Platform -> POST /line/webhook (in-request via run_in_threadpool)
  OpenClaw Gateway -> POST /openclaw/webhook
  Discord Bot (separate process: src/discord_bot.py)
  CLI (src/main.py -> LegalAgent directly)
    -> src/runtime.py (shared lazy singleton with threading.Lock)
    -> db_sync.wait_ready(300s) [Chroma mode only]
    -> LangGraph StateGraph Agent (src/agent.py, SqliteSaver checkpointer)
         1. route_intent (regex greeting first, then LLM -> "legal" vs "chat")
         2. transform_query (JSON via _extract_json_object):
              - standalone_question (formal self-contained Thai query)
              - legal_search_queries (max 4 statutory search queries)
         3. retrieve (src/retriever.py):
              - Dense Vector: core_db (k=200) + recent_db (k=50)
              - Aspect Vector: k=15 per extra query, inject top 2
              - Fallback: expand_legal_phrases() only if LLM returns no extra queries
              - Unwrap IAPP JSON natural_text before BM25
              - detect_target_law() hard filter when explicit law name is in question
              - Thai BM25 (PyThaiNLP) + Weighted RRF (0.7 vector / 0.3 BM25)
         4. grade_docs (optional; AGENT_GRADE_DOCS=0 default to save 1 LLM call)
         5. generate (src/llm_client.py, Legal Counselor prompt):
              - Failover chain: groq -> unorouter -> mistral -> ollama
              - Retry 1x on transient 429/timeout/5xx; skip immediately on 401/404
    -> Fail-safe Persistence & Analytics:
         Firestore: chat_sessions/<id> (single doc, rolling 10 turns)
         BigQuery: rag_law_query.queries (append-only analytics row)
```

### B. Offline Data & Ingestion Flow
```text
Sources:
  1. ocs-krisdika (Hugging Face) -> src/ingest_core.py
  2. iapp_2025 (OCR JSON/local) -> src/ingest_recent.py
  3. Ratchakitcha (HF or api.soc.go.th) -> src/crawl_ratchakitcha.py (PDF -> PyMuPDF + SHA-256 dedupe SQLite)
    -> ThaiLawSectionSplitter (attaches law title + section + part header + metadata)
    -> Embeddings (paraphrase-multilingual-MiniLM-L12-v2, 384-dim)
    -> ChromaDB (local) or Pinecone Serverless (cloud: thai-law, namespaces core_law / recent_law)
    -> Migration helper: scripts/migrate_chroma_to_pinecone.py
```

---

## 2. Verified Tech Stack, Databases & Services

| Layer | Verified Technologies |
| :--- | :--- |
| **Agent & RAG** | `langgraph`, `langgraph-checkpoint-sqlite`, `langchain`, `langchain-community`, `langchain-huggingface`, `langchain-chroma`, `langchain-pinecone`, `langchain-ollama`, `langchain-openai`, `langchain-anthropic`, `langchain-google-genai` |
| **Embeddings & NLP** | `sentence-transformers` (`paraphrase-multilingual-MiniLM-L12-v2`, 384-dim, cosine), `transformers`, `onnxruntime`, `pythainlp` (Thai BM25 tokenization), `numpy<2.0.0` |
| **Web / API / Channels** | `fastapi`, `uvicorn[standard]`, `pydantic`, `httpx` (direct LINE Messaging API), `discord.py>=2.3.0`, Vanilla HTML/CSS/JS + `marked@15.0.7` (WCAG AA Web UI, TH/EN, Light/Dark, 6 fonts lazy-loaded) |
| **Ingestion & Eval** | `pymupdf`, `datasets`, `pandas`, `pyarrow`, `schedule`, `WangchanX-Legal-ThaiCCL-RAG` (LLM-as-a-Judge in `src/evaluate.py`) |
| **Vector Stores** | **Pinecone Serverless** (`thai-law`: `core_law` / `recent_law`, ~660K vectors / ~1.93 GB inside 2 GB Starter tier) or **ChromaDB** (`chroma_db/`, GCS rsync snapshot `gs://chroma-db-law`) |
| **SQL / NoSQL / Warehouse** | SQLite (`sessions.sqlite` checkpointer `/tmp/sessions.sqlite` on Cloud Run, `crawl_dedupe.sqlite` SHA-256 dedupe), **Cloud Firestore** (`rag-law-db`, single-doc rolling 10 turns), **BigQuery** (`rag-law-509304.rag_law_query.queries`) |
| **Cloud & LLMs** | GCP Cloud Run (Docker `python:3.11-slim`, 2 GiB RAM for Pinecone / 4 GiB for Chroma), Secret Manager (`env_law`), Groq (`openai/gpt-oss-120b`), UNOROUTER (`k2-horizon:free`), Mistral (`mistral-small-latest`), OpenRouter, Cloudflare Workers AI, Ollama |

---

## 3. File Responsibilities (`Where Things Live`)
- **Core Runtime:** `src/config.py` (central env & Secret Manager parser), `src/runtime.py` (lazy singleton + `db_sync.wait_ready` + fail-safe Firestore/BigQuery), `src/agent.py` (LangGraph `StateGraph`, `LEGAL_TRANSFORM_PROMPT`, `_extract_json_object`, `SqliteSaver`), `src/retriever.py` (Multi-Aspect Vector + PyThaiNLP BM25 + Weighted RRF + `detect_target_law` + `expand_legal_phrases` fallback), `src/llm_client.py` (provider factories, failover/retry, Legal Counselor prompt), `src/thai_law_splitter.py` (Thai statutory regex splitter).
- **Entrypoints & Channels:** `src/server.py` (FastAPI + background model preload + mounts LINE/OpenClaw), `src/web/index.html`, `src/line_bot.py` (`X-Line-Signature`, `run_in_threadpool`, `webhookEventId` TTL 600s dedup, Reply + Push fallback), `src/discord_bot.py` (separate process, `DISCORD_HEALTH_PORT=8080`, `--min-instances 1 --no-cpu-throttling`), `src/openclaw_bridge.py`, `src/main.py` (CLI).
- **Data, Ingestion & Tests:** `src/db_sync.py`, `src/firestore_db.py`, `src/analytics.py`, `src/ingest_core.py`, `src/ingest_recent.py`, `src/crawl_ratchakitcha.py`, `src/evaluate.py`, `scripts/migrate_chroma_to_pinecone.py`, `tests/test_query_transform_and_retriever.py` (12 unit tests), `src/test_section_splitter.py`, `src/test_line_webhook.py`.

---

## 4. Key Engineering Decisions, Trade-offs & Known Limitations
1. **Embedding model baked into Docker image:** Avoids downloading ~470 MB on cold start (1-2 min, which would exceed LINE reply token timeout) so Cloud Run can stay at `--min-instances 0`.
2. **LINE in-request execution (not background task):** Cloud Run default `--cpu-throttling` freezes CPU right after HTTP 200, silently killing background tasks. Switched to `run_in_threadpool` inside the request and added `_already_seen(webhookEventId)` (TTL 600s) to deduplicate LINE retries.
3. **`AGENT_GRADE_DOCS=0` by default:** Skips 1 extra LLM grading call (~30-50s saved on slower free-tier models) and enforces strict "insufficient context" grounding inside the Legal Counselor generation prompt instead (toggleable via `AGENT_GRADE_DOCS=1`).
4. **Weighted RRF (`0.7` Vector / `0.3` BM25):** Lowers BM25 weight so broad Thai words (e.g., "ประกัน" in "ตัวประกัน") do not pull wrong statutes ahead of semantic matches.
5. **Fitting 660K vectors into Pinecone 2 GB Free Tier:** Kept 100% of core Thai codes from enactment; filtered specialized acts/decrees to B.E. 2538+ plus B.E. 2568 Royal Gazette updates (`~1.93 GB`).
6. **Firestore single-document rolling window (10 turns):** Keeps session reads to 1 read per session (`save_turn` still does 1 read before write to append).
7. **Known Limitations:** `/tmp/sessions.sqlite` on Cloud Run is ephemeral on container recycle (Firestore saves history but does not yet re-seed `SqliteSaver` on restart); Google Gemini is disabled in `config.py` because free API keys now require billing.

---

## 5. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์)

**Q1: ทำไมต้องเขียน `thai_law_splitter.py` เอง แทนที่จะใช้ `RecursiveCharacterTextSplitter` ทั่วไป?**
- **เฉลย:** ตัวตัดข้อความทั่วไปตัดกลางประโยคหรือแยกเลขมาตราออกจากเนื้อหา ทำให้ตอน retrieve ได้เนื้อความแต่ไม่รู้ว่าอยู่กฎหมายฉบับไหนหรือมาตราอะไร `thai_law_splitter.py` ใช้ regex จับหัวมาตราทุกรูปแบบของกฎหมายไทย (เลขอารบิก/เลขไทย `มาตรา 5`, `มาตราที่ 7/1`, `มาตรา ๓๙`, `ข้อที่ 5`, ทวิ/ตรี/จัตวา) ไม่ตัดกลางคำ และแปะ header (`ส่วนของ: มาตรา X`) + metadata (`title`, `section_id`, `hierarchy_level`, `publish_date`) ลงทุก chunk

**Q2: ทำไมใช้ Weighted RRF `0.7` Vector / `0.3` BM25 และทำไมต้องมี `transform_query`?**
- **เฉลย:** ผู้ใช้ถามด้วยภาษาพูดหรือสแลงไทยซึ่งไม่ตรงศัพท์กฎหมาย `transform_query` แปลงเป็น `standalone_question` + `legal_search_queries` (สูงสุด 4 query) ก่อนค้น (โดยมี `expand_legal_phrases()` เป็น rule-based fallback ถ้า LLM พัง) ส่วน RRF ให้น้ำหนัก Vector `0.7` และ PyThaiNLP BM25 `0.3` เพื่อกันคำภาษาไทยกว้างๆ เช่น "ประกัน" (ในคำว่า "ตัวประกัน") ไปดึง พ.ร.บ.ประกันภัย ขึ้นมาผิดบริบท

**Q3: ทำไม LINE webhook ถึงเปลี่ยนจาก Background Task มาประมวลผลแบบ In-Request?**
- **เฉลย:** บน Cloud Run โหมด default (`--cpu-throttling`) ทันทีที่ตอบ HTTP 200 ระบบจะตัด CPU ทำให้ background task ค้างหรือหายไป จึงย้ายมารันใน `run_in_threadpool` ภายใน request เดียว เพื่อให้ได้ CPU เต็มที่ และกัน LINE retry ซ้ำด้วย cache `webhookEventId` TTL 600 วินาที พร้อมฝังโมเดล embedding (~470 MB) ไว้ใน Docker image เพื่อไม่ให้ cold start เกินเวลา LINE reply token

**Q4: จัดการยังไงให้ฐานกฎหมาย ~660,000 vectors อยู่ภายใต้โควตาฟรีของ Pinecone 2 GB และรันได้บน Free Tier?**
- **เฉลย:** (1) แบ่งกลยุทธ์ข้อมูล: เก็บประมวลกฎหมายแม่บทครบทุกปี, คัด พ.ร.บ./กฎกระทรวงเฉพาะทางตั้งแต่ปี พ.ศ. 2538 ขึ้นไป, และอัปเดตกฎหมายใหม่ลง `recent_law` รวม ~660K vectors (~1.93 GB) (2) ใช้ Multi-LLM Failover Chain (`groq -> unorouter -> mistral -> ollama`) โดยข้ามทันทีถ้าเจอ 401/404 และ retry 1 ครั้งสำหรับ 429/timeout (3) ปิด `AGENT_GRADE_DOCS=0` เป็น default เพื่อลด latency 1 LLM call (4) เก็บประวัติ Firestore แบบ single-document rolling 10 turns

**Q5: ถ้าต้องพัฒนาต่อใน Production จริง อะไรคือจุดอ่อนที่รู้ตัวตอนนี้?**
- **เฉลย:** (1) `SqliteSaver` บน Cloud Run อยู่ที่ `/tmp/sessions.sqlite` ซึ่งหายเมื่อ container recycle — ตอนนี้บันทึกประวัติลง Firestore แล้วแต่ยังไม่ได้โหลดกลับมา re-seed ตอนเปิด session ใหม่ (2) ควรเพิ่ม Observability เช่น Langfuse เพื่อวัด latency ราย node และจุดที่ failover ทำงาน (3) ควรใช้ Ragas/DSPy วัด Faithfulness และ Context Relevance เป็นระบบมากขึ้น
