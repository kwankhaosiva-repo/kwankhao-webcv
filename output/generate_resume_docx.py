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
    r_c6 = p_contact.add_run("kwankhaosiva-repo.github.io/Kwankhao_WebCVPort")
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
        "AI Engineer with hands-on experience developing computer vision systems, LLM applications, and cloud-based AI services. "
        "Experienced in CPU-optimized inference, hybrid RAG, and AI automation for operational efficiency and cost optimization. "
        "Proven track record deploying hardware-accelerated edge inference (OpenVINO, ONNX, PicoDet-S, LibreDFINE, ArcFace) achieving 60+ FPS on consumer CPUs, "
        "building high-accuracy retrieval systems (Pinecone, BM25, LangGraph) across 660K+ vectors, and engineering resilient cloud services on Google Cloud Run and BigQuery."
    )
    r_sum.font.color.rgb = COLOR_PRIMARY

    # 2. SKILLS
    add_section_heading("Technical Skills")
    skills_data = [
        ("Programming & Core", "Python, SQL, Bash, MATLAB, Pandas, NumPy"),
        ("AI/ML & Computer Vision", "PyTorch, OpenCV, OpenVINO (FP16), ONNX Runtime, PicoDet-S, LibreDFINE, YOLOv11/v8, InsightFace (ArcFace 512D), MobileNetV2/V3/V4, ResNet18, CTC OCR, Planar Homography (BEV)"),
        ("GenAI, LLMs & Retrieval", "Hybrid RAG, LangChain, LangGraph, Multi-Agent Orchestration, Pinecone Serverless, Dense Embeddings, BM25, Reciprocal Rank Fusion (RRF), Multi-Provider LLM Routers, Function Calling / JSON Mode"),
        ("Backend & Cloud Infrastructure", "FastAPI, Uvicorn, Docker, Google Cloud Run, Cloud Firestore, Google BigQuery, GCP Secret Manager, Cloud Build, MySQL (SSH Tunneling), Playwright, FFmpeg, Pydantic, Regex, REST APIs, Git"),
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
        "Edge Vision & Biometric Platform (StaffLenz AI — PoC)",
        "Developed and benchmarked an edge-to-cloud vision pipeline combining multi-stream RTSP cameras, YOLOv11-Pose (17 keypoints), "
        "and ArcFace (512D embeddings) compiled via Intel OpenVINO FP16, delivering real-time pose tracking and identity matching at 60+ FPS "
        "on edge CPUs with sub-50ms inference latency — demonstrating potential to avoid an estimated $750–$1,260/month in cloud GPU costs at a 100-camera scale "
        "by executing entirely on CPU/NPU edge hardware."
    )
    add_bullet(
        "Biometric Stability, Spatial Analytics & Attendance",
        "Developed an 8-profile multi-angle face enrollment system and cosine similarity indexing with head-pose angle filtering (Yaw/Pitch/Roll) "
        "validated across 10 subjects to minimize identity mismatches, alongside ray-casting point-in-polygon desk zoning; prototyped automated "
        "attendance tracking for a 100-employee requirement, projected to save ~34 minutes of manual HR check-in cycles daily."
    )
    add_bullet(
        "Voice-to-Parameter Ingestion Pipeline",
        "Built asynchronous real estate query pipeline utilizing in-memory FFmpeg stream transcoding, Groq Whisper-large-v3 (<1s Thai STT), "
        "and dual-LLM extraction (Groq Llama 3.3 70B JSON mode <0.5s with Gemini 2.5 Flash fallback), mapping unstructured speech into "
        "25+ database filters with ~2–3s end-to-end cloud latency and replacing manual form filtering."
    )
    add_bullet(
        "Automated QA & Multi-Source ETL",
        "Developed automated verification framework using Playwright, regex pattern validation, and secure SSH tunneling to audit "
        "production Feng Shui/numerology compatibility scoring against Python reference math across ~1,000 test cases, compressing QA cycle "
        "time from ~3 hours of manual validation to ~30 minutes (6× faster); automated multi-channel real estate ingestion pipelines with TLS "
        "emulation and Gemini multimodal room style classification."
    )

    # SKYVIV
    add_item_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_bullet(
        "Computer Vision Infrastructure Inspection",
        "Trained and evaluated YOLO and OpenCV object detection models on high-resolution aerial drone imagery for automated structural crack and defect detection."
    )
    add_bullet(
        "Geospatial Predictive Modeling",
        "Developed Random Forest and Gradient Boosting regression models in MATLAB for agricultural crop-yield forecasting and NDVI vegetation index analysis across multi-temporal satellite datasets."
    )

    # PAGE BREAK FOR CRISP 2-PAGE LAYOUT
    doc.add_page_break()

    # 4. SELECTED ENGINEERING PROJECTS
    add_section_heading("Selected Engineering Projects", space_before=2)

    # Thai & Lao LPR Engine
    add_item_subheading(
        "Thai & Lao License Plate Recognition & Traffic Analytics",
        "Sep 2025 – Sep 2026",
        "Applied Computer Vision  |  github.com/kwankhaosiva-repo/Thai-License-Plate-Recognition-API-old"
    )
    add_bullet(
        "Commercially Permissive Multi-Stage Architecture",
        "Designed modular multi-stage LPR pipeline using 100% commercially permissive architectures (PicoDet-S [Apache-2.0], LibreDFINE-Nano [MIT], "
        "MobileNetV4, CTC OCR) exported to ONNX (Opset 18) to avoid copyleft AGPL licensing constraints inherent in standard YOLO models."
    )
    add_bullet(
        "Train-Serve Contract Parity & CPU Latency",
        "Resolved train-serve distribution shift by standardizing preprocessing contracts (dynamic ambient median background padding and native stretch resolution parity), "
        "improving provincial classification accuracy by +5.8% and stabilizing CPU inference at ~75–95ms for detection stages (~200ms full-pipeline)."
    )
    add_bullet(
        "Combined Multi-Country Benchmark",
        "Evaluated across 2,300+ combined validation crops (77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, "
        "and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus)."
    )
    add_bullet(
        "Highway Lane Straddling & BEV Homography Engine",
        "Prototyped a highway lane straddling detection engine (lane_engine.py) utilizing 4-point planar corridor calibration (3.5m x 35m) "
        "and shadow-immune cab/wheel baseline geometry; projected vehicle footprints onto a top-down Bird's Eye View (BEV) radar plane to evaluate lane boundary crossings."
    )
    add_bullet(
        "Cloud Persistence Architecture",
        "Implemented high-throughput asynchronous persistence streaming plate crops and detection metadata to Cloud Firestore and BigQuery "
        "without blocking the real-time inference loop."
    )

    # Thai Legal RAG (RagLaw)
    add_item_subheading(
        "Thai Legal Advisory Assistant (RagLaw)",
        "Mar 2026 – Sep 2026",
        "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old"
    )
    add_bullet(
        "Large-Scale Vector Database",
        "Built production-ready Thai legal RAG system indexing 660,000+ legal text vectors (Supreme Court precedent rulings, "
        "Civil/Commercial Code, Criminal Code) on Pinecone Serverless."
    )
    add_bullet(
        "Hierarchical Regex Chunking",
        "Engineered custom hierarchical legal chunker (thai_law_splitter) using regex patterns to parse and preserve statutory "
        "section, paragraph, and subsection boundaries with automatic metadata injection."
    )
    add_bullet(
        "Query Transformation & Hybrid Retrieval",
        "Developed automated Statutory Query Transformation converting informal colloquial speech into structured legal search queries and formal articles; "
        "combined dense multilingual embeddings with sparse BM25 via Reciprocal Rank Fusion (RRF) and implemented a LangGraph-based workflow with multi-LLM failover routing across 4 cloud providers."
    )

    # Multi-Agent Financial Assistant
    add_item_subheading(
        "Multi-Agent Financial Research Assistant",
        "Dec 2025 – Sep 2026",
        "Personal Project • Autonomous Agents  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old"
    )
    add_bullet(
        "Deterministic Math & Multi-Agent Flow",
        "Architected multi-agent equity analysis workflow coordinating specialized agents (Fundamental Valuation, "
        "Technical Analysis with EMA/RSI/MACD, News Sentiment, and Risk Reviewer Gatekeeper)."
    )
    add_bullet(
        "Math Hallucination Prevention & Failover Router",
        "Decoupled quantitative calculations from LLM inference by enforcing deterministic Pandas computation for all financial formulas and technical indicators "
        "to reduce mathematical errors from LLM-generated outputs; implemented resilient multi-provider LLM failover router deployed on GCP Cloud Run with Cloud Firestore caching."
    )

    # 5. EDUCATION
    add_section_heading("Education", space_before=4)
    add_item_subheading(
        "Chulalongkorn University",
        "2021 – 2025",
        "Bachelor of Engineering in Survey Engineering  |  Bangkok, Thailand"
    )
    p_course = doc.add_paragraph()
    p_course.paragraph_format.left_indent = Inches(0.25)
    p_course.paragraph_format.first_line_indent = Inches(-0.15)
    p_course.paragraph_format.space_before = Pt(0)
    p_course.paragraph_format.space_after = Pt(2)
    p_course.paragraph_format.line_spacing = 1.10
    r_cc = p_course.add_run("•  Relevant Coursework: ")
    r_cc.font.bold = True
    r_cc.font.color.rgb = COLOR_ACCENT
    p_course.add_run("Artificial Intelligence for Engineers, Geospatial Data Science and Analysis, Numerical Methods, Spatial Database Systems")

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
        section.top_margin = Inches(0.40)
        section.bottom_margin = Inches(0.40)
        section.left_margin = Inches(0.48)
        section.right_margin = Inches(0.48)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(8.8)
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
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon  •  github.com/kwankhaosiva-repo")
    r_c1.font.size = Pt(8.3)
    r_c1.font.color.rgb = COLOR_MUTED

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
        p.paragraph_format.space_after = Pt(1.2)
        p.paragraph_format.line_spacing = 1.06
        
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
        "AI Engineer with hands-on experience developing computer vision systems, LLM applications, and cloud-based AI services. "
        "Experienced in CPU-optimized inference, hybrid RAG, and AI automation for operational efficiency and cost optimization."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Core", "Python, SQL, Bash, MATLAB, Pandas, NumPy"),
        ("AI/ML & Computer Vision", "PyTorch, OpenCV, OpenVINO (FP16), ONNX Runtime, PicoDet-S, LibreDFINE, YOLOv11/v8, InsightFace (ArcFace), MobileNetV2/V3/V4, CTC OCR, Planar Homography (BEV)"),
        ("GenAI, LLMs & Retrieval", "Hybrid RAG, LangGraph, Pinecone Serverless, Dense Embeddings, BM25, Reciprocal Rank Fusion (RRF), Multi-LLM Routers, Function Calling / JSON Mode"),
        ("Backend & Cloud Infrastructure", "FastAPI, Docker, Google Cloud Run, Cloud Firestore, BigQuery, GCP Secret Manager, Cloud Build, MySQL (SSH Tunneling), Playwright, Pydantic, Regex"),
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
        "StaffLenz AI — Real-Time Edge Vision Platform (PoC)",
        "Developed and benchmarked an edge-to-cloud vision pipeline combining YOLOv11-Pose, ArcFace (512D), and OpenVINO FP16; "
        "achieved 60+ FPS on edge CPUs with sub-50ms inference latency, demonstrating potential to avoid an estimated $750–$1,260/month in cloud GPU costs at a 100-camera scale."
    )
    add_b(
        "Biometric Stability, Spatial Analytics & Attendance",
        "Developed an 8-profile multi-angle face enrollment system (Yaw/Pitch/Roll filtering) to minimize identity mismatches alongside polygon "
        "desk zoning; prototyped automated attendance tracking for a 100-employee requirement, projected to save ~34 minutes of manual HR check-in daily."
    )
    add_b(
        "Voice Query Ingestion Pipeline",
        "Built asynchronous real estate query pipeline utilizing Groq Whisper-large-v3 (<1s Thai STT) and Llama 3.3 70B JSON mode, "
        "mapping unstructured speech into 25+ database filters with ~2–3s end-to-end cloud latency and replacing manual form filtering."
    )
    add_b(
        "Automated QA & Logic Auditing Framework",
        "Developed Playwright & Python automated QA framework auditing pre-production MySQL database records via secure SSH tunneling across ~1,000 Feng Shui "
        "compatibility scoring test cases, compressing QA cycle time from 3 hours to ~30 minutes."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "Aerial CV & Geospatial Modeling",
        "Trained YOLO and OpenCV crack detection models on aerial drone imagery; built Random Forest and Gradient Boosting regression models "
        "in MATLAB for agricultural crop-yield prediction and NDVI analysis."
    )

    # 4. Projects
    add_sec_heading("Selected Engineering Projects")
    add_subheading("Thai & Lao License Plate Recognition & Traffic Analytics", "Sep 2025 – Sep 2026", "Applied Computer Vision  |  github.com/kwankhaosiva-repo/Thai-License-Plate-Recognition-API-old")
    add_b(
        "",
        "Engineered modular multi-stage LPR pipeline using commercially permissive models (PicoDet-S [Apache-2.0], LibreDFINE [MIT], MobileNetV4, CTC OCR) "
        "exported to ONNX (Opset 18), avoiding copyleft AGPL licensing constraints."
    )
    add_b(
        "",
        "Resolved train-serve distribution shift via input resolution parity and ambient median padding (+5.8% accuracy); "
        "achieved ~200ms full-pipeline CPU inference (<95ms per component) within the 500ms checkpoint time budget."
    )
    add_b(
        "",
        "Evaluated across 2,300+ combined Thai & Lao validation crops, achieving 99.42% character recall, 98.80% province accuracy, "
        "and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus); prototyped a 4-point homography lane-straddling detection engine."
    )

    add_subheading("Thai Legal Advisory Assistant (RagLaw)", "Mar 2026 – Sep 2026", "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Statutory Transformation & RAG",
        "Indexed 660,000+ legal text vectors on Pinecone Serverless with hierarchical chunking; engineered Statutory Query Transformation "
        "resolving colloquial queries into formal articles prior to hybrid dense-BM25 retrieval (RRF)."
    )
    add_b(
        "Multi-LLM Failover Router",
        "Implemented a LangGraph-based workflow with doc grading and multi-LLM failover routing across 4 cloud providers on GCP Cloud Run."
    )

    add_subheading("Multi-Agent Financial Research Assistant", "Dec 2025 – Sep 2026", "Personal Project • Autonomous Agents  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Deterministic Math & Multi-Agent Flow",
        "Built multi-agent equity analysis system (Fundamental, Technical, News, Risk Reviewer) decoupling quantitative formulas into deterministic "
        "Pandas calculations to reduce mathematical errors from LLM-generated outputs; deployed on Cloud Run with Firestore."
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
    r_ed = p_ed.add_run("• Coursework & Credentials: ")
    r_ed.font.bold = True
    r_ed.font.color.rgb = COLOR_ACCENT
    p_ed.add_run("AI for Engineers, Geospatial Data Science, Numerical Methods  |  TOEIC: 580  |  Thai (Native)")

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
        section.top_margin = Inches(0.40)
        section.bottom_margin = Inches(0.40)
        section.left_margin = Inches(0.48)
        section.right_margin = Inches(0.48)

    style_normal = doc.styles['Normal']
    font = style_normal.font
    font.name = 'Calibri'
    font.size = Pt(8.8)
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
    r_c1 = p_contact.add_run("Bangkok, Thailand  •  (+66) 95-959-6921  •  Kwankhaosiva@gmail.com  •  linkedin.com/in/kwankhao-sivasomboon  •  github.com/kwankhaosiva-repo")
    r_c1.font.size = Pt(8.3)
    r_c1.font.color.rgb = COLOR_MUTED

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
        p.paragraph_format.space_after = Pt(1.2)
        p.paragraph_format.line_spacing = 1.06
        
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
        "Data Analyst with an engineering background from Chulalongkorn University, with practical experience in Python (Pandas, NumPy, SciPy) and SQL (MySQL, BigQuery). "
        "Experienced in relational database queries, statistical feature modeling, geospatial coordinate transformations, and data ingestion and automation "
        "workflows using MySQL and Cloud Firestore. Demonstrated ability to develop automated QA audit frameworks that validate business logic against database records, "
        "reducing validation time from 3 hours to 30 minutes."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data Manipulation", "Python, SQL (MySQL, PostgreSQL, BigQuery SQL), Pandas, NumPy, SciPy, MATLAB, Bash, Regex, JSON/Parquet"),
        ("Statistical Modeling & Analytics", "Predictive Regression (Random Forest, Gradient Boosting), Time-Series NDVI Analysis, Feature Engineering, Relational Data Validation, Spatial Homography & Coordinate Mapping"),
        ("Data Integration & Automation", "Data Ingestion & Automation, Google BigQuery, Cloud Firestore, MySQL (SSH Tunneling), REST APIs, Data Schema Validation, Playwright QA Database Auditing"),
        ("DevOps, BI & Tooling", "Docker, GCP Cloud Run, GCP Secret Manager, Git, Jupyter Notebooks, GSpread / Google Sheets Automation, QGIS"),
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
        "StaffLenz AI — Unit Economics & Spatial Analytics",
        "Modeled edge-vs-cloud infrastructure economics for an RTSP vision analytics pipeline, validating CPU feasibility to avoid an estimated "
        "$750–$1,260/month in cloud GPU costs at a 100-camera scale; prototyped polygon desk attendance tracking projected to save ~34 minutes of manual HR check-in daily."
    )
    add_b(
        "Algorithmic Real Estate Scoring & Feature Modeling",
        "Developed multi-factor property scoring models evaluating transit walking matrices (OSRM / Maps APIs), amenity density, "
        "and price/sqm statistical distribution relative to neighborhood baselines; maintained data sync between MySQL and Cloud Firestore."
    )
    add_b(
        "Automated QA & Data Consistency Auditing",
        "Developed Playwright & Python data audit framework across ~1,000 algorithmic scoring test cases, validating production database records "
        "against reference math and compressing QA validation cycle from 3 hours to ~30 minutes (6x faster)."
    )
    add_b(
        "Voice-to-Data Ingestion & Parameter Extraction",
        "Built asynchronous voice query pipeline utilizing Groq Whisper and LLM JSON extraction, parsing unstructured Thai conversational speech "
        "into 25+ relational database filter parameters in ~2–3s, replacing manual form filtering."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  Data & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "Geospatial Predictive Modeling & Regression Analysis",
        "Built Random Forest and Gradient Boosting regression models in MATLAB for multi-temporal agricultural crop-yield forecasting and NDVI vegetation index trend analysis across satellite and aerial drone sensor datasets."
    )
    add_b(
        "High-Resolution Geospatial Data Analytics",
        "Processed and categorized large-scale aerial drone inspection data to model structural defect frequencies, applying spatial coordinate mapping and defect distribution statistics."
    )

    # 4. Projects
    add_sec_heading("Selected Technical Projects")
    add_subheading("Multi-Country Vehicle Data & Spatial Analytics", "Sep 2025 – Sep 2026", "Spatial Data & Computer Vision  |  github.com/kwankhaosiva-repo/Thai-License-Plate-Recognition-API-old")
    add_b(
        "",
        "Built a 2D-to-world spatial transformation prototype (lane_engine.py) using 4-point corridor calibration (3.5m x 35m) and physical vehicle baseline geometry to evaluate vehicle lane departures using calibrated top-down Bird's Eye View (BEV) coordinates."
    )
    add_b(
        "",
        "Curated and balanced a multi-country benchmark dataset using WeightedRandomSampler and synthetic generation; audited train-serve distribution parity (+5.8% accuracy) achieving 99.42% character recall and 98.80% province accuracy across 2,300+ validation crops."
    )
    add_b(
        "",
        "Validated end-to-end recognition performance at 86.4% single-frame exact match (>95.5% via 3–5 frame temporal consensus), persisting detection records asynchronously to Google BigQuery and Cloud Firestore without blocking the real-time inference loop."
    )

    add_subheading("Financial Data Intelligence & Multi-Agent Equity Screener", "Dec 2025 – Sep 2026", "Quantitative Analytics & Automation  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Deterministic Financial Analytics Engine",
        "Developed an automated financial analytics pipeline in Python/Pandas computing technical indicators (EMA, RSI, Bollinger Bands, "
        "MACD, Volume Support) and financial ratios (D/E, P/E, Operating Margin) across user watchlists; developed 3-bucket evidence synthesis separating math from LLMs to reduce mathematical errors from LLM-generated outputs, delivering structured multi-factor market briefs via interactive LINE Flex cards."
    )

    add_subheading("Large-Scale Knowledge Retrieval & Text Analytics (RagLaw)", "Mar 2026 – Sep 2026", "Information Retrieval & Vector Data  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Vector Database & Information Retrieval Analytics",
        "Indexed 660,000+ legal text vectors on Pinecone Serverless using regex-based hierarchical statutory chunking (thai_law_splitter); "
        "engineered automated query disambiguation and hybrid search fusing dense vectors with sparse BM25 (RRF)."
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
    r_ed = p_ed.add_run("• Coursework & Credentials: ")
    r_ed.font.bold = True
    r_ed.font.color.rgb = COLOR_ACCENT
    p_ed.add_run("Geospatial Data Science and Analysis, Spatial Database Systems, Artificial Intelligence for Engineers, Numerical Methods  |  TOEIC: 580  |  Thai (Native)")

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
