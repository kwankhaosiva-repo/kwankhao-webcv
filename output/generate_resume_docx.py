#!/usr/bin/env python3
"""
generate_resume_docx.py
Generates polished, ATS-friendly Microsoft Word (.docx) resumes
for Kwankhao Sivasomboon:
1. AI Engineer (2-Page Comprehensive)
2. AI Engineer (1-Page Concise Primary)
3. Data Analyst / Applied Data Scientist (1-Page Concise)

Follows standard tech resume conventions:
- Strict typography hierarchy (Calibri / Arial, dark slate text #0f172a)
- 0.55-0.60 inch consistent margins
- Section dividers with clean paragraph bottom borders
- Explicit keep_with_next on headers to eliminate orphan headings
"""

import os
import shutil
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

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

def add_hyperlink(paragraph, url, text, color=COLOR_LINK, underline=False):
    """Adds a clickable hyperlink into a paragraph."""
    part = paragraph.part
    r_id = part.relate_to(url, docx.opc.constants.RELATIONSHIP_TYPE.HYPERLINK, is_external=True)

    hyperlink = parse_xml(
        f'<w:hyperlink {nsdecls("w")} r:id="{r_id}">\n'
        f'  <w:r>\n'
        f'    <w:rPr>\n'
        f'      <w:color w:val="{color}"/>\n'
        f'      {"<w:u w:val=\"single\"/>" if underline else ""}\n'
        f'    </w:rPr>\n'
        f'    <w:t>{text}</w:t>\n'
        f'  </w:r>\n'
        f'</w:hyperlink>'
    )
    paragraph._p.append(hyperlink)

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
        section.page_width = Inches(8.27)    # A4 Width
        section.page_height = Inches(11.69)  # A4 Height
        section.top_margin = Inches(0.55)
        section.bottom_margin = Inches(0.55)
        section.left_margin = Inches(0.60)
        section.right_margin = Inches(0.60)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(9.5)
    font.color.rgb = COLOR_PRIMARY

    rPr = style_normal.element.get_or_add_rPr()
    rFonts = parse_xml(f'<w:rFonts {nsdecls("w")} w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>')
    rPr.append(rFonts)

    tab_position = Inches(7.07)

    # HEADER
    p_name = doc.add_paragraph()
    p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_name.paragraph_format.space_before = Pt(0)
    p_name.paragraph_format.space_after = Pt(2)
    run_name = p_name.add_run("KWANKHAO SIVASOMBOON")
    run_name.font.size = Pt(19)
    run_name.font.bold = True
    run_name.font.color.rgb = COLOR_PRIMARY

    p_contact = doc.add_paragraph()
    p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_contact.paragraph_format.space_before = Pt(0)
    p_contact.paragraph_format.space_after = Pt(8)
    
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

    def add_section_heading(title, space_before=7):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(space_before)
        p.paragraph_format.space_after = Pt(3)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="6")
        r = p.add_run(title.upper())
        r.font.size = Pt(11)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_item_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(1)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)
        
        r_left = p.add_run(left_title)
        r_left.font.size = Pt(10)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(9)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(2)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(9)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_bullet(bold_prefix, text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.25)
        p.paragraph_format.first_line_indent = Inches(-0.15)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(2.5)
        p.paragraph_format.line_spacing = 1.12
        
        r_bullet = p.add_run("•  ")
        r_bullet.font.bold = True
        r_bullet.font.color.rgb = COLOR_ACCENT

        if bold_prefix:
            r_prefix = p.add_run(bold_prefix + ": ")
            r_prefix.font.bold = True
            r_prefix.font.color.rgb = COLOR_PRIMARY
        
        r_text = p.add_run(text)
        r_text.font.color.rgb = COLOR_PRIMARY

    # 1. SUMMARY
    add_section_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(1)
    p_sum.paragraph_format.space_after = Pt(4)
    p_sum.paragraph_format.line_spacing = 1.14
    r_sum = p_sum.add_run(
        "AI Engineer experienced in building computer vision pipelines, RAG applications, and backend AI services in Python. "
        "Worked on edge CPU inference optimization (OpenVINO, ONNX, PicoDet-S, ArcFace) reaching 60+ FPS on consumer CPUs, "
        "hybrid retrieval across 660K+ vectors (Pinecone, BM25, LangGraph), and cloud services on Google Cloud Run and BigQuery."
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
        p_sk.paragraph_format.space_after = Pt(1.5)
        p_sk.paragraph_format.line_spacing = 1.10
        r_cat = p_sk.add_run(f"•  {category}: ")
        r_cat.font.bold = True
        r_cat.font.color.rgb = COLOR_ACCENT
        r_val = p_sk.add_run(skill_list)
        r_val.font.color.rgb = COLOR_PRIMARY

    # 3. WORK EXPERIENCE
    add_section_heading("Work Experience")

    # Yourhome Platform
    add_item_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_bullet(
        "",
        "Built and benchmarked an edge-to-cloud vision pipeline (StaffLenz AI, PoC) combining multi-stream RTSP cameras, YOLOv11-Pose (17 keypoints), "
        "and ArcFace (512D embeddings) compiled via Intel OpenVINO FP16, reaching 60+ FPS on edge CPUs with sub-50ms inference latency "
        "and projected cloud GPU savings of $750–$1,260/month at a 100-camera scale."
    )
    add_bullet(
        "",
        "Built an 8-profile multi-angle face enrollment system and cosine similarity index with head-pose filtering (Yaw/Pitch/Roll) "
        "validated across 10 subjects, alongside ray-casting desk zoning; prototyped automated attendance for a 100-employee requirement "
        "(~34 minutes of manual HR check-in saved daily)."
    )
    add_bullet(
        "",
        "Built an asynchronous Thai voice search pipeline using in-memory FFmpeg transcoding, Groq Whisper-large-v3 (<1s Thai STT), "
        "and dual-LLM extraction (Groq Llama 3.3 70B JSON mode <0.5s with Gemini 2.5 Flash fallback), mapping speech into "
        "25+ database filters at ~2–3s end-to-end cloud latency."
    )
    add_bullet(
        "",
        "Built an automated QA verification framework using Playwright, regex validation, and SSH tunneling to audit "
        "production MySQL compatibility scoring against Python reference math across ~1,000 test cases, cutting validation time "
        "from ~3 hours to ~30 minutes (6x faster); also automated multi-channel property ingestion with Gemini multimodal room style classification."
    )

    # SKYVIV
    add_item_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_bullet(
        "",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )
    add_bullet(
        "",
        "Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data."
    )

    # PAGE BREAK FOR CRISP 2-PAGE LAYOUT
    doc.add_page_break()

    # 3B. PROJECT-BASED EXPERIENCE
    add_section_heading("Project-Based Experience", space_before=2)
    add_item_subheading(
        "TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)",
        "Project engagements: Sep 2025 & Sep 2026 – Present",
        "Bangkok, Thailand"
    )
    add_bullet(
        "",
        "Built a local Windows Background Service and WPF Desktop Application (.NET 8/C# and Python, AI-assisted) to parse binary LiDAR point clouds "
        "from internal SICK TEMS ports, reconstruct 3D vehicle meshes, and forward non-blocking JSON telemetry to production weighing, "
        "speed, lane-straddling, axle-spacing, classification, and LPR systems."
    )
    add_bullet(
        "",
        "Kept CPU and disk overhead low on GPU-less VMware edge hosts using compact .data files (~20–50 KB/vehicle), SQLite WAL indexing, "
        "automated retention purging, and on-demand .glb/JSON generation; validated standalone .exe binaries (TemsLidar.Service.exe, TemsLidar.Desktop.exe) prior to handoff."
    )
    add_bullet(
        "",
        "Built a 2-stage plate localization and rectification pipeline (PicoDet-S plate detection followed by MobileNetV3 4-corner keypoint regression "
        "for perspective transform) and Thai/Lao routing using commercially permissive models (Apache-2.0/MIT/BSD-3) exported to ONNX (Opset 18), avoiding AGPL constraints."
    )
    add_bullet(
        "",
        "Exported Lao LPR recognition models to ONNX for integration into existing transport-sector software for Department of Land Transport operations, "
        "and standardized a commercially permissive Thai pipeline on PicoDet-S at ~200ms per plate on CPU (<=200ms target)."
    )
    add_bullet(
        "",
        "Evaluated across 8,296 validation crops (derived from 2,300+ manually annotated plates across 77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, "
        "and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus)."
    )
    add_bullet(
        "",
        "Developing a highway lane-straddling detection engine (lane_engine.py) for production deployment using 4-point planar corridor calibration (3.5m x 35m) "
        "and shadow-immune cab/wheel baseline geometry on a top-down Bird's Eye View (BEV) plane."
    )
    add_bullet(
        "",
        "Added asynchronous persistence to stream plate crops and detection metadata to Cloud Firestore and BigQuery "
        "without blocking the real-time inference loop."
    )

    # 4. SELECTED ENGINEERING PROJECTS
    add_section_heading("Selected Engineering Projects", space_before=4)

    # TeleBI (Personal Project / Demo)
    add_item_subheading(
        "TeleBI: Local AI Business Intelligence Assistant",
        "Dec 2026 – Present",
        "Personal Project (Demo) • Local-First AI & Analytics"
    )
    add_bullet(
        "",
        "Built a local-only BI studio (React 19, TypeScript, FastAPI, ECharts) where Ollama Qwen3 14B converts Thai or English questions into SQL dashboards, "
        "separating IT authoring (Studio) from end-user Dashboard views via 3-state snapshot versioning and zero-LLM CTE filter slicers."
    )
    add_bullet(
        "",
        "Built an MSSQL .bak-to-DuckDB ETL pipeline converting 200,000+ anonymized Weigh-In-Motion (WIM) records into compact columnar storage (~21.5 MB) with a 71-column bilingual semantic view, "
        "24-bit status bitmask decoding, and sqlglot AST read-only/PII guardrails."
    )
    add_bullet(
        "",
        "Implemented hybrid schema retrieval (keyword plus nomic-embed-text) within an 8,192-token context budget, cross-database SQL joins, "
        "and web/desktop builds (C# .NET 8 Photino.NET and Python pywebview)."
    )

    # Thai Legal RAG (RagLaw)
    add_item_subheading(
        "Thai Legal Advisory Assistant (RagLaw)",
        "Mar 2026 – Sep 2026",
        "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old"
    )
    add_bullet(
        "",
        "Built a Thai legal RAG system indexing 660,000+ legal text vectors (Supreme Court rulings, "
        "Civil/Commercial Code, Criminal Code) on Pinecone Serverless."
    )
    add_bullet(
        "",
        "Built a custom regex-based legal chunker (thai_law_splitter) to preserve statutory "
        "section, paragraph, and subsection boundaries with automatic metadata injection."
    )
    add_bullet(
        "",
        "Added colloquial-to-statutory query rewriting, hybrid search (dense multilingual embeddings + sparse BM25 with Reciprocal Rank Fusion), "
        "and a LangGraph workflow with multi-LLM failover across 4 cloud providers on Google Cloud Run."
    )

    # Multi-Agent Financial Assistant
    add_item_subheading(
        "Multi-Agent Financial Research Assistant",
        "Dec 2025 – Dec 2026",
        "Personal Project • Multi-Asset AI & Cloud  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old"
    )
    add_bullet(
        "",
        "Built a zero-cost serverless multi-asset research bot (Stocks, Gold, Forex, BTC, Altcoins) on GCP Cloud Run, Cloud Scheduler, and Firestore "
        "with deterministic financial/risk math (Wilder's RSI, log-return volatility, RVOL, 1–2% position sizing) and multi-provider free-tier LLM failover (Groq, Cerebras, Mistral, OpenRouter)."
    )
    add_bullet(
        "",
        "Designed a shared multi-tier Firestore caching layer for rate-limited APIs (FRED DFII10/DTWEXBGS 24h at 2 req/day system-wide, "
        "CoinGecko FDV/Supply and DefiLlama TVL 6h, Finnhub news 2h, market snapshots 15m)."
    )
    add_bullet(
        "",
        "Resolved production serverless and data bugs (Cloud Run cron CPU-freeze dropping async LINE pushes, UTC/ICT timezone deduplication drift, "
        "Firestore reserved-ID cache failures, yfinance 100x dividend yield mis-scaling, multi-stock digest crashes) with 64 automated tests passing."
    )

    # 5. EDUCATION
    add_section_heading("Education", space_before=4)
    add_item_subheading(
        "Chulalongkorn University",
        "2021 – 2025",
        "Bachelor of Engineering in Survey Engineering  |  Bangkok, Thailand"
    )

    # 6. ADDITIONAL
    add_section_heading("Additional Credentials & Languages", space_before=4)
    p_add = doc.add_paragraph()
    p_add.paragraph_format.left_indent = Inches(0.25)
    p_add.paragraph_format.first_line_indent = Inches(-0.15)
    p_add.paragraph_format.space_before = Pt(0)
    p_add.paragraph_format.space_after = Pt(1.5)
    p_add.paragraph_format.line_spacing = 1.10
    r_l1 = p_add.add_run("•  Languages: ")
    r_l1.font.bold = True
    r_l1.font.color.rgb = COLOR_ACCENT
    p_add.add_run("Thai (Native), English (TOEIC: 580)")

    p_lead = doc.add_paragraph()
    p_lead.paragraph_format.left_indent = Inches(0.25)
    p_lead.paragraph_format.first_line_indent = Inches(-0.15)
    p_lead.paragraph_format.space_before = Pt(0)
    p_lead.paragraph_format.space_after = Pt(1.5)
    p_lead.paragraph_format.line_spacing = 1.10
    r_l2 = p_lead.add_run("•  Extracurricular & Leadership: ")
    r_l2.font.bold = True
    r_l2.font.color.rgb = COLOR_ACCENT
    p_lead.add_run("Freelance Musician / Band Performer (Paid live performances, stage presentation, and agile team communication under live pressure)")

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

    tab_position = Inches(7.31)

    # Header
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
    p_contact.paragraph_format.space_after = Pt(3.5)
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon\n")
    r_c1.font.size = Pt(8.2)
    r_c1.font.color.rgb = COLOR_MUTED
    r_c2 = p_contact.add_run("GitHub: github.com/kwankhaosiva-repo  •  Portfolio: kwankhaosiva-repo.github.io/kwankhao-webcv")
    r_c2.font.size = Pt(8.2)
    r_c2.font.color.rgb = COLOR_MUTED

    def add_sec_heading(title):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3.5)
        p.paragraph_format.space_after = Pt(1.5)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="4")
        r = p.add_run(title.upper())
        r.font.size = Pt(9.3)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2.5)
        p.paragraph_format.space_after = Pt(0.5)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)
        
        r_left = p.add_run(left_title)
        r_left.font.size = Pt(8.8)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(8.0)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(1)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(8.0)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_b(bold_prefix, text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.18)
        p.paragraph_format.first_line_indent = Inches(-0.11)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0.8)
        p.paragraph_format.line_spacing = 1.03
        
        r_b = p.add_run("• ")
        r_b.font.bold = True
        r_b.font.color.rgb = COLOR_ACCENT

        if bold_prefix:
            r_p = p.add_run(bold_prefix + ": ")
            r_p.font.bold = True
            r_p.font.color.rgb = COLOR_PRIMARY
        
        r_t = p.add_run(text)
        r_t.font.color.rgb = COLOR_PRIMARY

    # 1. Summary
    add_sec_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(0)
    p_sum.paragraph_format.space_after = Pt(2.0)
    p_sum.paragraph_format.line_spacing = 1.08
    p_sum.add_run(
        "AI Engineer experienced in building computer vision pipelines, RAG applications, and backend AI services in Python. "
        "Worked on edge CPU inference optimization (OpenVINO, ONNX), Thai/Lao OCR, and automated QA workflows across edge devices and Google Cloud."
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
        p_s.paragraph_format.space_after = Pt(0.8)
        p_s.paragraph_format.line_spacing = 1.04
        r_c = p_s.add_run(f"• {c}: ")
        r_c.font.bold = True
        r_c.font.color.rgb = COLOR_ACCENT
        p_s.add_run(s)

    # 3. Experience
    add_sec_heading("Work Experience")
    add_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_b(
        "",
        "Built and benchmarked a real-time edge AI pipeline for person detection and face recognition using YOLOv11-Pose, ArcFace, and OpenVINO, "
        "reaching 60+ FPS and sub-50ms latency on edge CPUs with projected cloud GPU savings of $750–$1,260/month at a 100-camera scale."
    )
    add_b(
        "",
        "Built an 8-profile multi-angle face enrollment system with desk location tracking to improve recognition stability, "
        "prototyped for a 100-employee attendance requirement (~34 minutes of manual HR check-in saved daily)."
    )
    add_b(
        "",
        "Built a Thai voice search service using Groq Whisper and Llama 3.3 to convert spoken queries into 25+ database filter parameters "
        "at ~2–3s end-to-end cloud latency."
    )
    add_b(
        "",
        "Built a Python and Playwright testing framework to validate MySQL records across ~1,000 test cases, cutting the QA validation cycle from 3 hours to 30 minutes."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )
    add_b(
        "",
        "Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield from multispectral and geospatial data."
    )

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b(
        "",
        "Built a Thai and Lao license plate recognition system using PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy."
    )
    add_b(
        "",
        "Exported Lao LPR models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (PicoDet-S) at ~200ms per plate on CPU."
    )
    add_b(
        "",
        "Developing a computer vision module to detect vehicles crossing or straddling lane markings from highway camera images."
    )
    add_b(
        "",
        "Built a local Windows service and desktop app (.NET 8/C# and Python, AI-assisted) to parse binary 3D LiDAR point clouds from SICK TEMS sensors and forward JSON telemetry "
        "to 6 downstream transport systems (weighing, speed, lane, axle, classification, LPR), using compact storage (~20–50 KB/vehicle), SQLite WAL, and automated retention purging for GPU-less VMware hosts."
    )

    # 4. Projects
    add_sec_heading("Selected Engineering Projects")
    add_subheading("TeleBI: Local AI Business Intelligence Assistant", "Dec 2026 – Present", "Personal Project (Demo) • Local-First AI & Analytics")
    add_b(
        "",
        "Built a local-only AI BI app (FastAPI, DuckDB, Ollama Qwen3 14B) that converts Thai or English questions into SQL dashboards over 200K+ anonymized Weigh-In-Motion records "
        "(MSSQL .bak-to-DuckDB ETL), with sqlglot read-only guardrails and cached SQL filter slicers so customer data never leaves the machine."
    )

    add_subheading("Thai Legal Advisory Assistant (RagLaw)", "Mar 2026 – Sep 2026", "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "",
        "Built a Thai legal RAG system indexing 660,000+ text vectors on Pinecone with hybrid retrieval (dense embeddings and BM25) to improve statutory search matching."
    )
    add_b(
        "",
        "Implemented a LangGraph workflow with document relevance checks and multi-LLM fallback across 4 cloud providers, deployed on GCP Cloud Run."
    )

    add_subheading("Multi-Agent Financial Research Assistant", "Dec 2025 – Dec 2026", "Personal Project • Multi-Asset AI & Cloud  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "",
        "Built a serverless multi-asset research bot (Stocks, Gold, Forex, BTC, Altcoins) on GCP Cloud Run, Cloud Scheduler, and Firestore "
        "using deterministic Pandas/risk math (Wilder's RSI, log-return volatility, RVOL, 1–2% position sizing) and multi-provider LLM failover; "
        "added shared Firestore caching (FRED 24h at 2 req/day, CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) and fixed production cron/data bugs (64 tests passing)."
    )

    # 5. Education
    add_sec_heading("Education & Credentials")
    add_subheading("Chulalongkorn University  |  B.Eng. in Survey Engineering", "2021 – 2025", "Bangkok, Thailand")
    p_ed = doc.add_paragraph()
    p_ed.paragraph_format.left_indent = Inches(0.18)
    p_ed.paragraph_format.first_line_indent = Inches(-0.11)
    p_ed.paragraph_format.space_before = Pt(0)
    p_ed.paragraph_format.space_after = Pt(0.5)
    p_ed.paragraph_format.line_spacing = 1.04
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

    tab_position = Inches(7.31)

    # Header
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
    p_contact.paragraph_format.space_after = Pt(3.5)
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon\n")
    r_c1.font.size = Pt(8.2)
    r_c1.font.color.rgb = COLOR_MUTED
    r_c2 = p_contact.add_run("GitHub: github.com/kwankhaosiva-repo  •  Portfolio: kwankhaosiva-repo.github.io/kwankhao-webcv")
    r_c2.font.size = Pt(8.2)
    r_c2.font.color.rgb = COLOR_MUTED

    def add_sec_heading(title):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3.5)
        p.paragraph_format.space_after = Pt(1.5)
        set_keep_with_next(p)
        add_bottom_border(p, hex_color=HEX_BORDER, size="4")
        r = p.add_run(title.upper())
        r.font.size = Pt(9.3)
        r.font.bold = True
        r.font.color.rgb = COLOR_ACCENT
        return p

    def add_subheading(left_title, right_meta, subtitle=None):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2.5)
        p.paragraph_format.space_after = Pt(0.5)
        set_keep_with_next(p)
        p.paragraph_format.tab_stops.add_tab_stop(tab_position, WD_TAB_ALIGNMENT.RIGHT)
        
        r_left = p.add_run(left_title)
        r_left.font.size = Pt(8.8)
        r_left.font.bold = True
        r_left.font.color.rgb = COLOR_PRIMARY

        p.add_run("\t")
        r_right = p.add_run(right_meta)
        r_right.font.size = Pt(8.0)
        r_right.font.color.rgb = COLOR_MUTED

        if subtitle:
            p_sub = doc.add_paragraph()
            p_sub.paragraph_format.space_before = Pt(0)
            p_sub.paragraph_format.space_after = Pt(1)
            set_keep_with_next(p_sub)
            r_sub = p_sub.add_run(subtitle)
            r_sub.font.size = Pt(8.0)
            r_sub.font.italic = True
            r_sub.font.color.rgb = COLOR_MUTED

    def add_b(bold_prefix, text):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.18)
        p.paragraph_format.first_line_indent = Inches(-0.11)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0.8)
        p.paragraph_format.line_spacing = 1.03
        
        r_b = p.add_run("• ")
        r_b.font.bold = True
        r_b.font.color.rgb = COLOR_ACCENT

        if bold_prefix:
            r_p = p.add_run(bold_prefix + ": ")
            r_p.font.bold = True
            r_p.font.color.rgb = COLOR_PRIMARY
        
        r_t = p.add_run(text)
        r_t.font.color.rgb = COLOR_PRIMARY

    # 1. Summary
    add_sec_heading("Professional Summary")
    p_sum = doc.add_paragraph()
    p_sum.paragraph_format.space_before = Pt(0)
    p_sum.paragraph_format.space_after = Pt(2.0)
    p_sum.paragraph_format.line_spacing = 1.08
    p_sum.add_run(
        "Data and AI engineer with hands-on experience in Python, SQL, data validation, and predictive modeling. "
        "Built automated MySQL/Playwright QA checks, geospatial scoring models, and local DuckDB analytics workflows for real estate and transportation data."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data", "Python, SQL (MySQL, BigQuery), Pandas, NumPy, SciPy, MATLAB"),
        ("Analytics & Modeling", "Predictive Modeling (Random Forest, Gradient Boosting), Time-Series Analysis, Feature Engineering, Relational Data Validation"),
        ("Data Integration & Automation", "Data Ingestion & Automation, BigQuery, Cloud Firestore, MySQL, DuckDB, REST APIs, Playwright QA Auditing"),
        ("Cloud & Tooling", "Docker, Google Cloud Run, Git, Jupyter Notebooks, Google Sheets Automation, QGIS"),
    ]
    for c, s in skills:
        p_s = doc.add_paragraph()
        p_s.paragraph_format.space_before = Pt(0)
        p_s.paragraph_format.space_after = Pt(0.8)
        p_s.paragraph_format.line_spacing = 1.04
        r_c = p_s.add_run(f"• {c}: ")
        r_c.font.bold = True
        r_c.font.color.rgb = COLOR_ACCENT
        p_s.add_run(s)

    # 3. Experience
    add_sec_heading("Work Experience")
    add_subheading("Yourhome Platform  |  AI Engineer", "Mar 2026 – Aug 2026", "Bangkok, Thailand")
    add_b(
        "",
        "Benchmarked edge CPU vs. cloud GPU costs for a real-time vision system, showing projected savings of $750–$1,260/month at a 100-camera scale; "
        "prototyped attendance tracking projected to save ~34 minutes of manual HR check-in daily."
    )
    add_b(
        "",
        "Built multi-factor real estate scoring models using transit walking distances, amenity density, and price-per-sqm baselines, "
        "and maintained MySQL-to-Cloud Firestore data sync."
    )
    add_b(
        "",
        "Built a Python and Playwright validation suite across ~1,000 test cases to audit MySQL database records against reference formulas, "
        "cutting QA validation time from 3 hours to 30 minutes (6x faster)."
    )
    add_b(
        "",
        "Built a voice search pipeline using Thai speech recognition and LLMs to map spoken requests into 25+ relational database filter parameters in ~2–3 seconds."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  Data & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "",
        "Trained Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield from multispectral and geospatial data."
    )
    add_b(
        "",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b(
        "",
        "Built a local Windows service and desktop app to ingest binary 3D LiDAR streams from SICK TEMS hardware, store compact records (~20–50 KB/vehicle) in SQLite WAL "
        "with automated retention purging, and forward JSON telemetry to 6 downstream transport systems."
    )
    add_b(
        "",
        "Curated and balanced a Thai and Lao license plate dataset, achieving 99.42% character recall and 98.80% province accuracy across 8,296 validation crops (derived from 2,300+ manually annotated plates)."
    )
    add_b(
        "",
        "Exported Lao recognition models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (~200ms/plate on CPU), "
        "logging detection records asynchronously to BigQuery and Cloud Firestore."
    )
    add_b(
        "",
        "Developing a computer vision module to detect vehicles crossing or straddling lane markings from highway camera images."
    )

    # 4. Projects
    add_sec_heading("Selected Technical Projects")
    add_subheading("TeleBI: Local AI Business Intelligence Assistant", "Dec 2026 – Present", "Personal Project (Demo) • Local-First AI & Analytics")
    add_b(
        "",
        "Built an MSSQL .bak-to-DuckDB ETL pipeline and local natural-language-to-SQL dashboard (Qwen3 14B, FastAPI) covering 200,000+ anonymized Weigh-In-Motion (WIM) records "
        "in a 71-column semantic view, with sqlglot read-only validation and fast SQL-based dashboard filters."
    )

    add_subheading("Financial Data Intelligence & Multi-Agent Research Bot", "Dec 2025 – Dec 2026", "Quantitative Analytics & Caching  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "",
        "Built a Python/Pandas multi-asset analytics pipeline (Stocks, Gold, Forex, BTC, Altcoins) computing Wilder's RSI, log-return volatility, RVOL, "
        "financial ratios (D/E, P/E, Operating Margin), and deterministic 1–2% position sizing; added shared Firestore caching (FRED 24h at 2 req/day, "
        "CoinGecko/DefiLlama 6h, Finnhub 2h, snapshots 15m) and fixed dividend yield/timezone bugs (64 tests passing)."
    )

    add_subheading("Large-Scale Knowledge Retrieval & Text Analytics (RagLaw)", "Mar 2026 – Sep 2026", "Information Retrieval & Vector Data  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "",
        "Indexed 660,000+ Thai legal text vectors on Pinecone Serverless using regex-based document chunking and hybrid search (dense vectors and BM25) to improve search accuracy."
    )

    # 5. Education
    add_sec_heading("Education & Credentials")
    add_subheading("Chulalongkorn University  |  B.Eng. in Survey Engineering", "2021 – 2025", "Bangkok, Thailand")
    p_ed = doc.add_paragraph()
    p_ed.paragraph_format.left_indent = Inches(0.18)
    p_ed.paragraph_format.first_line_indent = Inches(-0.11)
    p_ed.paragraph_format.space_before = Pt(0)
    p_ed.paragraph_format.space_after = Pt(0.5)
    p_ed.paragraph_format.line_spacing = 1.04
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
    target_data  = os.path.join(output_dir, "resume_data.docx")
    
    # Generate all docx
    create_resume_docx(target_2page)
    create_single_page_resume_docx(target_1page)
    create_data_resume_docx(target_data)
    
    # Sync to assets
    if os.path.exists(assets_dir):
        shutil.copy2(target_2page, os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume.docx"))
        shutil.copy2(target_1page, os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume_1Page.docx"))
        shutil.copy2(target_data,  os.path.join(assets_dir, "Kwankhao_Sivasomboon_Resume_Data.docx"))
        print(f"Synced DOCX files to {assets_dir}")
