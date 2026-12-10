from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT

INK = colors.HexColor("#0f1530")
MUTED = colors.HexColor("#4a5170")
ACCENT = colors.HexColor("#0a7d8c")   # printable teal stand-in for neon cyan
ACCENT2 = colors.HexColor("#5b3aa6")  # printable violet stand-in

doc = SimpleDocTemplate(
    "/home/claude/subramani-portfolio/public/resume.pdf",
    pagesize=A4,
    topMargin=16 * mm,
    bottomMargin=14 * mm,
    leftMargin=18 * mm,
    rightMargin=18 * mm,
    title="Subramani - Resume",
    author="Subramani",
)

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    "Name", parent=styles["Title"], fontName="Helvetica-Bold",
    fontSize=24, leading=28, textColor=INK, alignment=TA_LEFT, spaceAfter=2,
)
role_style = ParagraphStyle(
    "Role", parent=styles["Normal"], fontName="Helvetica",
    fontSize=11.5, textColor=ACCENT, spaceAfter=4,
)
contact_style = ParagraphStyle(
    "Contact", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.5, textColor=MUTED, spaceAfter=0,
)
section_style = ParagraphStyle(
    "Section", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=11, textColor=ACCENT2, spaceBefore=8, spaceAfter=4,
    letterSpacing=1,
)
body_style = ParagraphStyle(
    "Body", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.8, leading=13.5, textColor=INK, spaceAfter=3,
)
job_title_style = ParagraphStyle(
    "JobTitle", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=10.5, textColor=INK, spaceAfter=1,
)
job_meta_style = ParagraphStyle(
    "JobMeta", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=9.5, textColor=MUTED, spaceAfter=3,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.8, leading=13.5, textColor=INK, leftIndent=10, spaceAfter=2,
)

story = []

story.append(Paragraph("SUBRAMANI", name_style))
story.append(Paragraph("BCA Student | Python Developer | Web Developer | ML Enthusiast", role_style))
story.append(Paragraph(
    "Singampunari, Tamil Nadu, India &nbsp;|&nbsp; krsubramani488@gmail.com &nbsp;|&nbsp; "
    "+91 8248520488 &nbsp;|&nbsp; github.com/krsubramani488-rgb",
    contact_style,
))
story.append(Spacer(1, 8))
story.append(HRFlowable(width="100%", thickness=1.2, color=ACCENT, spaceAfter=6))

# Summary
story.append(Paragraph("PROFILE", section_style))
story.append(Paragraph(
    "Motivated BCA student with foundational skills in HTML, JavaScript, C, Python, and web "
    "development. Experienced in academic projects, Python programming, and machine learning "
    "concepts through practical coursework and internships. Strong problem-solving and "
    "collaboration abilities with an interest in developing efficient software solutions.",
    body_style,
))

# Experience
story.append(Paragraph("EXPERIENCE", section_style))

story.append(Paragraph("Python Programming Intern &mdash; Phoenix Software", job_title_style))
story.append(Paragraph("2025", job_meta_style))
for point in [
    "Writing and debugging Python programs",
    "Solving programming issues and practical coding assignments",
    "Improved understanding of real-world software workflows",
]:
    story.append(Paragraph(f"&bull;&nbsp; {point}", bullet_style))

story.append(Spacer(1, 2))
story.append(Paragraph("Academic Project Contributor &mdash; Fake Product Review Monitoring and Removal System", job_title_style))
story.append(Paragraph("2024 &ndash; 2025", job_meta_style))
for point in [
    "Performed data preprocessing and feature extraction on review datasets",
    "Implemented a Python-based model for fake review detection",
]:
    story.append(Paragraph(f"&bull;&nbsp; {point}", bullet_style))

# Project
story.append(Paragraph("FEATURED PROJECT", section_style))
story.append(Paragraph("Fake Product Review Monitoring and Removal System", job_title_style))
story.append(Paragraph(
    "Built an end-to-end pipeline to flag suspicious product reviews using data preprocessing, "
    "feature extraction, and a Python classification model &mdash; reducing reliance on manual "
    "review moderation.",
    bullet_style,
))

# Skills table
story.append(Paragraph("TECHNICAL SKILLS", section_style))
skills_data = [
    ["Programming", "Python, JavaScript, C, HTML"],
    ["Tools & Cloud", "AWS Basics, Microsoft 365, Oracle Cloud Infrastructure, Hibernate, Java Spring"],
    ["AI / ML", "Machine Learning Basics, Data Preprocessing, Feature Extraction"],
    ["Web", "Front-End Development, Responsive Web Design"],
]
skills_table = Table(skills_data, colWidths=[100, 360])
skills_table.setStyle(TableStyle([
    ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
    ("FONTNAME", (1, 0), (1, -1), "Helvetica"),
    ("FONTSIZE", (0, 0), (-1, -1), 9.6),
    ("TEXTCOLOR", (0, 0), (0, -1), ACCENT2),
    ("TEXTCOLOR", (1, 0), (1, -1), INK),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(skills_table)

# Education
story.append(Paragraph("EDUCATION", section_style))
story.append(Paragraph("Bachelor of Computer Applications (BCA)", job_title_style))
story.append(Paragraph(
    "Latha Mathavan Arts &amp; Science College, Kamarajar University &mdash; Expected Graduation: 2026",
    job_meta_style,
))
story.append(Paragraph("Higher Secondary (Bio-Maths)", job_title_style))
story.append(Paragraph("Government Boys' High School &mdash; Score: 60%", job_meta_style))

# Certifications
story.append(Paragraph("CERTIFICATIONS", section_style))
for cert in [
    "Oracle Cloud Infrastructure Certification (2025)",
    "Hibernate Framework Basics",
    "Java Spring Network Course",
    "Python Internship Completion (2025)",
]:
    story.append(Paragraph(f"&bull;&nbsp; {cert}", bullet_style))

# Soft skills + languages
story.append(Paragraph("SOFT SKILLS", section_style))
story.append(Paragraph(
    "Problem Solving &middot; Team Collaboration &middot; Communication &middot; Adaptability &middot; "
    "Time Management &middot; Networking &middot; Presentation Skills",
    body_style,
))
story.append(Paragraph("LANGUAGES", section_style))
story.append(Paragraph("English (Fluent) &middot; French (Basic)", body_style))

doc.build(story)
print("done")
