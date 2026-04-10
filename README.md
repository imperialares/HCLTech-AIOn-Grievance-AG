# AIOn: Enterprise Grievance Redressal System

## Project Overview

Welcome to the **AIOn Grievance Redressal System**, designed for HCLTech's AI Lifecycle Management division. This platform is a fully-fledged, scalable, and automated issue resolution framework engineered to handle friction points for both enterprise clients and individual users seamlessly.

The core defining feature of this project is its **Mock AI Automation Engine** which intelligently categorizes, scores urgency, and auto-resolves tickets dynamically. 

### Key Features
- **AI-Driven Routing**: Simulates an NLP Engine that assigns severity (P0-P3 SLAs) and categorizes grievances based on contextual text analysis (e.g., Ethical, Technical, Billing).
- **Enterprise Dashboard**: A real-time data grid showing crucial SLA metrics and tickets, mimicking what a live organization's support compliance team would utilize.
- **Compliance Audit Ledger**: An immutable view of all AI-Ethics and P0 issues for complete regulatory oversight.
- **Micro-Animations & Premium UX**: Constructed with raw Vanilla CSS utilizing deep glassmorphism and modern HCLTech-themed design principles.

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and npm.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/imperialares/HCLTech-AIOn-Grievance-AG.git
   cd HCLTech-AIOn-Grievance-AG
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the local development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:** Navigate to [http://localhost:3000](http://localhost:3000)

## Tech Stack
- **Frontend Framework:** Next.js (App Router)
- **Styling:** Premium Vanilla CSS / CSS Modules
- **Backend Infrastructure:** Next.js API Routes (Serverless)
- **Database Simulation:** Persistent local JSON storage (`src/data/grievances.json`)

## Workflow Demonstration
To see the AI orchestration in action:
1. Navigate to `+ New Grievance` via the sidebar.
2. Under description, input a phrase like:
   - *"The model is giving biased and racist predictions"* (Triggers Ethical protocol)
   - *"The system keeps experiencing 500 errors and outages"* (Triggers Technical P0 SLA)
3. Submit and observe the Dashboard seamlessly pick up the newly generated ticket with AI reasoning applied!

---
*Created as part of an HCLTech Internship Showcase.*
