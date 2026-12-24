# Kwankhao Sivasomboon
**Bangkok, Thailand** • (+66) 95-959-6921 • [Kwankhaosiva@gmail.com](mailto:Kwankhaosiva@gmail.com)  
[linkedin.com/in/kwankhao-sivasomboon](https://linkedin.com/in/kwankhao-sivasomboon) • [github.com/kwankhaosiva-repo](https://github.com/kwankhaosiva-repo) • [Portfolio](https://kwankhaosiva-repo.github.io/kwankhao-webcv/)

---

## Professional Summary
Data and AI engineer with hands-on experience in Python, SQL, data validation, and predictive modeling. Built automated MySQL/Playwright QA checks, geospatial scoring models, and local DuckDB analytics workflows for real estate and transportation data.

---

## Technical Skills
- **Programming & Data:** Python, SQL (MySQL, BigQuery), Pandas, NumPy, SciPy, MATLAB
- **Analytics & Modeling:** Predictive Modeling (Random Forest, Gradient Boosting), Time-Series Analysis, Feature Engineering, Relational Data Validation
- **Data Integration & Automation:** Data Ingestion & Automation, BigQuery, Cloud Firestore, MySQL, DuckDB, REST APIs, Playwright QA Auditing
- **Cloud & Tooling:** Docker, Google Cloud Run, Git, Jupyter Notebooks, Google Sheets Automation, QGIS

---

## Work Experience

### **Yourhome Platform** | AI Engineer  
*Bangkok, Thailand* • *Mar 2026 – Aug 2026*
- Benchmarked edge CPU vs. cloud GPU costs for a real-time vision system, showing projected savings of $750–$1,260/month at a 100-camera scale; prototyped attendance tracking projected to save ~34 minutes of manual HR check-in daily.
- Built multi-factor real estate scoring models using transit walking distances, amenity density, and price-per-sqm baselines, and maintained MySQL-to-Cloud Firestore data sync.
- Built a Python and Playwright validation suite across ~1,000 test cases to audit MySQL database records against reference formulas, cutting QA validation time from 3 hours to 30 minutes (6× faster).
- Built a voice search pipeline using Thai speech recognition and LLMs to map spoken requests into 25+ relational database filter parameters in ~2–3 seconds.

### **Sky Visual Imaging Venture (SKYVIV)** | Data & Geospatial Intern  
*Bangkok, Thailand* • *May 2024 – Jul 2024*
- Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield from multispectral and geospatial data.
- Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.

---

## Project-Based Experience

### **TELEWORK INTEGRATION COMPANY LIMITED** | AI Engineer (Project-based)  
*Bangkok, Thailand* • *Project engagements: Sep 2025 & Sep 2026 – Present*
- Built a local Windows service and desktop app to ingest binary 3D LiDAR streams from SICK TEMS hardware, store compact records (~20–50 KB/vehicle) in SQLite WAL with automated retention purging, and forward JSON telemetry to 6 downstream transport systems.
- Curated and balanced a Thai and Lao license plate dataset, achieving 99.42% character recall and 98.80% province accuracy across 8,296 validation crops (derived from 2,300+ manually annotated plates).
- Exported Lao recognition models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (~200ms/plate on CPU), logging detection records asynchronously to BigQuery and Cloud Firestore.
- Developing a computer vision module to detect vehicles crossing or straddling lane markings from highway camera images.

---

## Selected Technical Projects

### **TeleBI: Local AI Business Intelligence Assistant** | *Personal Project (Demo) • Dec 2026 – Present*  
- Built an MSSQL `.bak`-to-DuckDB ETL pipeline and local natural-language-to-SQL dashboard (Qwen3 14B, FastAPI) covering 200,000+ anonymized Weigh-In-Motion (`WIM`) records in a 71-column semantic view, with `sqlglot` read-only validation and fast SQL-based dashboard filters.

### **Financial Data Intelligence & Multi-Agent Research Bot** | *Quantitative Analytics & Caching*  
*Dec 2025 – Dec 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old)
- Built a Python/Pandas multi-asset analytics pipeline (Stocks, Gold, Forex, BTC, Altcoins) computing Wilder's RSI, log-return volatility, RVOL, financial ratios (D/E, P/E, Operating Margin), and deterministic 1–2% position sizing, delivered via LINE Flex reports.
- Designed shared Firestore caching (FRED macro 24h at 2 req/day, CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) and resolved data bugs (`yfinance` dividend yield scaling, UTC/ICT drift, Cloud Run cron freeze), backed by 64 automated tests.

### **Large-Scale Knowledge Retrieval & Text Analytics (RagLaw)** | *Information Retrieval & Vector Data*  
*Mar 2026 – Sep 2026* • [GitHub Repository](https://github.com/kwankhaosiva-repo/RAG_Local_Law-old)
- Indexed 660,000+ Thai legal text vectors on Pinecone Serverless using regex-based document chunking and hybrid search (dense vectors and BM25) to improve search accuracy.

---

## Education & Credentials
**Chulalongkorn University** | *Bachelor of Engineering in Survey Engineering* • *2021 – 2025*  
- **TOEIC:** 580 • **Languages:** Thai (Native)
