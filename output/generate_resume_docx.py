#!/usr/bin/env python3
"""
generate_resume_docx.py
Generates polished, ATS-friendly Microsoft Word (.docx) resumes
for Kwankhao Sivasomboon:
1. AI Engineer (2-Page Comprehensive)
2. AI Engineer (1-Page Concise Primary)
3. Data Analyst / Applied Data Scientist (1-Page Concise)
"""

import os
import shutil
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

# Colors
COLOR_PRIMARY = RGBColor(15, 23, 42)      # Slate 900 (Main text)
COLOR_MUTED = RGBColor(71, 85, 105)       # Slate 600 (Meta text, dates)
COLOR_ACCENT = RGBColor(30, 41, 59)       # Slate 800 (Headings)
COLOR_LINK = RGBColor(37, 99, 235)        # Blue 600 (Links)
HEX_BORDER = "CBD5E1"                     # Slate 300 (Dividers)


def add_bottom_border(paragraph, hex_color=HEX_BORDER, size="6"):
    """Adds a subtle bottom border to a paragraph in docx XML."""
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>\n'
        f'  <w:bottom w:val="single" w:sz="{size}" w:space="4" w:color="{hex_color}"/>\n'
        f'</w:pBdr>'
    )
    pPr.append(pBdr)


def set_keep_with_next(paragraph):
    """Ensures heading is never orphaned at the bottom of a page."""
    pPr = paragraph._p.get_or_add_pPr()
    pPr.append(parse_xml(f'<w:keepNext {nsdecls("w")}/>'))


# =============================================================================
# 1. AI ENGINEER (2-PAGE CANONICAL RESUME)
# =============================================================================
def create_resume_docx(output_path):
    doc = Document()

    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.50)
        section.bottom_margin = Inches(0.50)
        section.left_margin = Inches(0.58)
        section.right_margin = Inches(0.58)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(9.3)
    font.color.rgb = COLOR_PRIMARY

    rPr = style_normal.element.get_or_add_rPr()
    rFonts = parse_xml(f'<w:rFonts {nsdecls("w")} w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>')
    rPr.append(rFonts)

    tab_position = Inches(7.11)

    # HEADER
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    run_name = p_name.add_run("KWANKHAO SIVASOMBOON")
    run_name.font.size = Pt(18.5)
    run_name.font.bold = True
    run_name.font.color.rgb = COLOR_PRIMARY

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(7)

    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  ")
    r_c1.font.size = Pt(9)
    r_c1.font.color.rgb = COLOR_MUTED

    r_c2 = p_contact.add_run("linkedin.com/in/kwankhao-sivasomboon\n")
    r_c2.font.size = Pt(9)
    r_c2.font.color.rgb = COLOR_LINK

    r_c3 = p_contact.add_run("GitHub: ")
    r_c3.font.size = Pt(9)
    r_c3.font.color.rgb = COLOR_MUTED
    r_c4 = p_contact.add_run("github.com/kwankhaosiva-repo")
    r_c4.font.size = Pt(9)
    r_c4.font.color.rgb = COLOR_LINK

    r_c5 = p_contact.add_run("  •  Portfolio: ")
    r_c5.font.size = Pt(9)
    r_c5.font.color.rgb = COLOR_MUTED
    r_c6 = p_contact.add_run("kwankhaosiva-repo.github.io/kwankhao-webcv")
    r_c6.font.size = Pt(9)
    r_c6.font.color.rgb = COLOR_LINK

    def add_section_heading(title, space_before=6):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(space_before)
        p.paragraph_format.space_after = Pt(2.5)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="6")
        r = p.add_run(title.upper())
        r.font.size = Pt(10.5)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_item_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3.5)
        p.paragraph_format.space_after = Pt(1)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)

        r_left = p.add_run(left_title)
        r_left.font.size = Pt(9.8)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(8.8)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(1.5)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(8.8)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_bullet(text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.24)
        p.paragraph_format.first_line_indent = Inches(-0.14)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2.2)
        p.paragraph_format.line_spacing = 1.11

        r_bullet = p.add_run("•  ")
        r_bullet.font.bold = True
        r_bullet.font.color.rgb = COLOR_ACCENT

        r_text = p.add_run(text)
        r_text.font.color.rgb = COLOR_PRIMARY

    # 1. SUMMARY
    add_section_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(1)
    p_sum.paragraph_format.space_after = Pt(3.5)
    p_sum.paragraph_format.line_spacing = 1.12
    r_sum = p_sum.add_run(
        "AI Engineer experienced in designing and shipping computer vision pipelines, RAG applications, behavioral ETL systems, and backend AI services in Python. "
        "Focused on solving practical latency, cost, and data-quality constraints across edge CPUs and Google Cloud, from system architecture to automated testing."
    )
    r_sum.font.color.rgb = COLOR_PRIMARY

    # 2. SKILLS
    add_section_heading("Technical Skills")
    skills_data = [
        ("Programming & Data", "Python, SQL, Pandas, NumPy, MATLAB"),
        ("AI & Computer Vision", "PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime"),
        ("GenAI & Retrieval", "LLM Applications, RAG, LangGraph, Multi-Agent Systems, Ollama, Embeddings, BM25, Pinecone"),
        ("Backend, Data & QA", "FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, DuckDB, SQLite, BigQuery, Firestore, Playwright"),
    ]

    for category, skill_list in skills_data:
        p_sk = doc.add_paragraph()
        p_sk.paragraph_format.space_before = Pt(0)
        p_sk.paragraph_format.space_after = Pt(1.2)
        p_sk.paragraph_format.line_spacing = 1.08
        r_cat = p_sk.add_run(f"•  {category}: ")
        r_cat.font.bold = True
        r_cat.font.color.rgb = COLOR_ACCENT
        r_val = p_sk.add_run(skill_list)
        r_val.font.color.rgb = COLOR_PRIMARY

    # 3. WORK EXPERIENCE
    add_section_heading("Work Experience")

    add_item_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_bullet(
        "Designed an edge-to-cloud workplace monitoring PoC for a 100-camera and 100-worker requirement, moving pose and face recognition "
        "(YOLOv11-Pose via OpenVINO, ArcFace via ONNX, replacing dlib) onto local CPUs to avoid cloud GPU costs; validated across 2 live cameras (USB and RTSP) "
        "and 10 subjects using 8-angle enrollment, ByteTrack tracking, and a FastAPI/Firestore/Cloud Run dashboard."
    )
    add_bullet(
        "Solved slow local speech-to-text by building an async Thai/English voice search microservice on Cloud Run (Groq Whisper, Llama 3.3, Gemini fallback) "
        "with in-memory FFmpeg audio handling and hierarchical fuzzy matching against bundled location/project CSVs, mapping spoken queries into 42 structured search fields in ~2–3s."
    )
    add_bullet(
        "Replaced slow manual regression testing with a deterministic Python API and preprod MySQL audit suite (via SSH bastion and Secret Manager) "
        "validating 3 compatibility API versions across 846–876 test calls against local scoring logic, cutting validation time from 1–4 hours to 15–30 minutes "
        "after pivoting from unreliable LLM/Playwright UI automation."
    )
    add_bullet(
        "Consolidated production AWS RDS MySQL logs, GA4, and Search Console into an automated daily analytics pipeline on Cloud Run and Cloud Scheduler, "
        "adding 30-minute session grouping, memory slimming, compressed Firestore storage, and crawler filtering (removing up to 84.6% Googlebot noise on sampled days) for executive funnel reporting."
    )
    add_bullet(
        "Standardized multi-source real estate listings across 3 Cloud Run services and 5 Firestore databases, combining Gemini Vision "
        "(14-color room analysis, style classification, cover-photo ranking) with a deterministic rule-based fallback mapper, image deduplication, "
        "and a Firestore-cached multilingual SEO sitemap service (30+ pages indexed in GSC)."
    )

    add_item_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_bullet("Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.")
    add_bullet("Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data.")

    # PAGE BREAK
    doc.add_page_break()

    # 3B. PROJECT-BASED EXPERIENCE
    add_section_heading("Project-Based Experience", space_before=2)
    add_item_subheading(
        "TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)",
        "Project engagements: Sep 2025 & Sep 2026 – Present",
        "Bangkok, Thailand"
    )
    add_bullet(
        "Architected a local Windows background service and desktop app (.NET 8/C# and Python, AI-assisted, plus a Three.js web viewer) to ingest binary 3D LiDAR streams "
        "from internal SICK TEMS hardware, reconstruct 3D vehicle meshes, and forward JSON telemetry via a non-blocking queue to 6 downstream transport systems "
        "(weighing, speed, lane, axle, classification, LPR)."
    )
    add_bullet(
        "Designed compact raw storage (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand 3D/JSON generation so the software runs cleanly "
        "on GPU-less VMware edge hosts; validated standalone .exe builds before production handoff."
    )
    add_bullet(
        "Developed a 2-stage Thai and Lao license plate localization and perspective-correction pipeline (PicoDet-S + 4-corner MobileNetV3) using commercially permissive models "
        "(Apache-2.0/MIT/BSD-3) exported to ONNX, avoiding AGPL licensing restrictions."
    )
    add_bullet(
        "Exported Lao recognition models to ONNX for integration into existing transportation software for Department of Land Transport operations, "
        "and standardized the Thai pipeline on PicoDet-S at ~200ms per plate on CPU."
    )
    add_bullet(
        "Evaluated across 8,296 validation crops (from 2,300+ manually annotated plates across 77 Thai and 19 Lao provinces), reaching 99.42% character recall, "
        "98.80% province accuracy, and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame consensus)."
    )
    add_bullet(
        "Developing a highway lane-straddling detection module using top-down Bird's Eye View (BEV) calibration and shadow-immune vehicle geometry, with async Firestore and BigQuery logging."
    )

    # 4. SELECTED ENGINEERING PROJECTS
    add_section_heading("Selected Engineering Projects", space_before=4)

    add_item_subheading("TeleBI: Local AI Business Intelligence Assistant", "Dec 2026 – Present", "Personal Project (Demo) • Local-First AI & Analytics")
    add_bullet(
        "Designed a 100% local BI studio (React, TypeScript, FastAPI, ECharts, Ollama Qwen3 14B) so organizations can ask Thai or English questions over internal databases "
        "without sending data to the cloud, separating IT report authoring from end-user dashboards with snapshot versioning and zero-LLM SQL filter slicers."
    )
    add_bullet(
        "Built an offline MSSQL-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion records (~21.5 MB) into a 72-column bilingual semantic view "
        "with 23 standard report templates, interactive ER diagrams, and read-only SQL/PII guardrails."
    )
    add_bullet(
        "Packaged the studio for both web and desktop (C# .NET 8 Photino.NET and Python pywebview) with context-budgeted hybrid schema retrieval and cross-database SQL joins."
    )

    add_item_subheading("Thai Legal Advisory Assistant", "Mar 2026 – Sep 2026", "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_bullet(
        "Built a multi-channel Thai legal RAG chatbot (Web, LINE, Discord, OpenClaw, CLI) indexing 660,000+ statutory vectors on Pinecone Serverless within free-tier limits, "
        "with weekly Royal Gazette PDF crawling and SHA-256 deduplication."
    )
    add_bullet(
        "Solved Thai legal chunking and colloquial search mismatches with a custom statutory section splitter, query rewriting, weighted hybrid search "
        "(0.7 dense / 0.3 Thai BM25), and 4-provider LLM failover on Cloud Run, verified by 12 unit tests."
    )

    add_item_subheading("Multi-Agent Financial Research Assistant", "Dec 2025 – Dec 2026", "Personal Project • Multi-Asset AI & Cloud  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_bullet(
        "Engineered a free-tier serverless research bot (Stocks, Gold, Forex, Crypto) on Cloud Run, Cloud Scheduler, and Firestore that computes all technical indicators "
        "(Wilder's RSI, VWAP20, POC60) and 1–2% risk sizing deterministically in Pandas before LLM interpretation, backed by an 8-provider failover chain."
    )
    add_bullet(
        "Added shared Firestore caching to stay within free API limits (FRED 24h at 2 calls/day, CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) "
        "and resolved 12 production scheduler, timezone, and data-scaling bugs, verified by 65 automated tests."
    )

    # 5. EDUCATION
    add_section_heading("Education", space_before=4)
    add_item_subheading("Chulalongkorn University", "2021 – 2025", "Bachelor of Engineering in Survey Engineering  |  Bangkok, Thailand")

    # 6. ADDITIONAL
    add_section_heading("Additional Credentials & Languages", space_before=4)
    p_add = doc.add_paragraph()
    p_add.paragraph_format.left_indent = Inches(0.24)
    p_add.paragraph_format.first_line_indent = Inches(-0.14)
    p_add.paragraph_format.space_before = Pt(0)
    p_add.paragraph_format.space_after = Pt(1.5)
    p_add.paragraph_format.line_spacing = 1.08
    r_l1 = p_add.add_run("•  Languages: ")
    r_l1.font.bold = True
    r_l1.font.color.rgb = COLOR_ACCENT
    p_add.add_run("Thai (Native), English (TOEIC: 580)")

    p_lead = doc.add_paragraph()
    p_lead.paragraph_format.left_indent = Inches(0.24)
    p_lead.paragraph_format.first_line_indent = Inches(-0.14)
    p_lead.paragraph_format.space_before = Pt(0)
    p_lead.paragraph_format.space_after = Pt(1.5)
    p_lead.paragraph_format.line_spacing = 1.08
    r_l2 = p_lead.add_run("•  Extracurricular & Leadership: ")
    r_l2.font.bold = True
    r_l2.font.color.rgb = COLOR_ACCENT
    p_lead.add_run("Freelance Musician / Band Performer (Paid live performances, team coordination and stage presence)")

    doc.save(output_path)
    print(f"Successfully generated ATS 2-page resume at {output_path}")


# =============================================================================
# 2. AI ENGINEER (1-PAGE CONCISE RESUME)
# =============================================================================
def create_single_page_resume_docx(output_path):
    doc = Document()

    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.35)
        section.bottom_margin = Inches(0.35)
        section.left_margin = Inches(0.46)
        section.right_margin = Inches(0.46)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(8.5)
    font.color.rgb = COLOR_PRIMARY

    rPr = style_normal.element.get_or_add_rPr()
    rFonts = parse_xml(f'<w:rFonts {nsdecls("w")} w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>')
    rPr.append(rFonts)

    tab_position = Inches(7.35)

    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1)
    run_name = p_name.add_run("KWANKHAO SIVASOMBOON")
    run_name.font.size = Pt(15.5)
    run_name.font.bold = True
    run_name.font.color.rgb = COLOR_PRIMARY

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(3.0)
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon\n")
    r_c1.font.size = Pt(8.1)
    r_c1.font.color.rgb = COLOR_MUTED
    r_c2 = p_contact.add_run("GitHub: github.com/kwankhaosiva-repo  •  Portfolio: kwankhaosiva-repo.github.io/kwankhao-webcv")
    r_c2.font.size = Pt(8.1)
    r_c2.font.color.rgb = COLOR_MUTED

    def add_sec_heading(title):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3.4)
        p.paragraph_format.space_after = Pt(1.4)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="4")
        r = p.add_run(title.upper())
        r.font.size = Pt(9.2)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2.4)
        p.paragraph_format.space_after = Pt(0.5)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)

        r_left = p.add_run(left_title)
        r_left.font.size = Pt(8.7)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(7.9)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(0.8)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(7.9)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_b(text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.18)
        p.paragraph_format.first_line_indent = Inches(-0.11)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0.8)
        p.paragraph_format.line_spacing = 1.03

        r_b = p.add_run("• ")
        r_b.font.bold = True
        r_b.font.color.rgb = COLOR_ACCENT

        r_t = p.add_run(text)
        r_t.font.color.rgb = COLOR_PRIMARY

    # 1. Summary
    add_sec_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(0)
    p_sum.paragraph_format.space_after = Pt(1.8)
    p_sum.paragraph_format.line_spacing = 1.07
    p_sum.add_run(
        "AI Engineer experienced in designing and shipping computer vision pipelines, RAG applications, and backend AI services in Python. "
        "Focused on solving real operational constraints across edge CPUs and Google Cloud, from model selection and architecture design to automated validation."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data", "Python, SQL, Pandas, NumPy, MATLAB"),
        ("AI & Computer Vision", "PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime"),
        ("GenAI & Retrieval", "LLM Applications, RAG, LangGraph, Multi-Agent Systems, Ollama, Embeddings, BM25, Pinecone"),
        ("Backend, Data & QA", "FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, DuckDB, SQLite, BigQuery, Firestore, Playwright"),
    ]
    for c, s in skills:
        p_s = doc.add_paragraph()
        p_s.paragraph_format.space_before = Pt(0)
        p_s.paragraph_format.space_after = Pt(0.7)
        p_s.paragraph_format.line_spacing = 1.03
        r_c = p_s.add_run(f"• {c}: ")
        r_c.font.bold = True
        r_c.font.color.rgb = COLOR_ACCENT
        p_s.add_run(s)

    # 3. Experience
    add_sec_heading("Work Experience")
    add_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_b(
        "Designed an edge-to-cloud workplace monitoring PoC for a 100-camera requirement, moving pose and face recognition (YOLO, ArcFace, OpenVINO) "
        "onto local CPUs to avoid cloud GPU costs; validated on 2 live cameras and 10 subjects using 8-angle enrollment."
    )
    add_b(
        "Solved slow local speech recognition by moving Thai/English voice search to a cloud FastAPI service (Groq Whisper, Llama 3.3, Gemini fallback), "
        "mapping spoken queries into 42 structured search fields in ~2–3s."
    )
    add_b(
        "Standardized unstructured real estate listings across 5 Firestore databases using 3 Cloud Run services, pairing Gemini Vision "
        "(room color, style, and cover-photo ranking) with deterministic fallback rules and image deduplication so the pipeline stayed reliable when AI calls failed."
    )
    add_b(
        "Replaced slow manual regression testing with an automated Python API and MySQL audit suite covering 3 API versions (846–876 test calls) "
        "against local scoring rules, cutting validation time from 1–4 hours to 15–30 minutes."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b("Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.")
    add_b("Trained Random Forest and Gradient Boosting regression models in MATLAB to predict agricultural crop yield from multispectral and geospatial data.")

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b("Developed a Thai and Lao license plate recognition system in PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy across validation benchmarks.")
    add_b("Exported Lao recognition models to ONNX for integration into existing transportation software, and rebuilt the Thai pipeline on commercially permissive models to run at ~200ms per plate on standard CPUs.")
    add_b("Developing a highway camera module to detect vehicles crossing or straddling lane markings.")
    add_b(
        "Architected a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to ingest binary 3D LiDAR streams from SICK TEMS hardware and forward JSON telemetry "
        "to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), keeping storage compact (~20–50 KB/vehicle) with SQLite WAL and automated purging for GPU-less VMware hosts."
    )

    # 4. Projects
    add_sec_heading("Selected Engineering Projects")
    add_subheading("TeleBI: Local AI Business Intelligence Assistant", "Dec 2026 – Present", "Personal Project (Demo) • Local-First AI & Analytics")
    add_b(
        "Designed a 100% local AI BI studio (FastAPI, React, DuckDB, Ollama Qwen3 14B) so organizations can query 200K+ Weigh-In-Motion records in Thai or English "
        "without sending data off-premise, adding read-only SQL validation, 23 standard report templates, and fast SQL-based dashboard filters."
    )

    add_subheading("Thai Legal Advisory Assistant", "Mar 2026 – Sep 2026", "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Built a multi-channel Thai legal RAG chatbot (Web, LINE, Discord, CLI) indexing 660,000+ statutory vectors on Pinecone within free-tier limits, "
        "combining colloquial query rewriting and hybrid search (dense vectors + Thai BM25) to reduce wrong citations."
    )
    add_b(
        "Added a LangGraph workflow with multi-provider LLM failover across 4 providers, weekly Royal Gazette ingestion, and Cloud Run deployment "
        "to keep responses grounded and available under rate limits."
    )

    add_subheading("Multi-Agent Financial Research Assistant", "Dec 2025 – Dec 2026", "Personal Project • Multi-Asset AI & Cloud  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Engineered a serverless multi-asset research bot (Stocks, Gold, Forex, Crypto) on Cloud Run and Firestore that runs all technical indicators and 1–2% risk sizing "
        "in Python/Pandas before LLM interpretation, using shared API caching (2 macro calls/day) and 8-provider failover; verified with 65 automated tests."
    )

    # 5. Education
    add_sec_heading("Education & Credentials")
    add_subheading("Chulalongkorn University  |  B.Eng. in Survey Engineering", "2021 – 2025", "Bangkok, Thailand")
    p_ed = doc.add_paragraph()
    p_ed.paragraph_format.left_indent = Inches(0.18)
    p_ed.paragraph_format.first_line_indent = Inches(-0.11)
    p_ed.paragraph_format.space_before = Pt(0)
    p_ed.paragraph_format.space_after = Pt(0.4)
    p_ed.paragraph_format.line_spacing = 1.03
    r_ed = p_ed.add_run("• Credentials: ")
    r_ed.font.bold = True
    r_ed.font.color.rgb = COLOR_ACCENT
    p_ed.add_run("TOEIC: 580  |  Thai (Native)")

    doc.save(output_path)
    print(f"Successfully generated ATS 1-page resume at {output_path}")


# =============================================================================
# 3. DATA ANALYST / APPLIED DATA SCIENTIST (1-PAGE CONCISE RESUME)
# =============================================================================
def create_data_resume_docx(output_path):
    doc = Document()

    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.35)
        section.bottom_margin = Inches(0.35)
        section.left_margin = Inches(0.46)
        section.right_margin = Inches(0.46)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(8.5)
    font.color.rgb = COLOR_PRIMARY

    rPr = style_normal.element.get_or_add_rPr()
    rFonts = parse_xml(f'<w:rFonts {nsdecls("w")} w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>')
    rPr.append(rFonts)

    tab_position = Inches(7.35)

    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(1)
    run_name = p_name.add_run("KWANKHAO SIVASOMBOON")
    run_name.font.size = Pt(15.5)
    run_name.font.bold = True
    run_name.font.color.rgb = COLOR_PRIMARY

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(3.0)
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon\n")
    r_c1.font.size = Pt(8.1)
    r_c1.font.color.rgb = COLOR_MUTED
    r_c2 = p_contact.add_run("GitHub: github.com/kwankhaosiva-repo  •  Portfolio: kwankhaosiva-repo.github.io/kwankhao-webcv")
    r_c2.font.size = Pt(8.1)
    r_c2.font.color.rgb = COLOR_MUTED

    def add_sec_heading(title):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3.4)
        p.paragraph_format.space_after = Pt(1.4)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="4")
        r = p.add_run(title.upper())
        r.font.size = Pt(9.2)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2.4)
        p.paragraph_format.space_after = Pt(0.5)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)

        r_left = p.add_run(left_title)
        r_left.font.size = Pt(8.7)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(7.9)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(0.8)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(7.9)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_b(text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.18)
        p.paragraph_format.first_line_indent = Inches(-0.11)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0.8)
        p.paragraph_format.line_spacing = 1.03

        r_b = p.add_run("• ")
        r_b.font.bold = True
        r_b.font.color.rgb = COLOR_ACCENT

        r_t = p.add_run(text)
        r_t.font.color.rgb = COLOR_PRIMARY

    # 1. Summary
    add_sec_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(0)
    p_sum.paragraph_format.space_after = Pt(1.8)
    p_sum.paragraph_format.line_spacing = 1.07
    p_sum.add_run(
        "Data and AI engineer experienced in Python, SQL, behavioral ETL pipelines, automated data validation, and predictive modeling. "
        "Focused on turning noisy operational logs and multi-source datasets into reliable analytics, dashboards, and tested backend workflows on Google Cloud and AWS."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data", "Python, SQL (MySQL, BigQuery, DuckDB, SQLite), Pandas, NumPy, MATLAB"),
        ("Analytics & Modeling", "Behavioral Sessionization, Predictive Modeling (Random Forest, Gradient Boosting), Feature Engineering, Relational Data Validation"),
        ("Data Integration & Automation", "ETL Pipelines, BigQuery, Cloud Firestore, GA4 / GSC APIs, REST APIs, Automated API/DB Auditing"),
        ("Cloud & Tooling", "Docker, Google Cloud Run, Cloud Scheduler, Secret Manager, Git, Google Sheets API, QGIS"),
    ]
    for c, s in skills:
        p_s = doc.add_paragraph()
        p_s.paragraph_format.space_before = Pt(0)
        p_s.paragraph_format.space_after = Pt(0.7)
        p_s.paragraph_format.line_spacing = 1.03
        r_c = p_s.add_run(f"• {c}: ")
        r_c.font.bold = True
        r_c.font.color.rgb = COLOR_ACCENT
        p_s.add_run(s)

    # 3. Experience
    add_sec_heading("Work Experience")
    add_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_b(
        "Consolidated production MySQL logs (via SSH bastion), GA4, and Search Console into an automated daily analytics pipeline on Cloud Run and Firestore, "
        "adding session grouping and bot filtering (removing up to 84.6% Googlebot traffic on sampled days) to give executives clean funnel metrics."
    )
    add_b(
        "Replaced slow manual regression testing with an automated Python API and MySQL audit suite covering 3 API versions (846–876 test calls) "
        "against local scoring formulas, cutting validation time from 1–4 hours to 15–30 minutes."
    )
    add_b(
        "Standardized unstructured real estate listings across 5 Firestore databases using hybrid Gemini and rule-based normalization, "
        "Longdo/Google geocoding, and transit walking-distance scoring models."
    )
    add_b(
        "Built an async Thai/English voice search service (Groq Whisper, Llama 3.3, Gemini fallback) mapping spoken queries into 42 relational search fields in ~2–3s, "
        "alongside a Firestore-cached multilingual SEO sitemap service (30+ pages indexed in GSC)."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  Data & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b("Trained Random Forest and Gradient Boosting regression models in MATLAB to predict agricultural crop yield from multispectral and geospatial data.")
    add_b("Applied YOLO and OpenCV to aerial drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows.")

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b(
        "Architected a local Windows service and desktop app to ingest binary 3D LiDAR streams from SICK TEMS hardware, store compact records (~20–50 KB/vehicle) "
        "in SQLite WAL with automated retention purging, and forward JSON telemetry to 6 downstream transport systems."
    )
    add_b(
        "Curated and balanced a Thai and Lao license plate dataset, achieving 99.42% character recall and 98.80% province accuracy "
        "across 8,296 validation crops (derived from 2,300+ manually annotated plates)."
    )
    add_b(
        "Exported Lao recognition models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (~200ms/plate on CPU), "
        "logging detection records asynchronously to BigQuery and Cloud Firestore."
    )
    add_b("Developing a highway camera module to detect vehicles crossing or straddling lane markings.")

    # 4. Projects
    add_sec_heading("Selected Technical Projects")
    add_subheading("TeleBI: Local AI Business Intelligence Assistant", "Dec 2026 – Present", "Personal Project (Demo) • Local-First AI & Analytics")
    add_b(
        "Built an offline MSSQL-to-DuckDB ETL pipeline and local natural-language-to-SQL BI studio (Qwen3 14B, FastAPI) over 200,000+ anonymized Weigh-In-Motion records, "
        "using a 72-column semantic view, 23 standard templates, read-only SQL checks, and fast SQL-based dashboard filters so customer data never leaves the machine."
    )

    add_subheading("Financial Data Intelligence & Multi-Agent Research Bot", "Dec 2025 – Dec 2026", "Quantitative Analytics & Caching  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Built a Python/Pandas multi-asset analytics pipeline (Stocks, Gold, Forex, Crypto) computing technical indicators, financial ratios (D/E, P/E, Operating Margin), "
        "and 1–2% risk sizing, with shared Firestore caching (2 macro calls/day) and 65 automated tests passing."
    )

    add_subheading("Large-Scale Knowledge Retrieval & Text Analytics", "Mar 2026 – Sep 2026", "Information Retrieval & Vector Data  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Indexed 660,000+ Thai legal text vectors on Pinecone Serverless using statutory regex chunking, hybrid search (dense vectors + Thai BM25), "
        "and BigQuery query analytics to improve legal search accuracy."
    )

    # 5. Education
    add_sec_heading("Education & Credentials")
    add_subheading("Chulalongkorn University  |  B.Eng. in Survey Engineering", "2021 – 2025", "Bangkok, Thailand")
    p_ed = doc.add_paragraph()
    p_ed.paragraph_format.left_indent = Inches(0.18)
    p_ed.paragraph_format.first_line_indent = Inches(-0.11)
    p_ed.paragraph_format.space_before = Pt(0)
    p_ed.paragraph_format.space_after = Pt(0.4)
    p_ed.paragraph_format.line_spacing = 1.03
    r_ed = p_ed.add_run("• Credentials: ")
    r_ed.font.bold = True
    r_ed.font.color.rgb = COLOR_ACCENT
    p_ed.add_run("TOEIC: 580  |  Thai (Native)")

    doc.save(output_path)
    print(f"Successfully generated ATS 1-page Data resume at {output_path}")


# =============================================================================
# MAIN EXECUTOR & ASSET SYNCHRONIZATION
# =============================================================================
if __name__ == "__main__":
    output_dir = os.path.dirname(os.path.abspath(__file__))
    assets_dir = os.path.join(os.path.dirname(output_dir), "assets")

    target_2page = os.path.join(output_dir, "resume.docx")
    target_1page = os.path.join(output_dir, "resume_1page.docx")
    target_data = os.path.join(output_dir, "resume_data.docx")

    create_resume_docx(target_2page)
    create_single_page_resume_docx(target_1page)
    create_data_resume_docx(target_data)

    if os.path.exists(assets_dir):
        shutil.copy2(target_2page, os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume.docx"))
        shutil.copy2(target_1page, os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume_1Page.docx"))
        shutil.copy2(target_data, os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume_Data.docx"))
        print(f"Synced DOCX files to {assets_dir}")
