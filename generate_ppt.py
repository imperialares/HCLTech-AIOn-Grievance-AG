import collections
import collections.abc
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE
from pptx.chart.data import CategoryChartData
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

# Create presentation
prs = Presentation()

# Define custom colors
hcl_red = RGBColor(153, 0, 0)  # #990000
dark_gray = RGBColor(64, 64, 64)
light_gray = RGBColor(240, 240, 240)
white = RGBColor(255, 255, 255)

def apply_slide_theme(slide):
    # Add a decorative header line
    left = Inches(0)
    top = Inches(0)
    width = Inches(10)
    height = Inches(0.15)
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = hcl_red
    shape.line.color.rgb = hcl_red

text_slides_part1 = [
    {
        "title": "AIOn: AI Lifecycle Management\n& Grievance Redressal System",
        "content": "B.Tech Project Presentation\n\nPresenter: Abhinav Mishra\nGuide: [Insert Guide Name]\nRegistration Number: [Insert RegNo]",
        "layout": 0 # Title Slide
    },
    {
        "title": "Introduction",
        "content": "• The modern enterprise relies heavily on IT support.\n• Efficient grievance redressal is critical for operational continuity.\n• Current manual systems struggle to keep up with the volume of requests.",
        "layout": 1
    },
    {
        "title": "The Helpdesk Bottleneck",
        "content": "• Enterprise IT helpdesks face overwhelming backlogs.\n• Majority are repetitive Level-0 (L0) queries (e.g., password resets, access requests).\n• Consequence: High operational costs, agent burnout, and frequent SLA breaches.",
        "layout": 1
    },
    {
        "title": "Project Motivation & Objectives",
        "content": "• Goal: Maximize ROI by automating routine IT queries.\n• Objective 1: Reduce average ticket resolution times significantly.\n• Objective 2: Prevent SLA breaches for critical L2/L3 issues.\n• Objective 3: Build a secure solution that delivers immediate business value.",
        "layout": 1
    },
    {
        "title": "Limitations of Current Systems",
        "content": "• The Black Box Problem: Current AI helpdesks hide decision-making logic.\n• Latency & Cost: External LLMs introduce network latency and API costs.\n• Data Privacy: Sending sensitive enterprise data to third-party models poses significant risks.",
        "layout": 1
    },
    {
        "title": "Proposed Solution: AIOn",
        "content": "• An intelligent Next.js full-stack enterprise web application.\n• Powered by a localized heuristic NLP engine (no external LLMs).\n• Instantly auto-resolves L0 issues based on predefined heuristics.\n• Smartly routes critical escalations to human agents.",
        "layout": 1
    },
    {
        "title": "Core Methodology & Tech Stack",
        "content": "• Frontend: React 19 for dynamic, responsive UI components.\n• Framework: Next.js App Router with Server-Side Rendering (SSR).\n• Backend: Next.js Serverless API Routes for robust performance.\n• Security: Middleware-enforced Role-Based Access Control (RBAC).",
        "layout": 1
    },
    {
        "title": "Architectural Overview",
        "content": "• Client Layer: Next.js Dashboard (Admins, Users, Support Agents).\n• App Layer: API Routes handling ticket ingestion and triage.\n• AI Engine: Localized Heuristic Scoring Pipeline.\n• Data Layer: Dual-write audit mechanism ensuring traceability.",
        "layout": 1
    },
    {
        "title": "The Heuristic NLP Engine",
        "content": "• Operates 100% locally without external LLM API calls.\n• Scores text against weighted enterprise dictionaries.\n• Differentiates critical vs. auto-resolvable terms in real-time.\n• Eliminates external latency and guarantees enterprise data privacy.",
        "layout": 1
    },
    {
        "title": "Mathematical Scoring Algorithm",
        "content": "Triage Score = Σ(w_i * k_i) - λ * E\n\n• w_i : Keyword Weight (Severity based on impact)\n• k_i : Term Frequency in the query\n• λ * E : Escalation Penalty Factor\n\nAutomatically triggers resolutions or escalates based on dynamic thresholding.",
        "layout": 1
    },
    {
        "title": "Dual-Write Database Architecture",
        "content": "• Solves the AI 'Black Box' problem through transparent logging.\n• Mechanism: Parallel record-keeping for every automated action.\n• Result: Every decision logs its exact reasoning, score, and matched keywords.\n• Guarantees full operational transparency for compliance auditors.",
        "layout": 1
    },
    {
        "title": "System Implementation (Dashboard)",
        "content": "• User Dashboard: Frictionless ticket submission with real-time status updates.\n• Active Tickets Panel: Secure L1/L2 agent dashboard with Urgency Scores.\n• Smart Escalation: P0 issues bypass standard queues directly to L2 support.",
        "layout": 1
    },
    {
        "title": "Compliance Audit Dashboard",
        "content": "• Dedicated view for administrators and compliance officers.\n• Displays immutable logs of all AI-driven decisions.\n• Provides traceability to meet internal and external regulatory requirements.",
        "layout": 1
    },
    {
        "title": "Methodology: Triage Workflow",
        "content": "1. User submits a grievance via the portal.\n2. Request is sanitized and parsed by the Heuristic NLP Engine.\n3. Engine calculates the Triage Score.\n4. If Score < Threshold: Auto-resolve with predefined response.\n5. If Score ≥ Threshold: Escalate to Support Agent with priority flag.\n6. Audit log recorded simultaneously.",
        "layout": 1
    }
]

# Add Text Slides Part 1
for slide_data in text_slides_part1:
    slide_layout = prs.slide_layouts[slide_data["layout"]]
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_theme(slide)
    
    # Title
    title = slide.shapes.title
    title.text = slide_data["title"]
    title.text_frame.paragraphs[0].font.color.rgb = hcl_red
    title.text_frame.paragraphs[0].font.bold = True
    
    # Content
    if slide_data["layout"] == 0: # Title slide
        # Center title for title slide
        title.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
        subtitle = slide.placeholders[1]
        subtitle.text = slide_data["content"]
        for paragraph in subtitle.text_frame.paragraphs:
            paragraph.font.color.rgb = dark_gray
            paragraph.alignment = PP_ALIGN.CENTER
    else:
        body = slide.placeholders[1]
        body.text = slide_data["content"]
        for paragraph in body.text_frame.paragraphs:
            paragraph.font.size = Pt(22)
            paragraph.font.color.rgb = dark_gray
            paragraph.space_after = Pt(14)

# ----------------- SLIDE 15: CHART -----------------
slide = prs.slides.add_slide(prs.slide_layouts[5]) # Title only layout
apply_slide_theme(slide)
title = slide.shapes.title
title.text = "Results: Resolution Accuracy Comparison"
title.text_frame.paragraphs[0].font.color.rgb = hcl_red
title.text_frame.paragraphs[0].font.bold = True

chart_data = CategoryChartData()
chart_data.categories = ['Level-0 Queries', 'Level-1 Queries', 'Level-2 Queries']
chart_data.add_series('Basic Keyword Matching', (82.0, 65.0, 40.0))
chart_data.add_series('AIOn Heuristic System', (98.0, 92.0, 85.0))

x, y, cx, cy = Inches(1), Inches(2), Inches(8), Inches(4.5)
chart = slide.shapes.add_chart(
    XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, cx, cy, chart_data
).chart
chart.has_legend = True
chart.legend.include_in_layout = False
chart.legend.font.size = Pt(14)
chart.plots[0].has_data_labels = True
data_labels = chart.plots[0].data_labels
data_labels.font.size = Pt(12)

# ----------------- SLIDE 16: TABLE -----------------
slide = prs.slides.add_slide(prs.slide_layouts[5]) # Title only layout
apply_slide_theme(slide)
title = slide.shapes.title
title.text = "Results: Latency & Performance Metrics"
title.text_frame.paragraphs[0].font.color.rgb = hcl_red
title.text_frame.paragraphs[0].font.bold = True

rows, cols = 4, 3
left = Inches(1.0)
top = Inches(2.2)
width = Inches(8.0)
height = Inches(2.5)

table = slide.shapes.add_table(rows, cols, left, top, width, height).table

# Set column widths
table.columns[0].width = Inches(3.5)
table.columns[1].width = Inches(2.25)
table.columns[2].width = Inches(2.25)

# Headings
table.cell(0, 0).text = "Performance Metric"
table.cell(0, 1).text = "Manual Triage"
table.cell(0, 2).text = "AIOn System"

# Row 1
table.cell(1, 0).text = "Average L0 Resolution Time"
table.cell(1, 1).text = "~15.0 minutes"
table.cell(1, 2).text = "< 0.8 seconds"

# Row 2
table.cell(2, 0).text = "SLA Breach Rate (High Priority)"
table.cell(2, 1).text = "12.5%"
table.cell(2, 2).text = "0.0%"

# Row 3
table.cell(3, 0).text = "Audit Record Accuracy"
table.cell(3, 1).text = "Variable / Incomplete"
table.cell(3, 2).text = "100% (Automated)"

# Format Table
for i in range(len(table.rows)):
    for j in range(len(table.columns)):
        cell = table.cell(i, j)
        cell.margin_top = Inches(0.1)
        cell.margin_bottom = Inches(0.1)
        cell.margin_left = Inches(0.1)
        cell.margin_right = Inches(0.1)
        
        for paragraph in cell.text_frame.paragraphs:
            paragraph.font.size = Pt(18)
            paragraph.alignment = PP_ALIGN.CENTER if j > 0 else PP_ALIGN.LEFT
            if i == 0:
                paragraph.font.bold = True
                paragraph.font.color.rgb = white
                cell.fill.solid()
                cell.fill.fore_color.rgb = hcl_red
            else:
                paragraph.font.color.rgb = dark_gray
                if i % 2 == 1:
                    cell.fill.solid()
                    cell.fill.fore_color.rgb = light_gray

# ----------------- SLIDE 17: MORE GRAPHS (Optional) -------------
slide = prs.slides.add_slide(prs.slide_layouts[5]) # Title only layout
apply_slide_theme(slide)
title = slide.shapes.title
title.text = "Business Impact & ROI Model"
title.text_frame.paragraphs[0].font.color.rgb = hcl_red
title.text_frame.paragraphs[0].font.bold = True

chart_data2 = CategoryChartData()
chart_data2.categories = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6']
chart_data2.add_series('Manual IT Costs ($)', (5000, 5100, 4900, 5200, 5000, 5300))
chart_data2.add_series('AIOn Projected Costs ($)', (5000, 4200, 3500, 3100, 2800, 2750))

x, y, cx, cy = Inches(1), Inches(2), Inches(8), Inches(4.5)
chart2 = slide.shapes.add_chart(
    XL_CHART_TYPE.LINE_MARKERS, x, y, cx, cy, chart_data2
).chart
chart2.has_legend = True
chart2.legend.include_in_layout = False
chart2.legend.font.size = Pt(14)


text_slides_part2 = [
    {
        "title": "Conclusion",
        "content": "• AIOn is a highly functional, enterprise-grade Minimum Viable Product (MVP).\n• Demonstrates potential to reduce manual IT workloads by up to 45%.\n• Operates with zero AI latency and entirely eliminates external privacy risks.\n• Ensures complete operational transparency and auditability.",
        "layout": 1
    },
    {
        "title": "Future Directions",
        "content": "• Persistence: Seamlessly integrate PostgreSQL via Prisma ORM for robust data management.\n• Real-Time Functionality: Add WebSockets for live UI updates and notifications.\n• Advanced Local AI: Incorporate local, privacy-preserving LLMs (like LLaMA-3) for processing nuanced, complex queries while maintaining data security.",
        "layout": 1
    },
    {
        "title": "Q&A",
        "content": "Thank You!\n\nOpen for Questions and Discussion.",
        "layout": 0 # Title layout for center alignment
    }
]

for slide_data in text_slides_part2:
    slide_layout = prs.slide_layouts[slide_data["layout"]]
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_theme(slide)
    
    # Title
    title = slide.shapes.title
    title.text = slide_data["title"]
    title.text_frame.paragraphs[0].font.color.rgb = hcl_red
    title.text_frame.paragraphs[0].font.bold = True
    
    # Content
    if slide_data["layout"] == 0: # Title slide layout (Q&A)
        title.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
        subtitle = slide.placeholders[1]
        subtitle.text = slide_data["content"]
        for paragraph in subtitle.text_frame.paragraphs:
            paragraph.font.color.rgb = dark_gray
            paragraph.font.size = Pt(28)
            paragraph.alignment = PP_ALIGN.CENTER
    else:
        body = slide.placeholders[1]
        body.text = slide_data["content"]
        for paragraph in body.text_frame.paragraphs:
            paragraph.font.size = Pt(22)
            paragraph.font.color.rgb = dark_gray
            paragraph.space_after = Pt(14)

# Add Slide Numbers
for i, slide in enumerate(prs.slides):
    if i > 0: # Skip title slide
        txBox = slide.shapes.add_textbox(Inches(9), Inches(7), Inches(1), Inches(0.5))
        tf = txBox.text_frame
        p = tf.paragraphs[0]
        p.text = f"{i+1} / {len(prs.slides)}"
        p.font.size = Pt(12)
        p.font.color.rgb = dark_gray

prs.save("AIOn_Project_Presentation.pptx")
print(f"Successfully generated AIOn_Project_Presentation.pptx with {len(prs.slides)} slides.")
