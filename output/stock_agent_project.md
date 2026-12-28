# Multi-Agent Financial Research Assistant (`SM_Stock_AIAgent`) - Project Knowledge Base & Interview Key

> **Engagement:** Personal Project | Multi-Asset AI Agents & Quantitative Analytics  
> **Period:** Dec 2025 - Dec 2026 (`main` commit `3965933`, deployed on GCP Cloud Run `asia-southeast1`)  
> **GitHub:** `github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old`  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/SM_Stock_AIAgent`  
> **Live Service:** `https://agent-stocks-service-1025686285464.asia-southeast1.run.app`

---

## 1. Architecture & Execution Paths

Two execution paths coexist in the repository:
1. **Primary Production Path (LINE `[Report]` + Cloud Scheduler):** Calls `MarketSnapshotService` + `analyze_news()` directly for sharper Thai synthesis with strict JSON contracts and deterministic metrics.
2. **Secondary Path (Web / Discord Full Report):** `chat_service.py` executes the 4-agent **LangGraph `ReportWorkflow`** (`src/workflows/report_workflow.py`).

```text
LINE User -> /callback (line_webhook.py) -------------------+
Cloud Scheduler (0 * * * *, Asia/Bangkok)                   |
  -> POST /cron/trigger (sync=True) -> dispatcher.py -------+--> queue.py (sync / RQ / thread-pool)
                                                                   -> tasks/worker.py -> services.py
                                                                   -> MarketSnapshotService (15m Firestore cache)
                                                                        |-- Price: Settrade -> Relay -> Thai -> Yahoo
                                                                        |-- News: Finnhub (2h cache) -> Google News RSS
                                                                   -> analysis/news_analysis.py
                                                                        |-- investment_framework.py + indicators.py
                                                                        |-- FRED Macro (24h cache, 2 calls/day)
                                                                        |-- CoinGecko + DefiLlama (6h cache)
                                                                        |-- llm_providers.py (8-provider failover)
                                                                   -> LineReportRenderer (Anti-Slop Flex Cards)
                                                                   -> LINE Push + UUID Retry Key + report_deliveries idempotency
Web / Discord -> chat_service.py -> LangGraph 4-agent ReportWorkflow (secondary path)
```

---

## 2. Multi-Asset Investment Framework & Deterministic Math

Centralized in `src/analysis/investment_framework.py` and `src/analysis/indicators.py`:
- **5 Asset Classes:** Stocks (`Long`/`Medium`/`Short`), Gold (`GC=F`, `XAUUSD=X`, `GLD`), Forex (`USDTHB=X`, `USDJPY`), Bitcoin (`BTC-USD`, `IBIT`), Altcoins (`ETH-USD`, `SOL-USD`).
- **User Global Settings (`users/{user_key}`):** `investment_goal`, `core_strategy` (`Value`/`Growth`/`Dividend`/`DCA`/`Technical`/`AI-Auto`), `risk_appetite`, `portfolio_budget`, `risk_per_trade_pct` (`0 < pct <= 5.0`).
- **Deterministic Indicators (zero LLM math):**
  - **Wilder's RSI(14):** `ewm(alpha=1/14, adjust=False)` matching TradingView / Yahoo Finance.
  - **Annualized Volatility:** 30-day std of log returns (`std * sqrt(252) * 100`).
  - **Relative Volume (`volume_ratio`):** `latest_volume / 20d_avg_volume`.
  - **Rolling `VWAP20`:** 20-bar volume-weighted average price (`NaN`/negative volumes cleaned).
  - **Point of Control (`POC60`):** Highest-volume price bin across last 60 bars (12 bins), showing where most market cost basis sits.
  - Plus SMA/EMA(20/50/200), MACD(12/26/9), Bollinger Bands, OBV.
- **Risk Plan (`compute_risk_plan`):**
  - Reference price = latest market price (`ราคาล่าสุด`, explicitly framed as simulation rather than a buy-now order).
  - Stop-Loss = 30-day support when `1.5%-15%` below price; else volatility-calibrated fallback clamped `3%-8%`.
  - Take-Profit = 30-day resistance if `R:R >= 1.2`; else `R:R 1:2`.
  - Position Sizing (1-2% rule): `max_units = min(max_loss / (entry - stop_loss), budget / entry)`. Stocks use integer `floor`; BTC/Altcoin/Gold/Forex allow up to 4 fractional decimals; prices `< 2.0` auto-format to 4 decimals.
- **News Pipeline (`news_cleaning.py`):** Deduplicates by fingerprint, matches ASCII keywords with regex word boundaries (`\b...\b`), boosts macro news for gold/forex/BTC while prioritizing company news for stocks, filters `when:3d`/`when:7d`, and tiebreaks by RFC-2822 / ISO-8601 `Z` timestamp.

---

## 3. Verified Tech Stack, Caching & Services

| Layer | Technologies |
| :--- | :--- |
| **Runtime & Web** | Python 3.11, `Flask==3.0.0`, `gunicorn==21.2.0` (`gthread`, 1 worker, 8 threads, timeout 240s), Cloud Run (`512Mi`, `min-instances=0`, `timeout 300s`) |
| **Channels** | `line-bot-sdk>=3.5.0` (Flex, native `clipboard`, `/v2/bot/chat/loading/start`), `discord.py>=2.3.0`, Web HTML chat |
| **Data & AI** | `yfinance==1.4.0`, `pandas>=2.1.4`, `pydantic`, `requests`, `google-genai`, `langgraph>=1.0.0`, Settrade Open API, FMP, Cloudflare Tunnel Relay, **FRED API** (`DFII10`, `DTWEXBGS`), **CoinGecko Demo**, **DefiLlama**, **Finnhub**, Google News RSS, QuickChart |
| **8-Provider LLM Failover** | `groq` (`llama-3.1-8b-instant`) -> `cerebras` (`llama-3.3-70b`) -> `mistral` (`mistral-small-latest`) -> `cloudflare` -> `openrouter` -> `unorouter` -> `router9` -> `ollama` (404 `/models` self-healing; missing keys skipped; Gemini direct disabled due to billing) |
| **Storage & Queue** | **Cloud Firestore** (`agent-stocks`, in-memory `DATA_BACKEND=memory` for offline tests), optional Redis/RQ, APScheduler, GCP Cloud Scheduler (`0 * * * * Asia/Bangkok`), Secret Manager (`env_stocks`) |

### Shared Multi-Tier Firestore Cache
| Collection / Doc | TTL | Max External Calls |
| :--- | :---: | :--- |
| `market_snapshots/{SYMBOL}` | 15m | Shared across all users |
| `financial_cache/<SYMBOL>` | 24h | Balance sheet & income statement |
| `financial_cache/macro_fred` | 24h | **2 calls/day system-wide** (`DFII10`, `DTWEXBGS`) |
| `financial_cache/crypto_<coin_id>` | 6h | Max 4 calls/coin/day (CoinGecko MCap/FDV/Supply) |
| `financial_cache/defillama_chains` | 6h | Max 4 calls/day system-wide (all-chain TVL) |
| `financial_cache/news_finnhub_<SYMBOL>` | 2h | Max 12 calls/symbol/day |
| `action_locks/{user}_{action}_{symbol}` | 30s | Press debounce lock |
| `report_deliveries/{idempotency_key}` | Persistent | Prevents duplicate LINE pushes |

---

## 4. File Map & 12 Verified Production Bug Fixes
- **Live Path:** `src/app.py`, `src/config.py`, `src/store.py`, `src/api/line_webhook.py`, `src/tasks/{dispatcher,queue,worker}.py`, `src/services.py`, `src/data/{market_snapshot_service,financials_service}.py`, `src/data/providers/*`, `src/analysis/{investment_framework,indicators,financial_ratios,news_cleaning,news_analysis,chart_service}.py`, `src/llm_providers.py`, `src/reporting/{line_report_renderer,news_detail_renderer,indicator_view}.py`.
- **Secondary / Legacy:** `src/api/web_chat.py`, `src/chat_service.py`, `src/discord_bot.py`, `src/workflows/report_workflow.py`, `src/data_relay_agent.py`; Legacy unused by LINE live path: `src/analyzer.py`, `src/data/firestore_db.py`, `src/llm_service.py`.
- **12 Root-Cause Fixes Verified by `pytest tests/ -q` (65 passed, 0 failed):**
  1. Cloud Run froze CPU after HTTP 200 dropping cron pushes -> added `sync=True` on `/cron/trigger` (`--timeout 240`, `--attempt-deadline 300s`).
  2. `last_run` UTC/ICT 7h timezone drift -> `.astimezone(tz)` before date/hour match.
  3. Multi-stock digest crash (`list` vs `dict`) -> `_extract_outlook()`.
  4. 100x dividend yield bug (`31.0%` vs `0.31%`) -> `dividendRate / price * 100` first.
  5. Firestore `400` on reserved `__.*__` cache IDs -> switched to `macro_fred`, `crypto_*`, `defillama_chains`, `news_finnhub_*`.
  6. News ranking inverted + substring false positives (`war`/`sec`) -> fixed sort tuple + `\b...\b` regex + ISO `Z` parsing.
  7. Daily digest colored `Negative` amber -> added `Negative` (`#B42318`) and `Mixed` to `OUTLOOK_CONFIG`.
  8. BTC sizing rounded to `0` & Forex truncated -> fractional units + 4 decimals when price `< 2.0`.
  9. Mobile Flex card ambiguity -> 3-column stacked risk numbers (`ราคาล่าสุด`/`จุดตัดขาดทุน`/`เป้าอ้างอิง`), no decorative emojis, filtered empty flash after `[n]` strip.
  10. `poc60` silently dropped on `NaN` volume -> `vol_series.fillna(0.0).clip(lower=0.0)`.
  11. `/debug/config` showed empty LLM keys due to truthy placeholder -> check resolved `Config.*`.
  12. `src/worker.py` broken import (`prune_cache`) -> cleaned up.

---

## 5. Interview Q&A Answer Key (เฉลยเตรียมสัมภาษณ์)

**Q1: ทำไมเส้นทาง LINE `[Report]` กับ Scheduler ถึงไม่ใช้ LangGraph 4-Agent `ReportWorkflow` แล้ว?**
- **เฉลย:** จากการรันจริง `ReportWorkflow` ของ `FundamentalTechnicalAgent` ออกข้อความแบบ template ที่มีพาดหัวภาษาอังกฤษดิบและบางครั้งเอาข่าวไปปนในหมวด `[จากงบ]` จึงแยกให้ LINE `[Report]` และ Scheduler เรียก `MarketSnapshotService` + `analyze_news()` ตรงๆ ซึ่งเร็วกว่า คุม JSON contract ได้แน่นกว่า และสังเคราะห์ภาษาไทยได้คมกว่า โดยคง LangGraph ไว้สำหรับรายงานเต็มบน Web/Discord

**Q2: ทำไมไม่ให้ LLM คำนวณ RSI, P/E หรือ Position Sizing เอง?**
- **เฉลย:** เพื่อกำจัด hallucination ด้านตัวเลขทั้งหมด ทุกตัวชี้วัด (Wilder's RSI-14, annualized volatility, RVOL, VWAP20, POC60, ratios, stop-loss/take-profit, 1-2% position sizing) คำนวณแบบ deterministic ใน Python/Pandas ก่อน แล้วส่งเฉพาะตัวเลขที่ยืนยันแล้วให้ LLM ตีความและสรุปเป็นภาษาที่เข้าใจง่าย

**Q3: แก้ปัญหา Cloud Run กับ Cloud Scheduler ที่ยิง cron แล้ว LINE ไม่ส่งยังไง?**
- **เฉลย:** เพราะ Cloud Run scale-to-zero จะ freeze CPU ทันทีหลังตอบ HTTP 200 ทำให้ background thread ตายก่อนยิง `push_message()` วิธีแก้คือเพิ่ม `sync=True` บน `/cron/trigger` ให้รันจบภายใน HTTP request เดียว ตั้ง Gunicorn `--timeout 240` และ Cloud Scheduler `--attempt-deadline 300s` พร้อมเก็บ `report_deliveries` + `X-Line-Retry-Key` เพื่อกันการส่งซ้ำ

**Q4: ระบบคุมต้นทุน API และ Cloud ให้อยู่ใน Free Tier ยังไงเมื่อมีหลายผู้ใช้?**
- **เฉลย:** ใช้ Shared Multi-Tier Cache บน Firestore (`agent-stocks`, ฟรี 50k reads/20k writes ต่อวัน) โดยแชร์ cache ข้ามผู้ใช้ทุกคน: FRED Macro 24 ชม. (2 calls/วันทั้งระบบ), CoinGecko & DefiLlama 6 ชม., Finnhub News 2 ชม., งบการเงิน 24 ชม., และ Market Snapshot 15 นาที ส่วน LLM ใช้ 8-provider free-tier failover chain พร้อม 404 `/models` self-healing

**Q5: อะไรคือข้อจำกัดของ Free Tier ที่ยังมีอยู่ตอนนี้?**
- **เฉลย:** ยังไม่มี Free real-time API ถาวรสำหรับยอดซื้อขายต่างชาติ/สถาบันของ SET, ยอด net flow รายวันของ BTC Spot ETF, ตาราง token unlock ของ Altcoins, หรือ on-chain exchange inflow/outflow ปัจจุบันครอบคลุมผ่านข่าวรายวัน (`when:3d`) แทน
