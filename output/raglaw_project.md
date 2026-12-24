# Thai Legal Advisory Assistant (RagLaw) — Project Knowledge Base

> **Engagement:** Personal Project • Hybrid RAG & LLMs  
> **Period:** Mar 2026 – Sep 2026  
> **GitHub:** `github.com/kwankhaosiva-repo/RAG_Local_Law-old`

---

## 1. System Overview & Tech Stack
- **Architecture:** Multi-channel Thai legal RAG chatbot (Web UI, LINE Messaging API, Discord, OpenClaw, CLI) powered by a shared LangGraph `StateGraph` agent (`SqliteSaver` multi-turn memory).
- **Tech Stack:** Python, LangGraph, LangChain, Pinecone Serverless (or ChromaDB local), HuggingFace Multilingual MiniLM embeddings (384-dim), PyThaiNLP BM25, Reciprocal Rank Fusion (RRF), FastAPI, Docker, Google Cloud Run, Cloud Firestore (`rag-law-db`), BigQuery (`rag_law_query`), GCP Secret Manager, PyMuPDF (`Ratchakitcha` weekly crawler).

## 2. Key Engineering Highlights
- **660,000+ Legal Text Vectors:** Indexed Supreme Court rulings, Civil/Commercial Code, and Criminal Code using custom regex-based hierarchical statutory chunking (`thai_law_splitter`).
- **Statutory Query Transformation & Hybrid Retrieval:** Translates informal/colloquial Thai queries into formal statutory search queries prior to hybrid dense + BM25 retrieval fused via RRF and filtered by an LLM relevance grader to reduce hallucinations.
- **Multi-LLM Failover Routing:** Automatic failover across 4+ cloud LLM providers (`OpenRouter`, `UNORouter`, `Groq`, `Mistral`, `Ollama` local fallback) deployed on GCP Cloud Run.
