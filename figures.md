# Supplemental Project Figures and Diagrams

This document houses the advanced visualizations, architectural schemas, user-flow diagrams, and planning tables used to design and evaluate the AIOn Grievance Redressal System.

## 1. System Architecture & Model Structure

### 1.1 Next.js Component Architecture
This structural diagram illustrates the Next.js App Router hierarchy and how server/client components interact to build the dashboard.

```mermaid
graph TD
    A[app/layout.tsx] --> B[app/page.tsx - Login Route]
    A --> C[app/dashboard/layout.tsx]
    C --> D[Sidebar Navigation Component]
    C --> E[Header Profile Component]
    C --> F[Dashboard Client Views]
    F --> G[Submit Ticket GUI]
    F --> H[Analytics & Metric Charts]
    F --> I[Manual Ticket Review Portal]
    F --> J[Immutable Audit Logs View]
```

### 1.2 Entity Relationship Diagram (ERD)
Represents the backend data schema connections between users, their grievances, and the permanent audit timeline.

```mermaid
erDiagram
    USER ||--o{ TICKET : submits
    USER {
        string userId PK
        string role "Employee/Admin"
        string email
    }
    TICKET ||--o{ AUDIT_LOG : generates
    TICKET {
        string ticketId PK
        string category
        string description
        string status
        string slaPriority
    }
    AUDIT_LOG {
        string logId PK
        string actionBy
        string actionDescription
        date timestamp
    }
```

## 2. Data Flow Diagrams (DFD)

### 2.1 Level 0 DFD (Context Diagram)
Shows the high-level system boundary and how external entities interact with the Black-Box environment.

```mermaid
graph LR
    EMP[Employee] -->|Submits Text Grievance| SYS((AIOn Grievance \nRedressal System))
    SYS -->|Returns Ticket ID & Live Status| EMP
    SYS -->|Notifies Critical Priority| ADM[L1/L2 Admin]
    ADM -->|Issues Manual Override/Resolution| SYS
```

### 2.2 Level 1 DFD (Internal Processing)
Details the step-by-step mathematical logic and data-stores updating internally across API boundaries.

```mermaid
graph TD
    E[Employee Entity] -->|HTTP POST Request| P1(1.0 Receive & Sanitize Ticket)
    P1 --> D1[(Local JSON Ticket Store)]
    P1 --> P2(2.0 Triage AI Engine)
    P2 -->|Calculates Heuristics / NLP Weights| P2
    P2 -->|Auto-Resolve Trigger? YES| P3(3.0 Execute Bot Runbook)
    P2 -->|Auto-Resolve Trigger? NO| P4(4.0 Queue for Manual Review)
    P3 --> D2[(Global Audit Log Store)]
    P4 --> D2
    D1 --> P5(5.0 Render Analytics UI)
    D2 --> P5
    P5 -->|Dashboard State Sync| ADM[Administrator Entity]
```

## 3. Project Flow and Sequence Diagrams

### 3.1 AI Triage Lifecycle Diagram (Sequence)
Tracks the synchronous temporal flow of an incoming IT ticket from submission to database response.

```mermaid
sequenceDiagram
    participant E as Employee
    participant UI as Next.js Client Layer
    participant API as API Route (/api/grievances)
    participant AI as Cognitive Heuristic Engine
    participant DB as System Storage Layer

    E->>UI: Types "Cannot access company VPN"
    UI->>API: POST {description, userId}
    API->>DB: Instantiate "Pending" Status
    API->>AI: Trigger intent_analysis() parsing
    AI-->>AI: Calculate term weights (VPN = Technical, Score = 0.92)
    AI-->>API: Return [Priority: High, Escalate immediately]
    API->>DB: Mutate Ticket Status: "L2 Engineering"
    API->>DB: Append Immutable Audit Log Event
    API-->>UI: 201 Response (New Ticket ID)
    UI-->>E: Fire React Success Toast Notification
```

## 4. Analytical and Project Tables

### 4.1 Risk Assessment Matrix
Created during the initial Agile planning phase to identify and mitigate critical system failure points.

| Risk Description | Probability (1-5) | Impact (1-5) | Mitigation Strategy |
|------------------|-------------------|--------------|---------------------|
| AI hallucinates an incorrect technical solution | 2 | 4 | Lock Auto-Resolution capabilities to safe, Level-0 queries only; manually escalate all ambiguous intents. |
| Local database concurrency crashing under load | 3 | 5 | Implement API debouncing/locking mechanisms or prepare a migration to a robust cloud DB (PostgreSQL). |
| Unauthorized employee access to Admin Analytics | 1 | 5 | Enforce strict Next.js Edge Middleware token verification routing. |

### 4.2 Simulated ITIL Cost-Benefit ROI Projection
Projects the fundamental financial incentive for deploying this B.Tech prototype into a true enterprise environment.

| Operational Cost Metric | Legacy ITSM (Manual Triage) | AIOn Cognitive Framework | Projected Impact / Savings |
|-------------------------|-----------------------------|--------------------------|----------------------------|
| **L1 Ticket Validation**| $12.00 - $15.00 / ticket    | $0.05 - $0.20 / ticket   | ~98.5% cost reduction per ticket |
| **SLA Breach Fines**    | Historically High Frequency | Predictive & Low         | Tangible budget retention |
| **L2 Escalation Time**  | 24 to 48 Hours              | < 5 Seconds              | Massive Employee Productivity boost |

## 5. Supplementary Project Graphs

### 5.1 Simulated Grievance Distribution
This Pie Chart demonstrates the categorical breakdown of tickets submitted during the simulated database testing payload. 

```mermaid
pie title Category Distribution of Simulated Tickets
    "Hardware Faults" : 25
    "Software & VPN Access" : 40
    "Payroll & Billing" : 15
    "Ethical / HR" : 10
    "General Inquiries" : 10
```

### 5.2 Ticket Lifecycle State Machine
This State Diagram outlines the strict operational statuses a ticket can transition through, ensuring it never enters a system "limbo" state resulting in an SLA breach.

```mermaid
stateDiagram-v2
    [*] --> Open: User Submits Ticket
    Open --> Awaiting_AI: Next.js API Receives POST
    Awaiting_AI --> Resolved_Auto: AI Confidence > 80%
    Awaiting_AI --> Escalate_L1: AI Confidence < 80%
    Awaiting_AI --> Escalate_L2: Network Outage Detected
    
    Escalate_L1 --> Resolved_Manual: L1 Agent Triage
    Escalate_L2 --> Resolved_Manual: L2 Engineer Fix
    
    Resolved_Auto --> [*]
    Resolved_Manual --> [*]
```

### 5.3 Agile Project Development Timeline
This Gantt chart visualizes the Software Development Lifecycle (SDLC) sprints orchestrated over the course of the project build.

```mermaid
gantt
    title AIOn Grievance Dashboard - Development Timeline
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    
    section Planning & Design
    UI Wireframing & Schema       :done,    des1, 2026-03-01, 7d
    Next.js Environment Setup     :done,    des2, 2026-03-08, 3d
    
    section Core Development
    Frontend Layout Routing       :done,    dev1, 2026-03-11, 7d
    JSON Database Configuration   :done,    dev2, 2026-03-18, 5d
    AI Heuristic Engine Scripting :done,    dev3, 2026-03-23, 10d
    
    section Testing & Polish
    Immutable Audit Log UI        :done,    test1, 2026-04-02, 5d
    Manual Role-Based Testing     :done,    test2, 2026-04-07, 4d
    Final Project Documentation   :active,  doc1,  2026-04-11, 7d
```

### 5.4 Git Version Control Strategy
A conceptual representation of the Git branching methodology used to isolate the complex AI features from the stable UI dashboard during parallel development.

```mermaid
gitGraph
    commit id: "Initial Next.js setup"
    branch frontend-ui
    checkout frontend-ui
    commit id: "Build Layout & Sidebar"
    commit id: "Design Dashboard Cards"
    checkout main
    merge frontend-ui id: "Merge stable UI to Production"
    branch feature/ai-triage
    checkout feature/ai-triage
    commit id: "Script heuristic NLP weights"
    commit id: "Wire to POST /api/grievances"
    checkout main
    merge feature/ai-triage id: "Integrate AI Logic safely"
    commit id: "Final Bug fixes & Report Generation"
```

### 5.5 Algorithmic Flowchart: AI Triage Engine
This flowchart specifically maps out the internal decision logic executed by the heuristic AI script whenever a new grievance ticket payload hits the API.

```mermaid
flowchart TD
    Start(["New Ticket Payload"]) --> AI["AI Keyword Engine"]
    
    AI -->|High Confidence & Safe Context| Auto["Auto-Resolution Bot"]
    AI -->|Critical Keyword / Outage| Manual["Escalate to Human Admin"]
    
    Auto --> Log["Write to Immutable Audit Log"]
    Manual --> Log
    
    Log --> End(["Update Dashboard UI"])
```
