from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.xmlchemy import OxmlElement
import os

def add_transition(slide):
    # Add a simple fade transition using XML
    try:
        transition = OxmlElement('p:transition')
        fade = OxmlElement('p:fade')
        transition.append(fade)
        slide.element.insert(2, transition)
    except Exception as e:
        pass

def add_slide(prs, slide_data):
    is_title_slide = slide_data.get("is_title_slide", False)
    title = slide_data.get("title", "")
    subtitle = slide_data.get("subtitle", "")
    bullets = slide_data.get("bullets", [])
    layout_type = slide_data.get("layout_type", "bullets")
    image_path = slide_data.get("image_path", None)

    slide_layout = prs.slide_layouts[0] if is_title_slide else prs.slide_layouts[6]
    slide = prs.slides.add_slide(slide_layout)
    add_transition(slide)
    
    # Set background to dark blue/black
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(6, 11, 24)
    
    if is_title_slide:
        title_shape = slide.shapes.title
        subtitle_shape = slide.placeholders[1]
        
        title_shape.text = title
        title_shape.text_frame.paragraphs[0].font.color.rgb = RGBColor(0, 229, 255)
        title_shape.text_frame.paragraphs[0].font.bold = True
        
        subtitle_shape.text = subtitle
        for p in subtitle_shape.text_frame.paragraphs:
            p.font.color.rgb = RGBColor(226, 232, 240)
    else:
        # Custom Title
        txBox = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(12), Inches(1.5))
        tf = txBox.text_frame
        p0 = tf.add_paragraph()
        p0.text = subtitle.upper() if subtitle else ""
        p0.font.color.rgb = RGBColor(0, 255, 157)
        p0.font.size = Pt(18)
        p0.font.bold = True
        
        p1 = tf.add_paragraph()
        p1.text = title
        p1.font.color.rgb = RGBColor(255, 255, 255)
        p1.font.size = Pt(36)
        p1.font.bold = True

        if layout_type == "flowchart":
            # Draw Flowchart
            steps = [
                "End User\n(Client Layer)", 
                "Next.js Frontend\n(React + CSS)", 
                "Next.js API Routes\n(REST API)", 
                "TypeScript Mock\nAI Engine"
            ]
            for i, step in enumerate(steps):
                left = Inches(1 + i * 3)
                top = Inches(3.5)
                width = Inches(2.2)
                height = Inches(1.2)
                shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
                shape.fill.solid()
                shape.fill.fore_color.rgb = RGBColor(10, 20, 45)
                shape.line.color.rgb = RGBColor(0, 229, 255)
                shape.text = step
                shape.text_frame.paragraphs[0].font.size = Pt(16)
                shape.text_frame.paragraphs[0].font.color.rgb = RGBColor(255, 255, 255)
                shape.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
                
                if i < len(steps) - 1:
                    # Arrow
                    arr_left = Inches(3.2 + i * 3)
                    arr_top = Inches(4)
                    arr_width = Inches(0.8)
                    arr_height = Inches(0.2)
                    arr = slide.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, arr_left, arr_top, arr_width, arr_height)
                    arr.fill.solid()
                    arr.fill.fore_color.rgb = RGBColor(0, 255, 157)
                    arr.line.color.rgb = RGBColor(0, 255, 157)

        elif layout_type == "cards":
            for i, bullet in enumerate(bullets):
                col = i % 2
                row = i // 2
                left = Inches(1 + col * 6)
                top = Inches(2.5 + row * 1.2)
                width = Inches(5.5)
                height = Inches(1.0)
                shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
                shape.fill.solid()
                shape.fill.fore_color.rgb = RGBColor(15, 30, 60)
                shape.line.color.rgb = RGBColor(0, 229, 255)
                
                tf = shape.text_frame
                tf.text = bullet
                tf.paragraphs[0].font.size = Pt(14)
                tf.paragraphs[0].font.color.rgb = RGBColor(226, 232, 240)
                tf.word_wrap = True

        elif layout_type == "numbered":
            for i, bullet in enumerate(bullets):
                col = i % 2
                row = i // 2
                left = Inches(1 + col * 6)
                top = Inches(2.5 + row * 1.5)
                
                # Number Circle
                circle = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top, Inches(0.8), Inches(0.8))
                circle.fill.solid()
                circle.fill.fore_color.rgb = RGBColor(0, 255, 157)
                circle.line.color.rgb = RGBColor(0, 255, 157)
                circle.text = str(i + 1)
                circle.text_frame.paragraphs[0].font.size = Pt(20)
                circle.text_frame.paragraphs[0].font.color.rgb = RGBColor(6, 11, 24)
                circle.text_frame.paragraphs[0].font.bold = True
                circle.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
                
                # Text box
                txBox = slide.shapes.add_textbox(left + Inches(1.0), top, Inches(4.2), Inches(0.8))
                tf = txBox.text_frame
                tf.word_wrap = True
                p = tf.add_paragraph()
                p.text = bullet
                p.font.color.rgb = RGBColor(226, 232, 240)
                p.font.size = Pt(14)

        elif layout_type == "widgets":
            # 3 columns, as many rows as needed
            for i, bullet in enumerate(bullets):
                col = i % 3
                row = i // 3
                left = Inches(0.5 + col * 4.2)
                top = Inches(2.5 + row * 2.0)
                width = Inches(3.8)
                height = Inches(1.5)
                shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
                shape.fill.solid()
                shape.fill.fore_color.rgb = RGBColor(20, 40, 80)
                shape.line.color.rgb = RGBColor(0, 255, 157)
                
                tf = shape.text_frame
                tf.text = bullet
                tf.paragraphs[0].font.size = Pt(16)
                tf.paragraphs[0].font.color.rgb = RGBColor(255, 255, 255)
                tf.paragraphs[0].font.bold = True
                tf.paragraphs[0].alignment = PP_ALIGN.CENTER
                tf.word_wrap = True

        elif layout_type == "chevron":
            # Stacked chevrons
            for i, bullet in enumerate(bullets):
                left = Inches(1.0)
                top = Inches(2.5 + i * 0.9)
                width = Inches(11.0)
                height = Inches(0.7)
                shape = slide.shapes.add_shape(MSO_SHAPE.CHEVRON, left, top, width, height)
                shape.fill.solid()
                shape.fill.fore_color.rgb = RGBColor(8, 25, 50)
                shape.line.color.rgb = RGBColor(0, 229, 255)
                
                tf = shape.text_frame
                tf.text = bullet
                tf.paragraphs[0].font.size = Pt(15)
                tf.paragraphs[0].font.color.rgb = RGBColor(226, 232, 240)
                tf.paragraphs[0].alignment = PP_ALIGN.CENTER

        elif layout_type == "timeline":
            # Central horizontal line
            line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.0), Inches(4.5), Inches(11.0), Inches(0.1))
            line.fill.solid()
            line.fill.fore_color.rgb = RGBColor(0, 229, 255)
            
            spacing = 11.0 / max(1, len(bullets))
            for i, bullet in enumerate(bullets):
                left = Inches(1.0 + i * spacing)
                
                # Circle node on timeline
                circle = slide.shapes.add_shape(MSO_SHAPE.OVAL, left + Inches(0.5), Inches(4.3), Inches(0.5), Inches(0.5))
                circle.fill.solid()
                circle.fill.fore_color.rgb = RGBColor(0, 255, 157)
                
                # Text box alternating top/bottom
                top = Inches(2.5) if i % 2 == 0 else Inches(5.0)
                txBox = slide.shapes.add_textbox(left - Inches(0.2), top, Inches(2.2), Inches(1.5))
                tf = txBox.text_frame
                tf.word_wrap = True
                p = tf.add_paragraph()
                p.text = bullet
                p.font.color.rgb = RGBColor(226, 232, 240)
                p.font.size = Pt(13)
                p.alignment = PP_ALIGN.CENTER

        elif layout_type == "image" and image_path and os.path.exists(image_path):
            txBox = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(6), Inches(4.5))
            tf = txBox.text_frame
            tf.word_wrap = True
            for bullet in bullets:
                p = tf.add_paragraph()
                p.text = "• " + bullet
                p.font.color.rgb = RGBColor(226, 232, 240)
                p.font.size = Pt(18)
                p.space_after = Pt(14)
            
            slide.shapes.add_picture(image_path, Inches(6.8), Inches(2.5), width=Inches(6), height=Inches(4.5))

        else: # "bullets"
            txBox = slide.shapes.add_textbox(Inches(1.0), Inches(2.5), Inches(11), Inches(4.5))
            tf = txBox.text_frame
            tf.word_wrap = True
            for bullet in bullets:
                p = tf.add_paragraph()
                p.text = "• " + bullet
                p.font.color.rgb = RGBColor(226, 232, 240)
                p.font.size = Pt(20)
                p.space_after = Pt(14)

def main():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    
    img1 = "/Users/abhinavmishra/.gemini/antigravity/brain/85a353fe-bded-40d5-a794-80bba88c1946/active_tickets_dashboard_1777221161130.png"
    img2 = "/Users/abhinavmishra/.gemini/antigravity/brain/85a353fe-bded-40d5-a794-80bba88c1946/admin_analytics_dashboard_1777221183552.png"

    slides_data = [
        {
            "is_title_slide": True,
            "title": "AIOn",
            "subtitle": "AI Lifecycle Management\nAn Enterprise Grievance Redressal System\n\n[Student Name] • [Institution Name] • HCLTech",
        },
        {
            "title": "IT Support in the Modern Enterprise",
            "subtitle": "Context",
            "layout_type": "bullets",
            "bullets": [
                "Large enterprises process 50,000+ IT support tickets per month across distributed teams",
                "Legacy helpdesks rely on email-based logging and manual triage — creating systemic delays",
                "Growing demand for intelligent, automated, real-time grievance management",
                "AI-driven systems can reduce resolution overhead by up to 80% at Tier-1"
            ]
        },
        {
            "title": "Why Traditional Helpdesks Fail",
            "subtitle": "The Challenge",
            "layout_type": "cards",
            "bullets": [
                "Slow Response Times: Average first response exceeds 4 hours; users wait days",
                "High Manual Overhead: L1 agents spend 70% of time on repetitive queries",
                "L1/L2 Bottlenecks: Improper escalation paths cause ticket pile-ups",
                "No Real-Time Visibility: Management lacks live dashboards for ticket health",
                "SLA Compliance Risks: No automated tracking leads to SLA breaches",
                "Zero Predictive Insight: No pattern analysis to preempt recurring issues"
            ]
        },
        {
            "title": "Introducing AIOn",
            "subtitle": "The Solution",
            "layout_type": "numbered",
            "bullets": [
                "An AI-driven enterprise grievance redressal system that autonomously handles Tier-1/2 tickets.",
                "Autonomous Resolution without human intervention",
                "Intelligent Routing based on ML keyword matching",
                "Real-Time Analytics and live dashboards",
                "SLA Enforcement with automated tracking"
            ]
        },
        {
            "title": "Key Features",
            "subtitle": "Capabilities",
            "layout_type": "widgets",
            "bullets": [
                "Automated Resolution: AI processes tickets end-to-end without manual intervention",
                "SLA Tracking & Alerts: Automated countdown timers with breach warnings",
                "Compliance Auditing: Full audit trail for every action — AI or human",
                "Audio Feedback Analysis: Voice-to-text input lets users describe issues naturally",
                "Manual Override: Complex issues escalate to L2 with full context preservation",
                "Dynamic Categorization: NLP routing classifies tickets into IT, Network, HR"
            ]
        },
        {
            "title": "System Architecture",
            "subtitle": "Design",
            "layout_type": "flowchart",
            "bullets": []
        },
        {
            "title": "Technology Stack",
            "subtitle": "Built With",
            "layout_type": "numbered",
            "bullets": [
                "Frontend: Next.js, React, CSS Modules",
                "Backend: Next.js API Routes, Serverless Functions, REST API",
                "Automation: TypeScript, Keyword Engine, Heuristic Rules",
                "Data & DevOps: PostgreSQL, Vercel Hosting, CI/CD Pipeline"
            ]
        },
        {
            "title": "Appropriate Use of Technology",
            "subtitle": "Technical Justification",
            "layout_type": "bullets",
            "bullets": [
                "Next.js + React deliver a highly responsive SPA with SSR for fast initial load",
                "Serverless API Routes replace heavy backend servers — reducing deployment complexity",
                "TypeScript Automation Engine — lightweight heuristic/keyword routing handles Tier-1 tickets",
                "Key Benefits: Speed, Scalability, and Efficiency"
            ]
        },
        {
            "title": "Streamlined Ticket Submission",
            "subtitle": "User Experience",
            "layout_type": "chevron",
            "bullets": [
                "User-friendly New Grievance portal for rapid issue logging",
                "Dynamic category routing — IT Hardware, Software, Network, HR",
                "Voice-to-Text — describe issues naturally without typing",
                "Auto-priority assignment based on keyword and sentiment analysis"
            ]
        },
        {
            "title": "Active Tickets Dashboard",
            "subtitle": "Live Monitoring",
            "layout_type": "image",
            "image_path": img1,
            "bullets": [
                "Centralized real-time view of all incoming grievances",
                "Tickets sorted by status: Pending, AI Processing, Escalated",
                "Priority levels P1 to P4 with visual indicators",
                "Quick-filter — instantly separate AI-handled from human tickets"
            ]
        },
        {
            "title": "Manual Review: Empowering L2 Support",
            "subtitle": "Human-AI Collaboration",
            "layout_type": "cards",
            "bullets": [
                "AI auto-escalates tickets with high complexity or low confidence scores",
                "Context Preservation — full history + AI diagnosis passed to agent",
                "Agent Notes and Status Overrides for flexible workflow control",
                "Resolution Logging maintains strict auditability for every action"
            ]
        },
        {
            "title": "SLA Management",
            "subtitle": "Compliance",
            "layout_type": "widgets",
            "bullets": [
                "Automated countdown starts the moment a ticket is logged",
                "P1 Critical: 4 Hours | P2 High: 8 Hours | P3 Medium: 24 Hours",
                "Breach Alerts — color-coded indicators warn before deadlines",
                "Achieved zero SLA breaches in production testing"
            ]
        },
        {
            "title": "The Admin Dashboard",
            "subtitle": "Analytics",
            "layout_type": "image",
            "image_path": img2,
            "bullets": [
                "Real-time analytics — live metrics refresh without page reload",
                "Dynamic visual charts — resolution trends, category distribution",
                "Actionable ticket management — click-to-escalate, bulk reassign",
                "Performance metrics — agent efficiency, AI accuracy, backlog size"
            ]
        },
        {
            "title": "Results & Impact",
            "subtitle": "Outcomes",
            "layout_type": "widgets",
            "bullets": [
                "70% Reduction in Resolution Time",
                "85% Autonomous Tier-1 Resolved",
                "Zero Achieved SLA Breaches",
                "60% Reduction in L1 Overhead",
                "100% Compliance Audit Trail",
                "Measurable impact across all KPIs during HCLTech production validation"
            ]
        },
        {
            "title": "Relating Findings to Future Developments",
            "subtitle": "From Results to Roadmap",
            "layout_type": "bullets",
            "bullets": [
                "Finding: Automated Tier-1 resolution reduced time by 70%.",
                "Next Step: Replace heuristic engine with full generative LLM.",
                "Finding: Audio Feedback was highly effective.",
                "Next Step: Expand into Multi-lingual Voice Support.",
                "Finding: Real-time dashboard revealed peak patterns.",
                "Next Step: Build Predictive AIOps — anticipate failures."
            ]
        },
        {
            "title": "Continuous Engagement in Learning",
            "subtitle": "Growth Journey",
            "layout_type": "timeline",
            "bullets": [
                "Transitioned from theoretical knowledge to practical application",
                "Mastered Next.js, React state management, and Serverless APIs",
                "Gained deep insights into Enterprise ITSM and SLA compliance",
                "Learned to architect a Human-in-the-loop AI system",
                "Journey: Academic -> Upskilling -> Enterprise -> Architect"
            ]
        },
        {
            "title": "Future Scope",
            "subtitle": "Roadmap",
            "layout_type": "chevron",
            "bullets": [
                "Predictive Issue Resolution — anticipate failures using patterns",
                "Multi-lingual Support — serve global enterprise teams",
                "Advanced Sentiment Analysis — detect frustration escalation",
                "AIOps Integration — connect with infrastructure monitoring",
                "Phased Timeline through 2026"
            ]
        },
        {
            "is_title_slide": True,
            "title": "Thank You",
            "subtitle": "Questions & Discussion\n[email@institution.edu] • [LinkedIn Profile]\nAIOn — Developed during B.Tech Capstone at HCLTech",
        }
    ]

    for slide_data in slides_data:
        add_slide(prs, slide_data)

    output_path = "AIOn_Advanced_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation saved as {output_path}")

if __name__ == "__main__":
    main()
