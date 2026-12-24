from pathlib import Path
import re
import shutil

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(__file__).resolve().parent
SOURCE = OUTPUT / "resume_ai_workflow.md"
DEST = OUTPUT / "resume_ai_workflow.docx"
ASSET_COPY = ROOT / "assets" / "Kwankhao_Sivasomboon_Resume_AI_Workflow.docx"


def clean_markup(text):
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return text.replace("**", "").replace("`", "").replace("*", "")


def main():
    doc = Document()
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.top_margin = Inches(0.52)
    section.bottom_margin = Inches(0.52)
    section.left_margin = Inches(0.62)
    section.right_margin = Inches(0.62)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(9.2)
    normal.font.color.rgb = RGBColor(15, 23, 42)
    normal.paragraph_format.space_after = Pt(2.5)
    normal.paragraph_format.line_spacing = 1.04

    lines = SOURCE.read_text(encoding="utf-8").splitlines()
    first_name = True
    for line in lines:
        text = line.strip()
        if not text or text == "---":
            continue
        if text.startswith("# "):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_after = Pt(2)
            run = p.add_run(text[2:])
            run.bold = True
            run.font.size = Pt(17)
            run.font.color.rgb = RGBColor(15, 23, 42)
            first_name = False
        elif text.startswith("## "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(5)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.keep_with_next = True
            p.paragraph_format.space_before = Pt(5)
            pPr = p._p.get_or_add_pPr()
            borders = OxmlElement("w:pBdr")
            bottom = OxmlElement("w:bottom")
            for key, value in (("val", "single"), ("sz", "5"), ("space", "3"), ("color", "CBD5E1")):
                bottom.set(qn(f"w:{key}"), value)
            borders.append(bottom)
            pPr.append(borders)
            run = p.add_run(clean_markup(text[3:]))
            run.bold = True
            run.font.size = Pt(10)
            run.font.color.rgb = RGBColor(30, 41, 59)
        elif text.startswith("### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(3)
            p.paragraph_format.space_after = Pt(1)
            p.paragraph_format.keep_with_next = True
            run = p.add_run(clean_markup(text[4:]))
            run.bold = True
            run.font.size = Pt(9.4)
        elif text.startswith("-"):
            p = doc.add_paragraph(style="List Bullet")
            p.paragraph_format.left_indent = Inches(0.22)
            p.paragraph_format.first_line_indent = Inches(-0.12)
            p.paragraph_format.space_after = Pt(2)
            p.add_run(clean_markup(text[1:].strip()))
        else:
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if first_name else WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_after = Pt(3 if first_name else 2.5)
            p.add_run(clean_markup(text))
            if first_name:
                first_name = False

    doc.core_properties.title = "Kwankhao Sivasomboon — AI-Assisted Engineering Resume"
    doc.core_properties.subject = "AI engineering and AI-assisted product development"
    doc.save(DEST)
    shutil.copy2(DEST, ASSET_COPY)
    print(DEST)
    print(ASSET_COPY)


if __name__ == "__main__":
    main()
