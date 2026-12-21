"""Builds Heena Kausar Sayed's one-page resume PDF. See README.md in this folder."""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_RIGHT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether,
    HRFlowable, ListFlowable, ListItem,
)

from pathlib import Path

HERE = Path(__file__).resolve().parent

# Two versions:
#   python make_resume.py            public: no phone  -> ../../public/resume.pdf (portfolio + GitHub)
#   python make_resume.py --private  private: with phone -> Downloads/HeenaKausarSayed_Resume.pdf
#                                     and Documents/resume/HeenaKausarSayedResume_<MonthYear>.pdf
# The phone number is read from phone.local in this folder, which .gitignore (*.local) keeps off GitHub.
PRIVATE = "--private" in sys.argv
PHONE = ""
if PRIVATE:
    phone_file = HERE / "phone.local"
    if not phone_file.exists():
        sys.exit("phone.local not found: create it in docs/resume with your phone number on one line.")
    PHONE = phone_file.read_text(encoding="utf-8").strip()
OUT = str(Path.home() / "Downloads" / "HeenaKausarSayed_Resume.pdf") if PRIVATE \
    else str(HERE.parents[1] / "public" / "resume.pdf")

pdfmetrics.registerFont(TTFont("Body", "C:/Windows/Fonts/calibri.ttf"))
pdfmetrics.registerFont(TTFont("Body-Bold", "C:/Windows/Fonts/calibrib.ttf"))
pdfmetrics.registerFont(TTFont("Body-Italic", "C:/Windows/Fonts/calibrii.ttf"))
pdfmetrics.registerFontFamily("Body", normal="Body", bold="Body-Bold", italic="Body-Italic", boldItalic="Body-Bold")

INK = colors.HexColor("#111822")
MUTED = colors.HexColor("#4a5868")
ACCENT = colors.HexColor("#2f6fd6")  # portfolio light-mode accent
RULE = colors.HexColor("#dbe2ea")

def S(name, **kw):
    base = dict(fontName="Body", fontSize=9.8, leading=12.4, textColor=INK)
    base.update(kw)
    return ParagraphStyle(name, **base)

name_s = S("name", fontName="Body-Bold", fontSize=22, leading=25)
title_s = S("title", fontSize=11.5, leading=14.5, textColor=ACCENT)
contact_s = S("contact", fontSize=9.3, leading=11.5, textColor=MUTED)
section_s = S("section", fontName="Body-Bold", fontSize=10.5, leading=13, textColor=ACCENT, spaceBefore=4.5)
body_s = S("body")
head_s = S("head", fontSize=10.3, leading=13)
right_s = S("right", fontSize=9.3, leading=13, textColor=MUTED, alignment=TA_RIGHT)
bullet_s = S("bullet")
skill_s = S("skill", leading=12.6)

W = A4[0] - 28 * mm - 12  # frame has 6pt padding each side

def section(title):
    return [
        Paragraph(title.upper(), section_s),
        HRFlowable(width="100%", thickness=0.8, color=RULE, spaceBefore=1, spaceAfter=3),
    ]

def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, bullet_s), leftIndent=10, value="•") for t in items],
        bulletType="bullet", bulletFontName="Body", bulletFontSize=8.5,
        bulletColor=ACCENT, leftIndent=10, spaceBefore=1,
    )

def heading(left, right):
    t = Table([[Paragraph(left, head_s), Paragraph(right, right_s)]], colWidths=[W * 0.72, W * 0.28])
    t.setStyle(TableStyle([
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
    ]))
    return t

def accent(text):
    return f"<font color='#2f6fd6'>{text}</font>"

def muted(text):
    return f"<font color='#4a5868'>{text}</font>"

def link(url, text, color="#4a5868"):
    return f'<link href="{url}" color="{color}">{text}</link>'

def entry(left, right, items):
    return KeepTogether([heading(left, right), bullets(items), Spacer(1, 2.5)])

SEP = "&nbsp;&nbsp;•&nbsp;&nbsp;"
story = []

# ---------- Header ----------
story += [
    Paragraph("HEENA KAUSAR SAYED", name_s),
    Paragraph("Software Developer&nbsp;&nbsp;|&nbsp;&nbsp;Frontend&nbsp;&nbsp;|&nbsp;&nbsp;React.js&nbsp;&nbsp;|&nbsp;&nbsp;Next.js&nbsp;&nbsp;|&nbsp;&nbsp;TypeScript", title_s),
    Spacer(1, 2),
    Paragraph(
        (PHONE + SEP if PHONE else "")
        + link("mailto:heenasayed384@gmail.com", "heenasayed384@gmail.com") + SEP
        + link("https://github.com/heena384", "github.com/heena384") + SEP
        + link("https://www.linkedin.com/in/heena-kausar-sayed-a114541a0", "linkedin.com/in/heena-kausar-sayed-a114541a0"),
        contact_s),
]

# ---------- Summary ----------
story += section("Summary")
story.append(Paragraph(
    "Software Developer with 4+ years of experience building responsive, scalable web applications with "
    "<b>React.js, Next.js, TypeScript and JavaScript</b>. Experienced in reusable component libraries, REST API "
    "integration, complex UI workflows and performance optimization across CRM, ERP, fintech and logistics products. "
    "Uses AI-assisted development (Claude Code, Gemini, Cursor) to ship faster, and is currently learning Node.js, "
    "Express.js and MongoDB through a full stack developer course.",
    body_s))

# ---------- Skills ----------
story += section("Technical Skills")
skills = [
    ("Languages", "JavaScript (ES6+), TypeScript, HTML5, CSS3"),
    ("Frontend", "React.js, Next.js, Redux, Redux Toolkit, Context API, custom hooks, React Native, Flutter, responsive design"),
    ("UI Libraries", "Material UI, Ant Design, Bootstrap"),
    ("Performance", "React.memo, useMemo, useCallback, lazy loading, code splitting, reducing re-renders"),
    ("APIs &amp; Auth", "REST API integration, Keycloak"),
    ("Testing &amp; Tools", "Jest, Playwright, Git, GitHub, VS Code, Cursor, Antigravity, Vite, Salesforce"),
    ("AI Development", "Claude Code, Gemini, OpenRouter, AI agents, agent skills, herdr, Plannotator, prompt engineering"),
]
for k, v in skills:
    story.append(Paragraph(f"<b>{k}:</b>&nbsp; {v}", skill_s))

# ---------- AI ----------
story += section("AI-Assisted Development")
story.append(bullets([
    "Use <b>Claude Code, Gemini, Cursor</b> and <b>OpenRouter</b> models for code generation, debugging, refactoring and "
    "documentation; create <b>reusable agent skills</b> and review AI plans in <b>Plannotator</b> before changes are applied.",
    "Manage <b>multiple coding agents in parallel with herdr</b>, keeping agent sessions running across Windows and WSL.",
]))

# ---------- Experience ----------
story += section("Experience")
story.append(entry(
    "<b>Software Developer</b>" + SEP + accent("Jobbersoft"),
    "Remote&nbsp;&nbsp;|&nbsp;&nbsp;02/2025 – Present",
    [
        "Develop and maintain a CRM platform using React.js, TypeScript, Flutter and Ant Design.",
        "<b>Made CRM data handling 30% faster</b> by optimizing React.js code for API data processing and rendering.",
        "Integrated REST APIs and built freight surcharge calculation workflows, implementing dynamic UI components "
        "and business logic; delivered the platform's v2 UI.",
        "Helped set up the team's multi-agent AI workflow, with dedicated full-stack, frontend and testing agents.",
    ]))
story.append(entry(
    "<b>Software Engineer</b>" + SEP + accent("Jesstech Solution"),
    "Remote&nbsp;&nbsp;|&nbsp;&nbsp;08/2023 – 02/2025",
    [
        "Worked mainly on the <b>Surmount.ai V2</b> investment platform (see Projects) and built the company website.",
        "Built reusable React component libraries that <b>boosted team productivity by 25%</b>, and improved performance "
        "with memoization (React.memo, useMemo, useCallback), lazy loading and code splitting.",
    ]))
story.append(entry(
    "<b>Web Developer</b>" + SEP + accent("Accenture"),
    "Mumbai, India&nbsp;&nbsp;|&nbsp;&nbsp;03/2022 – 08/2023",
    [
        "Built responsive email marketing templates in HTML and CSS from detailed designs, optimized for compatibility "
        "across major email clients.",
        "Contributed to a code-free email template automation tool used by the Marketing team.",
    ]))

# ---------- Projects ----------
story += section("Projects")
story.append(entry(
    "<b>US Gas Station Logistics &amp; Dispatch Platform</b>" + SEP + muted("Confidential petroleum client"),
    "02/2025 – Present",
    [
        "Platform for fuel shipments, pricing and delivery schedules across US petroleum brands and gas stations, built with "
        "<b>Claude Code</b>: defining requirements and business logic in detailed prompts, then reviewing and refining the code.",
        "Built a <b>delivery dashboard</b>: a scrollable list of shipments awaiting acceptance plus a calendar of drivers "
        "and vendor time slots, where users <b>drag and drop</b> to assign and schedule deliveries.",
        "Redesigned the <b>shipment creation workflow</b>, splitting long forms into multi-step forms that save each step via the API.",
        "Redesigning the navigation menu in the style of the AWS Console, with <b>keyword search that ranks and scores results</b>.",
    ]))
story.append(entry(
    "<b>Surmount Investment Platform</b>" + SEP + link("https://app.surmount.ai/", "app.surmount.ai", "#2f6fd6")
    + SEP + muted("React.js, Redux, TypeScript"),
    "08/2024 – 02/2025",
    [
        "Built the complete V2 frontend for a stock trading and strategy platform: dashboards with data tables and charts, "
        "cards, modals and carousels, dynamic dashboard routing and free-tier feature limits.",
        "Redesigned the login, signup and logout flows, and added a <b>guided walkthrough</b> for new users.",
        "Integrated real-time trading APIs and built reusable UI components that improved performance.",
    ]))
story.append(entry(
    "<b>Ampersand ERP</b>" + SEP + muted("Next.js, React, Redux"),
    "05/2024 – 08/2024",
    [
        "Built an employee management system from onboarding to joining, with dynamic forms, multi-step workflows, "
        "role-based admin access and secure REST API integration.",
    ]))
# ---------- Education ----------
story += section("Education")
story.append(heading(
    "<b>Bachelor of Engineering</b>" + SEP + accent("Rizvi College of Engineering"),
    "Mumbai, India&nbsp;&nbsp;|&nbsp;&nbsp;01/2017 – 05/2021"))
story.append(heading(
    "<b>Full Stack Developer Course</b>" + SEP + accent("Digifine Academy") + SEP + muted("Node.js, Express.js, MongoDB"),
    "Andheri, Mumbai&nbsp;&nbsp;|&nbsp;&nbsp;In progress"))

doc = SimpleDocTemplate(
    OUT, pagesize=A4, leftMargin=14 * mm, rightMargin=14 * mm, topMargin=10 * mm, bottomMargin=8 * mm,
    title="Heena Kausar Sayed - Resume", author="Heena Kausar Sayed",
    subject="Software Developer resume",
)
doc.build(story)
print("written", OUT)

# Private version: also keep a dated copy in Documents\resume, next to older resumes
if PRIVATE:
    import shutil, ctypes
    from ctypes import wintypes
    from datetime import date
    buf = ctypes.create_unicode_buffer(wintypes.MAX_PATH)
    ctypes.windll.shell32.SHGetFolderPathW(None, 5, None, 0, buf)  # 5 = My Documents (follows OneDrive)
    docs = Path(buf.value) / "resume"
    docs.mkdir(parents=True, exist_ok=True)
    dest = docs / f"HeenaKausarSayedResume_{date.today():%B%Y}.pdf"
    shutil.copyfile(OUT, dest)
    print("written", dest)
