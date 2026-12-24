# Multi-Agent Financial Research Assistant (`SM_Stock_AIAgent`) — Project Knowledge Base

> **Engagement:** Personal Project • Autonomous Agents & Quantitative Analytics  
> **Period:** Dec 2025 – Sep 2026  
> **GitHub:** `github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old`

---

## 1. System Overview & Tech Stack
- **Architecture:** Custom lightweight multi-agent equity analysis pipeline (OpenClaw `SOUL.md` + `AGENTS.md` persona architecture) delivering interactive LINE Flex Message cards, Web, and Discord reports.
- **Agents:** Fundamental + Technical Agent, News Context Agent, Personalized Advice Agent, Risk & Evidence Reviewer Gatekeeper.
- **Tech Stack:** Python, Pandas, FastAPI, RQ/Redis, Cloud Firestore (15-min snapshot cache), LINE Messaging API (Flex templates + native loading/clipboard actions), GCP Cloud Run, Secret Manager, resilient multi-provider free-tier LLM failover chain (`LLMService`).

## 2. Key Engineering Highlights
- **Deterministic Math Over LLM Math:** Technical indicators (EMA, RSI, Bollinger Bands, MACD, Volume Support) and financial ratios (D/E, P/E, Operating Margin) are computed deterministically in Python/Pandas (`src/analysis/`) to reduce mathematical errors from LLM-generated outputs.
- **Three-Bucket Evidence Synthesis:** Separates report reasoning into `[จากข่าว]` News, `[จากงบ]` Financial statements, and `[จากสถิติ]` Statistics with progressive disclosure across `[Report]` and `[Financials]` LINE Flex cards.
