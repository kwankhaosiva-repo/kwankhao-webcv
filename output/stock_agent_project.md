# Multi-Agent Financial Research Assistant (`SM_Stock_AIAgent`) - Project Knowledge Base

> **Engagement:** Personal Project | Multi-Asset AI Agents & Quantitative Analytics  
> **Period:** Dec 2025 - Dec 2026 (`branch: improve`, deployed on `main` / GCP Cloud Run `asia-southeast1`)  
> **GitHub:** `github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old`  
> **Source Repo:** `/Users/kwankhaos/Desktop/Personal Projects/SM_Stock_AIAgent`  
> **Upstream Doc:** `docs/architecture-and-resume-summary.md` (updated 2026-12-24)

---

## 1. End-to-End Architecture Flow

```text
LINE User / Web / Discord -> Webhook (Cloud Run Flask + Gunicorn gthread)
Cloud Scheduler (0 * * * *, Asia/Bangkok) -> POST /cron/trigger (sync=True)
  -> Dispatcher (Asia/Bangkok) -> Firestore (agent-stocks) due schedules
  -> process_stock_list -> MarketSnapshotService (15-min cache)
       |-- Prices/Fundamentals: Yahoo / Settrade Open API / Cloudflare-Tunnel Relay / FMP
       |-- News: Finnhub (2h cache) + Google News RSS (asset-aware, when:3d/7d)
  -> analyze_news
       |-- Investment Framework & Deterministic Risk Math (src/analysis/investment_framework.py)
       |-- Macro: FRED API (DFII10, DTWEXBGS; 24h cache, 2 req/day system-wide)
       |-- Crypto: CoinGecko Demo (MCap/FDV/Supply) + DefiLlama (TVL; 6h cache)
       |-- Multi-Provider LLM Failover Router (Groq, Cerebras, Mistral, Cloudflare, OpenRouter, UnoRouter, Ollama)
       -> LineReportRenderer (Flex cards, clipboard copy) -> Push / Reply
```

## 2. New Logic: Multi-Asset Investment Framework & Risk Sizing (`src/analysis/investment_framework.py`)
- **Asset-Class Detection (`detect_asset_class`):** Routes tailored questions and data inputs across **Stocks** (`long_term`, `short_term`, `balanced`), **Gold** (`GC=F`, `XAUUSD=X`, `GLD`), **Forex** (`USDTHB=X`, `USDJPY`), **Bitcoin** (`BTC-USD`, `IBIT`), and **Altcoins** (`ETH-USD`, `SOL-USD`).
- **Horizon Mapping (`resolve_horizon`):** Maps user LINE settings (`investment_goal`, `core_strategy`) to `long_term`, `short_term`, or `balanced`.
- **Deterministic Risk Plan (`compute_risk_plan`):** Keeps all trade math out of the LLM:
  - *Stop-Loss:* 30-day support when `1.5%-15%` below entry; otherwise volatility fallback clamped to `3%-8%`.
  - *Take-Profit:* 30-day resistance when `R:R >= 1.2`; otherwise `R:R 1:2`.
  - *Position Sizing (1-2% rule):* `max_units = min(max_loss / (entry - stop_loss), budget / entry)`. Stocks floor to integers; Gold/Forex/Crypto allow up to 4 decimals; prices `< 2.0` format to 4 decimal places.
- **Upgraded Indicators (`src/analysis/indicators.py`):**
  - Switched **RSI(14)** from SMA to **Wilder's Smoothing** (`ewm(alpha=1/14)`) to match TradingView/Yahoo Finance.
  - Switched volatility to annualized log-return std (`sqrt(252)`).
  - Added **Relative Volume (`volume_ratio`)**, EMA20/50/200, MACD(12/26/9), Bollinger Bands(20, 2sigma), OBV.
- **Asset-Aware News Pipeline (`src/analysis/news_cleaning.py`):** Recency filters (`when:3d` for gold/forex/crypto/macro, `when:7d` for stocks), deduplication fingerprint, regex word-boundary (`\b...\b`) impact scoring, and ISO-8601 `Z` / RFC-2822 timestamp tiebreaking.

## 3. Shared Global Firestore Caching (Zero-Cost / Free Tier)
Shared across all users to prevent API rate limits:
| Source | Firestore Doc Key | TTL | Max Calls/Day |
| --- | --- | :---: | --- |
| FRED Macro (`DFII10`, `DTWEXBGS`) | `macro_fred` | 24h | 2 calls/day system-wide |
| CoinGecko Demo (MCap, FDV, Supply) | `crypto_<coin_id>` | 6h | 4 calls/coin/day |
| DefiLlama (All Chains TVL) | `defillama_chains` | 6h | 4 calls/day system-wide |
| Finnhub News (US equities) | `news_finnhub_<SYMBOL>` | 2h | 12 calls/stock/day |
| Financial Statements (Yahoo / FMP) | `<SYMBOL>` | 24h | 1 call/stock/day |
| Market Snapshot (Price + Chart) | `market_snapshots/<SYMBOL>` | 15m | Shared across users |

## 4. Major Production Bugs Fixed (Root Causes)
1. **Cloud Run Scheduler dropped LINE pushes:** Background thread froze after HTTP 200; added `sync=True` on `/cron/trigger`.
2. **UTC/ICT timezone drift (7h):** Converted `last_run` with `.astimezone(tz)` before date/hour comparisons.
3. **Multi-stock digest crash (`AttributeError`):** `advice` returned `list` while digest expected `dict`; added `_extract_outlook()`.
4. **100x Dividend Yield bug (`31.0%` vs `0.31%`):** Newer `yfinance` returns percentage; switched to `dividendRate / price * 100`.
5. **Firestore 400 Reserved Doc ID:** Renamed `__MACRO_FRED__` / `__CRYPTO_*__` to `macro_fred`, `crypto_*`, `news_finnhub_*`.
6. **Inverted news ranking & false positives:** Fixed sort tuple tiebreaker, added `\b...\b` word boundaries (stopped `war` matching `forward` and `sec` matching `sector`), fixed ISO `Z` parsing.
7. **Digest outlook color & rounding bugs:** Added `Negative`/`Mixed` keys to `OUTLOOK_CONFIG`; fixed BTC rounding to 0 units and Forex 2-decimal truncation.
8. **`/debug/config` false EMPTY LLM keys:** Fixed truthy string short-circuit in `src/app.py` (reads `Config.*` directly).

## 5. Verified Tech Stack & Test Evidence
- **Runtime & Cloud:** Python 3.11, Flask, Gunicorn (`gthread`, 1 worker, 8 threads), GCP Cloud Run (`512MiB`, `min-instances=0`), Cloud Scheduler (`0 * * * *`), Firestore (`agent-stocks`), Secret Manager (`env_stocks`).
- **Data & AI:** `yfinance`, Settrade Open API, FMP, Finnhub, Google News RSS, **FRED API**, **CoinGecko Demo**, **DefiLlama**, Pandas, multi-provider free-tier LLM failover (`Groq`, `Cerebras`, `Mistral`, `Cloudflare`, `OpenRouter`, `UnoRouter`, `Ollama`).
- **Verification:** **64 passed, 0 failed** (`pytest tests/ -q`); live Cloud Run `/cron/trigger?force=true` pushed LINE in `24.21s` and deduped rerun in `0.13s` (`processed: 0`).

## 6. Known Free-Tier Limitations
- No permanently free API yet for SET foreign/institutional net flow, daily BTC Spot ETF net flow, token unlock schedules, on-chain exchange inflow/outflow, or central-bank gold purchases (covered via daily news instead).
