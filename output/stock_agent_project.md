# Multi-Agent Financial Research Assistant (`SM_Stock_AIAgent`) - Project Knowledge Base

> **Engagement:** Personal Project | Autonomous Agents & Quantitative Analytics  
> **Period:** Dec 2025 - Sep 2026  
> **GitHub:** `github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old`  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/SM_Stock_AIAgent`

---

## 1. System Architecture Flow

```text
Channels: LINE (/callback) | Web Chat | Discord Bot
  -> Shared Command Layer (src/chat_service.py)
  -> Webhook API (instant HTTP 200 ack + 30s press-debounce lock)
  -> Job Queue (Redis/RQ in prod; local thread-pool fallback in dev) <-- Schedule Dispatcher (APScheduler)
  -> Market Snapshot Service (Thai-first: Settrade Open API -> Yahoo -> Local Cloudflare-Tunnel Relay)
  -> Firestore Cache (market_snapshots 15-min TTL, financial_cache 24-h TTL)
  -> Parallel Specialist Agents (versioned Markdown souls in src/agents/souls/ + Pydantic v2 contracts):
       |-- NewsContextAgent (ranks news with provenance [1][2] URL citations)
       |-- FundamentalTechnicalAgent (interprets pure-Pandas indicators; never computes math)
       -> PersonalizedAdviceAgent (three-bucket reasons + user style/risk profile)
       -> RiskEvidenceReviewer Gatekeeper (approve / revise / reject; blocks stale data & guarantee language)
  -> Renderers (LINE Flex Market Brief + Financials cards, Web HTML) -> Idempotent Push (X-Line-Retry-Key UUID)
```

## 2. How It Was Built & Key Engineering Decisions
- **Deterministic Math Over LLM Math (`src/analysis/`):**
  - `indicators.py`: pure Pandas RSI-14, SMA-20/50, 30-day volatility, support/resistance (30-day swing low/high), 52-week range.
  - `financial_ratios.py`: D/E, net margin, ROE, P/B computed from raw balance-sheet data with Thai formula derivations.
  - The LLM only interprets precomputed numbers to prevent arithmetic errors and fabricated prices.
- **Independent Risk & Evidence Reviewer Gate:** A separate compliance agent blocks unsupported claims, stale snapshots (>15 min), and forbidden phrases ("การันตี", "กำไรแน่นอน") before any card reaches the user.
- **8-Provider Free-Tier LLM Failover Chain (`src/llm_providers.py`):**
  - Order: `groq -> cerebras -> mistral -> cloudflare -> openrouter -> unorouter -> router9 -> ollama` (unconfigured keys skipped automatically).
  - **404 Self-Healing:** When a configured model name is deprecated/renamed, the client fetches the live `/models` endpoint, picks the closest match, and caches it.
  - Strict Pydantic v2 validation: malformed JSON falls through to the next provider or deterministic fallback.
- **Triple-Layer Idempotency & UX Guarantees:** Instant webhook ack + 30-second per-user/action/symbol debounce lock + canonical-UUID `X-Line-Retry-Key` tracked in Firestore `report_deliveries` prevents duplicate AI calls and duplicate LINE pushes. Uses native LINE `...` loading animation and 1-tap `clipboard` actions.
- **Swappable Persistence (`src/store.py`):** Migrated from Supabase/PostgreSQL + SQLAlchemy to Firestore (`agent-stocks`, lazy init for fast Cloud Run cold starts) with an automatic `DATA_BACKEND=memory` fallback for offline unit tests (`unittest`).
- **Cloud IP Block Workaround (`src/data_relay_agent.py`):** Exposes a local home-machine data fetcher via Cloudflare Tunnel (`DATA_RELAY_URL`) to bypass cloud-IP blocks on Finnhub/Yahoo from GCP.

## 3. Three-Bucket Evidence & Progressive Disclosure
- Every recommendation separates reasoning into **`[จากข่าว]` News**, **`[จากงบ]` Financial statements**, and **`[จากสถิติ]` Statistics**.
- Traffic-light tags (`Positive` / `Negative` / `Watch`) keep cards scannable.
- Primary `[Report]` card shows executive summary; deep ratios and indicators load on demand via `[Financials]`.

## 4. Verified Tech Stack
- **Core & Messaging:** Python 3.11, Flask 3 + Gunicorn, Pydantic v2, `line-bot-sdk`, `discord.py`, APScheduler, QuickChart (30-day sparklines).
- **AI & Orchestration:** LangGraph (`report_workflow.py`), custom Markdown persona souls (`src/agents/souls/`), Groq, Cerebras, Mistral, Cloudflare Workers AI, OpenRouter, UnoRouter, 9Router, Ollama, `google-genai`.
- **Data & Cloud:** Pandas, `yfinance`, Settrade Open API, Finnhub, FMP, Google News RSS, Redis + RQ (optional), Google Cloud Firestore (`agent-stocks`), Docker, GCP Cloud Run (scale-to-zero), Secret Manager (`ENV_FILE` / `ENV_STOCKS`), Cloudflare Tunnel.

## 5. Key Source Files
- `src/app.py`, `src/chat_service.py`, `src/llm_providers.py`, `src/store.py`, `src/workflows/report_workflow.py`, `src/agents/souls/*.md`, `src/analysis/indicators.py`, `src/analysis/financial_ratios.py`, `src/analysis/news_cleaning.py`, `src/data/market_snapshot_service.py`, `src/tasks/worker.py`, `src/reporting/line_report_renderer.py`.
