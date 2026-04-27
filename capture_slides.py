import os
import time
from playwright.sync_api import sync_playwright
from pptx import Presentation
from pptx.util import Inches

def capture_and_create_pptx():
    html_path = "file:///Users/abhinavmishra/Documents/2.html"
    total_slides = 18
    screenshots = []

    print("Starting Playwright...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        # 16:9 aspect ratio
        context = browser.new_context(viewport={"width": 1920, "height": 1080})
        page = context.new_page()
        print(f"Loading {html_path}...")
        page.goto(html_path, wait_until="networkidle")

        # Wait for initial animations
        print("Waiting for initial load and animations...")
        time.sleep(2)

        for i in range(total_slides):
            print(f"Capturing slide {i+1}/{total_slides}...")
            # Wait for any entrance animations to finish
            time.sleep(1.5)
            
            # Capture screenshot
            screenshot_path = f"slide_{i}.png"
            # Get the presentation element to avoid black borders if any
            element = page.locator("#presentation")
            element.screenshot(path=screenshot_path)
            screenshots.append(screenshot_path)

            if i < total_slides - 1:
                # Go to next slide
                page.keyboard.press("ArrowRight")
                # Wait a bit for the transition to start
                time.sleep(0.5)

        browser.close()

    print("Creating PPTX file...")
    prs = Presentation()
    # Set slide width and height to 16:9 ratio (13.33 x 7.5 inches)
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    
    blank_slide_layout = prs.slide_layouts[6] # 6 is typically a blank layout

    for img_path in screenshots:
        slide = prs.slides.add_slide(blank_slide_layout)
        # Add image filling the entire slide
        slide.shapes.add_picture(img_path, 0, 0, width=prs.slide_width, height=prs.slide_height)

    output_file = "AIOn_Presentation_Final.pptx"
    prs.save(output_file)
    print(f"Saved to {output_file}")

    # Cleanup screenshots
    for img_path in screenshots:
        if os.path.exists(img_path):
            os.remove(img_path)

if __name__ == "__main__":
    capture_and_create_pptx()
