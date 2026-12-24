# Thai Legal Advisory Assistant (RagLaw) - Project Knowledge Base

> **Engagement:** Personal Project | Hybrid RAG & LLMs  
> **Period:** Mar 2026 - Sep 2026  
> **GitHub:** `github.com/kwankhaosiva-repo/RAG_Local_Law-old`  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/RagLaw`  
> **Live Service:** `https://rag-law-226111202600.asia-southeast1.run.app` (Cloud Run, `asia-southeast1`)

---

## 1. System Architecture & Multi-Channel Flow

```text
Channels: Web Chat UI (FastAPI /) | LINE (/line/webhook) | OpenClaw (/openclaw/webhook) | Discord Bot (separate process) | CLI
  -> Shared Runtime (src/runtime.py)
  -> LangGraph StateGraph Agent (src/agent.py, SqliteSaver multi-turn checkpointer)
       1. Route Intent (legal question vs casual chat)
       2. Statutory Query Transformation (colloquial Thai/slang -> standalone legal question + formal statutory terms)
       3. Hybrid Retrieval: Vector Search (multilingual MiniLM 384-dim) + Thai BM25 (PyThaiNLP) -> RRF reranking
       4. Doc Relevance Grader (filters irrelevant chunks to reduce hallucination)
       5. Expert Legal Generation (quote section first -> "สรุป:" -> refuse to invent section numbers)
  -> LLMClient Failover Chain (groq -> unorouter -> mistral -> ollama)
  -> Persistence & Analytics: Firestore (rag-law-db) + BigQuery (rag_law_query.queries)
```

## 2. How It Was Built & Key Engineering Decisions
- **Hierarchical Legal Splitter (`src/thai_law_splitter.py`):** Standard character chunkers break Thai legal sections mid-sentence. Built a regex splitter handling Arabic and Thai numerals (`มาตรา 5`, `มาตราที่ 7/1`, `มาตรา ๓๙`, `ข้อที่ 5`, ทวิ/ตรี/จัตวา), injecting metadata (`title`, `section_id`, `hierarchy_level`, `publish_date`) and prefixing each chunk with its law title and section header.
- **Fitting 660K+ Vectors in Pinecone Free Tier (2 GB):**
  - Kept 100% of 5-6 core codes (Civil & Commercial, Criminal, Civil Procedure, Criminal Procedure, Revenue, Land) from B.E. 2470+ to present.
  - Filtered specialized acts/decrees to B.E. 2538+ (contemporary law) plus 2568 `recent_law` Royal Gazette announcements (~660K vectors, ~1.93 GB).
- **ChromaDB vs Pinecone Mode (`VECTOR_STORE`):** ChromaDB (~5 GB local disk) requires background `rsync` from GCS (`gs://chroma-db-law`) and 4 GiB RAM on Cloud Run. Pinecone Serverless eliminates cold-start download and runs cleanly on 2 GiB RAM.
- **Automated Weekly Ratchakitcha Crawler (`src/crawl_ratchakitcha.py`):** Pulls PDFs from Open Law Data Thailand on Hugging Face (`hf` default, no token) or official `api.soc.go.th` (`api`), extracts via PyMuPDF, chunks via `thai_law_splitter`, deduplicates by hash (`title + publish_date`), and ingests into `recent_law`.
- **Multi-LLM Failover (`src/llm_client.py`):** Deterministic errors (invalid key / 404) skip immediately with zero wasted retry; transient errors (429 / timeout) retry once with backoff before forwarding the exact same prompt+context to the next provider.
- **LINE Timeout Handling:** `/line/webhook` verifies `X-Line-Signature`, returns HTTP 200 immediately (LINE times out at 2s), and runs LLM processing in the background (Reply API first, Push API fallback).
- **Evaluation:** `src/evaluate.py` runs LLM-as-a-Judge accuracy checks against `WangchanX-Legal-ThaiCCL-RAG`.

## 3. Verified Tech Stack
- **Core & Orchestration:** Python, LangGraph (`StateGraph`, `SqliteSaver`), LangChain, FastAPI, Vanilla JS Web UI (TH/EN UI toggle, themes, citation cards).
- **Retrieval & Storage:** Pinecone Serverless (`thai-law` index: `core_law`/`recent_law`) or ChromaDB local, HuggingFace Multilingual MiniLM (384-dim, cosine), PyThaiNLP (Thai tokenization for BM25), Reciprocal Rank Fusion (RRF).
- **LLMs & Ingestion:** Groq (`openai/gpt-oss-120b`), OpenRouter, UNOROUTER, Mistral, OpenAI/Anthropic/Google (optional), Ollama (local), PyMuPDF + `requests`.
- **Channels & Cloud:** LINE Messaging API, `discord.py` (separate Cloud Run service with `--min-instances 1 --no-cpu-throttling`), OpenClaw webhook, Docker, GCP Cloud Run, Secret Manager (`env_law`), Firestore (`rag-law-db`), BigQuery (`rag_law_query`), GCS (`chroma-db-law`), Cloud Build.

## 4. Key Source Files
- `src/agent.py`, `src/runtime.py`, `src/thai_law_splitter.py`, `src/llm_client.py`, `src/crawl_ratchakitcha.py`, `src/server.py`, `src/line_bot.py`, `src/discord_bot.py`, `src/firestore_db.py`, `src/analytics.py`, `src/evaluate.py`, `scripts/migrate_chroma_to_pinecone.py`.
