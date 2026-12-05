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
        "AI Engineer with experience developing computer vision systems, Generative AI applications, and cloud-based AI services. "
        "Skilled in optimizing AI model inference, building RAG systems, and automating workflows across edge and cloud environments, with a focus on performance and operational efficiency. "
        "Proven track record deploying hardware-accelerated edge inference (OpenVINO, ONNX, PicoDet-S, LibreDFINE, ArcFace) achieving 60+ FPS on consumer CPUs, "
        "building high-accuracy retrieval systems (Pinecone, BM25, LangGraph) across 660K+ vectors, and engineering resilient cloud services on Google Cloud Run and BigQuery."
    )
    r_sum.font.color.rgb = COLOR_PRIMARY

    # 2. SKILLS
    add_section_heading("Technical Skills")
    skills_data = [
        ("Programming & Data", "Python, SQL, Pandas, NumPy, MATLAB"),
        ("AI & Computer Vision", "PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime"),
        ("GenAI & Retrieval", "LLM Applications, RAG, LangGraph, Embeddings, BM25, Pinecone"),
        ("Backend & Cloud", "FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, BigQuery, Firestore"),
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
        "Computer Vision Infrastructure Inspection & LiDAR",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )
    add_bullet(
        "Geospatial Predictive Modeling",
        "Developed Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral, NDVI, and multi-temporal geospatial data."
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
        "SICK TEMS 3D LiDAR Ingestion & Mesh Reconstruction",
        "Architected a local Windows Background Service and WPF Desktop Application (AI-assisted .NET 8/C# and Python) parsing binary LiDAR point clouds "
        "from internal SICK TEMS ports, performing direct scanline 3D mesh reconstruction, and forwarding non-blocking JSON payloads to production weighing, "
        "speed, lane-straddling, axle-spacing, classification, and LPR systems."
    )
    add_bullet(
        "Edge Storage, SQLite WAL & VMware Validation",
        "Optimized CPU and disk usage on GPU-less VMware edge hosts by persisting compact .data files (~20–50 KB/vehicle) with SQLite WAL indexing, "
        "automated retention purging, and on-demand .glb/JSON generation; validated standalone .exe binaries (TemsLidar.Service.exe, TemsLidar.Desktop.exe) prior to production handoff."
    )
    add_bullet(
        "2-Stage Localization & Permissive Architecture",
        "Engineered a 2-stage plate localization and rectification workflow (PicoDet-S rectangular plate detection followed by MobileNetV3 4-corner keypoint regression "
        "for perspective transform) and explicit Thai/Lao routing using commercially permissive models (Apache-2.0/MIT/BSD-3) exported to ONNX (Opset 18), avoiding AGPL constraints."
    )
    add_bullet(
        "Model Delivery & <=200ms CPU Latency",
        "Exported production Lao LPR recognition models to ONNX for integration into existing transport-sector software for Department of Land Transport operations, "
        "and standardized a commercially permissive Thai pipeline on PicoDet-S at ~200ms per plate on CPU (<=200ms target)."
    )
    add_bullet(
        "Combined Multi-Country Benchmark",
        "Evaluated across 2,300+ combined validation crops (77 Thai + 19 Lao provinces), achieving 99.42% character recall, 98.80% province accuracy, "
        "and 86.4% single-frame whole-plate match (>95.5% via 3–5 frame temporal consensus)."
    )
    add_bullet(
        "Highway Lane Straddling & BEV Homography Engine",
        "Developing a highway lane-straddling detection engine (lane_engine.py) for production deployment utilizing 4-point planar corridor calibration (3.5m x 35m) "
        "and shadow-immune cab/wheel baseline geometry on a top-down Bird's Eye View (BEV) radar plane."
    )
    add_bullet(
        "Cloud Persistence Architecture",
        "Implemented high-throughput asynchronous persistence streaming plate crops and detection metadata to Cloud Firestore and BigQuery "
        "without blocking the real-time inference loop."
    )

    # 4. SELECTED ENGINEERING PROJECTS
    add_section_heading("Selected Engineering Projects", space_before=4)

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
        "AI Engineer with experience developing computer vision systems, Generative AI applications, and cloud-based AI services. "
        "Skilled in optimizing AI model inference, building RAG systems, and automating workflows across edge and cloud environments, with a focus on performance and operational efficiency."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data", "Python, SQL, Pandas, NumPy, MATLAB"),
        ("AI & Computer Vision", "PyTorch, OpenCV, YOLO, Object Detection, OCR, OpenVINO, ONNX Runtime"),
        ("GenAI & Retrieval", "LLM Applications, RAG, LangGraph, Embeddings, BM25, Pinecone"),
        ("Backend & Cloud", "FastAPI, REST APIs, Docker, Google Cloud Run, MySQL, BigQuery, Firestore"),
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
        "Real-Time Edge AI & Face Recognition",
        "Developed and benchmarked a real-time edge AI system for person detection and face recognition using YOLOv11-Pose, ArcFace, and OpenVINO, "
        "achieving 60+ FPS and sub-50ms inference latency on edge CPUs with projected cloud GPU savings of $750–$1,260/month at a 100-camera scale."
    )
    add_b(
        "Face Enrollment & Attendance System",
        "Developed a multi-angle face enrollment system with 8 reference profiles to improve recognition reliability alongside desk location tracking, "
        "prototyped for a 100-employee requirement (~34 minutes of manual HR check-in saved daily)."
    )
    add_b(
        "Voice-Based Database Search",
        "Built a voice search system using Thai speech recognition (Groq Whisper) and LLMs (Llama 3.3) to convert spoken queries into 25+ database filter parameters "
        "with ~2–3s end-to-end cloud latency."
    )
    add_b(
        "Automated Testing & Data Validation",
        "Developed a Python and Playwright testing framework to validate MySQL records across ~1,000 test cases, reducing the validation cycle from 3 hours to 30 minutes."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  AI & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )
    add_b(
        "",
        "Developed Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral and geospatial data."
    )

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b(
        "Multi-Country License Plate Recognition",
        "Developed a license plate recognition system supporting Thai and Lao vehicles using PyTorch, OpenCV, and ONNX Runtime, achieving 99.42% character recall and 98.80% province accuracy."
    )
    add_b(
        "Deployment Readiness & CPU Optimization",
        "Exported Lao LPR models to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (PicoDet-S), achieving ~200ms processing time per plate on CPU."
    )
    add_b(
        "Vehicle Lane-Straddling Detection",
        "Developing a computer vision system to detect vehicles crossing or straddling lane markings using camera images."
    )
    add_b(
        "3D LiDAR Vehicle Reconstruction & Integration",
        "Developed a local Windows service and desktop app (AI-assisted .NET 8/C# and Python) to parse binary 3D LiDAR point clouds from SICK TEMS hardware, "
        "reconstruct 3D vehicle models, and forward JSON telemetry to weighing, speed, lane, axle, classification, and LPR systems."
    )
    add_b(
        "Edge Storage & CPU Optimization",
        "Designed compact binary storage (~20–50 KB/vehicle) with SQLite WAL indexing, automated retention purging, and on-demand 3D/JSON generation for GPU-less VMware edge machines, "
        "validating standalone .exe builds before production handoff."
    )

    # 4. Projects
    add_sec_heading("Selected Engineering Projects")
    add_subheading("Thai Legal Advisory Assistant (RagLaw)", "Mar 2026 – Sep 2026", "Personal Project • Hybrid RAG & LLMs  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Hybrid Legal RAG System",
        "Built a Thai legal RAG system with over 660,000 text vectors on Pinecone using hybrid retrieval (dense embeddings and BM25) to improve legal document search and query matching."
    )
    add_b(
        "Multi-LLM Workflow & Cloud Deployment",
        "Implemented a LangGraph workflow with document relevance checking and multi-LLM fallback across 4 cloud providers, deployed on GCP Cloud Run."
    )

    add_subheading("Multi-Agent Financial Research Assistant", "Dec 2025 – Sep 2026", "Personal Project • Autonomous Agents  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Multi-Agent Equity Analysis",
        "Developed a multi-agent financial research system covering fundamental analysis, technical indicators, news, and risk review; "
        "integrated deterministic Pandas calculations to reduce reliance on LLM-generated numerical outputs, deployed on Cloud Run with Firestore."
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
        "Data and AI professional with experience in Python, SQL, data analysis, and machine learning. "
        "Skilled in data processing, predictive modeling, and developing automated workflows to support data-driven analysis and improve operational efficiency. "
        "Experienced in working with structured data, analytical applications, and AI-powered solutions."
    )

    # 2. Skills
    add_sec_heading("Technical Skills")
    skills = [
        ("Programming & Data", "Python, SQL (MySQL, BigQuery), Pandas, NumPy, SciPy, MATLAB"),
        ("Analytics & Modeling", "Predictive Modeling (Random Forest, Gradient Boosting), Time-Series Analysis, Feature Engineering, Relational Data Validation"),
        ("Data Integration & Automation", "Data Ingestion & Automation, BigQuery, Cloud Firestore, MySQL, REST APIs, Playwright QA Auditing"),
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
        "Edge AI & Infrastructure Cost Analysis",
        "Evaluated edge CPU vs. cloud GPU economics for a real-time vision system, demonstrating potential savings of $750–$1,260/month at a 100-camera scale; "
        "prototyped attendance tracking projected to save ~34 minutes of manual HR check-in daily."
    )
    add_b(
        "Property Scoring & Data Sync",
        "Developed multi-factor real estate scoring models using transit walking distances, amenity density, and price-per-sqm baselines; "
        "maintained data synchronization between MySQL and Cloud Firestore."
    )
    add_b(
        "Automated Testing & Data Validation",
        "Built a Python and Playwright validation framework across ~1,000 test cases to verify MySQL database records against reference calculations, "
        "reducing QA validation time from 3 hours to 30 minutes (6x faster)."
    )
    add_b(
        "Voice-Based Database Search",
        "Built a voice query pipeline using Thai speech recognition and LLMs to convert spoken requests into 25+ relational database filter parameters in ~2–3 seconds."
    )

    add_subheading("Sky Visual Imaging Venture (SKYVIV)  |  Data & Geospatial Intern", "May 2024 – Jul 2024", "Bangkok, Thailand")
    add_b(
        "Geospatial Predictive Modeling",
        "Developed Random Forest and Gradient Boosting regression models in MATLAB to predict crop yield using multispectral and geospatial data."
    )
    add_b(
        "Drone Inspection & LiDAR Data Analysis",
        "Applied YOLO and OpenCV to drone imagery for structural crack detection in pipe inspection, and processed LiDAR data for 3D modeling workflows."
    )

    # 3B. Project-Based Experience
    add_sec_heading("Project-Based Experience")
    add_subheading("TELEWORK INTEGRATION COMPANY LIMITED  |  AI Engineer (Project-based)", "Project engagements: Sep 2025 & Sep 2026 – Present", "Bangkok, Thailand")
    add_b(
        "3D LiDAR Telemetry & Data Storage",
        "Built a local Windows service and desktop app to ingest binary 3D LiDAR streams from SICK TEMS hardware, store compact raw .data (~20–50 KB/vehicle) in SQLite WAL "
        "with automated retention purging, and forward JSON telemetry to weighing, speed, lane, axle, classification, and LPR systems."
    )
    add_b(
        "Multi-Country Vehicle Data & Recognition",
        "Curated and balanced a multi-country Thai and Lao vehicle plate dataset, achieving 99.42% character recall and 98.80% province accuracy across 2,300+ validation crops."
    )
    add_b(
        "Model Delivery & Cloud Logging",
        "Exported Lao recognition modules to ONNX for integration into existing transportation software and optimized a commercially permissive Thai pipeline (~200ms per plate on CPU), "
        "logging detection records asynchronously to Google BigQuery and Cloud Firestore."
    )
    add_b(
        "Vehicle Lane-Straddling Detection",
        "Developing a computer vision system to detect vehicles crossing or straddling lane markings from camera images for transport-sector deployment."
    )

    # 4. Projects
    add_sec_heading("Selected Technical Projects")
    add_subheading("Financial Data Intelligence & Multi-Agent Equity Screener", "Dec 2025 – Sep 2026", "Quantitative Analytics & Automation  |  github.com/kwankhaosiva-repo/SM_Stock_AIAgent-old")
    add_b(
        "Financial Analytics & Multi-Source Reporting",
        "Developed an automated financial analytics pipeline in Python/Pandas computing technical indicators (EMA, RSI, Bollinger Bands, "
        "MACD, Volume Support) and financial ratios (D/E, P/E, Operating Margin); built a structured report separating Pandas math from LLM outputs via LINE Flex cards."
    )

    add_subheading("Large-Scale Knowledge Retrieval & Text Analytics (RagLaw)", "Mar 2026 – Sep 2026", "Information Retrieval & Vector Data  |  github.com/kwankhaosiva-repo/RAG_Local_Law-old")
    add_b(
        "Vector Database & Hybrid Search",
        "Indexed and structured over 660,000 legal text vectors on Pinecone Serverless using regex-based document chunking and hybrid search (dense vectors and BM25) to improve search accuracy."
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
