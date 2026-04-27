# Appendix A: Primary Source Code

This appendix houses the core Next.js application codebase for the AIOn Grievance Redressal System. It focuses exclusively on the two primary architectural layers: The API backend (which houses the Mathematical Triage Engine) and the primary Analytics Dashboard client component (which handles real-time metric rendering).

---

## A.1 Backend API & Cognitive Triage Engine
**File Context:** `src/app/api/grievances/route.ts`  
*Description:* This Next.js Serverless Edge function handles incoming HTTP requests, intercepts the payload, simulates JSON data persistence, and executes the mathematical heuristic AI resolution algorithm.

```typescript
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export interface Grievance {
  id: string;
  userId: string;
  category: string;
  urgencyScore: number;
  status: 'Open' | 'Awaiting AI' | 'Resolved' | 'Escalated';
  assignedTo: string;
  createdAt: string;
  description: string;
  aiAssisted: boolean;
  aiResolution?: string;
  agentResolution?: string;
  slaPolicy: string;
}

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'grievances.json');

const globalAny = global as any;

function generateInitialData(): Grievance[] {
  const defaultData: Grievance[] = [
    {
      id: "GRV-1001",
      userId: "enterprise-usr-12",
      category: "Technical",
      urgencyScore: 0.9,
      status: "Escalated",
      assignedTo: "L3 Support",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      description: "Model API is returning 500 errors consistently in production.",
      aiAssisted: true,
      aiResolution: "High latency detected. Root cause: AWS US-East outage. Flipped traffic to US-West based on runbook.",
      slaPolicy: "Critical (P0)"
    },
    // ... [Database Seeding Truncated for Appendix]
  ];
  return defaultData;
}

async function getDB(): Promise<Grievance[]> {
  try {
    if (!globalAny._dbInitialized) {
      const defaultData = generateInitialData();
      await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
      await fs.writeFile(dataFilePath, JSON.stringify(defaultData, null, 2), 'utf8');
      globalAny._dbInitialized = true;
      return defaultData;
    }
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      const defaultData = generateInitialData();
      await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
      await fs.writeFile(dataFilePath, JSON.stringify(defaultData, null, 2), 'utf8');
      globalAny._dbInitialized = true;
      return defaultData;
    }
    throw error;
  }
}

export async function GET() {
  const db = await getDB();
  const sorted = [...db].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return NextResponse.json(sorted);
}

export async function POST(req: Request) {
  try {
    const db = await getDB();
    const body = await req.json();
    const { description, userId } = body;

    // --- HEURISTIC AI AUTOMATION ENGINE ---
    let category = "General";
    let urgencyScore = 0.3;
    let slaPolicy = "Low (P3)";
    let status: any = "Awaiting AI";
    let assignedTo = "Unassigned";
    let aiResolution = "";
    
    const text = description.toLowerCase();
    
    if (text.includes('down') || text.includes('500') || text.includes('crash') || text.includes('outage')) {
      const ticketId = Math.floor(Math.random() * 1000) + 100;
      category = "Technical";
      urgencyScore = 0.95;
      slaPolicy = "Critical (P0)";
      status = "Escalated";
      assignedTo = "L2 Engineering";
      aiResolution = `Critical alert logged. AI correlated timestamp with memory leak in orchestrator pod. Generated Jira Ticket #EN-${ticketId}.`;
    } else if (text.includes('bias') || text.includes('fairness') || text.includes('ethical') || text.includes('racist')) {
      const rollbackVersion = `v2.${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 10)}`;
      category = "Ethical";
      urgencyScore = 0.85;
      slaPolicy = "High (P1)";
      status = "Resolved";
      assignedTo = "AI Automaton";
      aiResolution = `Model audit triggered. AI reverted weights to neutral baseline (${rollbackVersion}). Human auditor flagged.`;
    } else if (text.includes('billing') || text.includes('charge') || text.includes('money')) {
      const amount = (Math.random() * 50 + 10).toFixed(2);
      category = "Billing";
      urgencyScore = 0.5;
      slaPolicy = "Medium (P2)";
      status = "Resolved";
      assignedTo = "AI Automaton";
      aiResolution = `Calculated API discrepancy. Automated credit of $${amount} applied to account. No human intervention needed.`;
    } else {
      category = "Support";
      status = "Open";
      assignedTo = "L1 Support";
      aiResolution = "No automated runbook matches found. Routed to L1 for standard triage.";
    }

    const newGrievance: Grievance = {
      id: `GRV-${1000 + db.length + 1}`,
      userId: userId || "user-int-" + Math.floor(Math.random() * 100),
      category,
      urgencyScore,
      status,
      assignedTo,
      createdAt: new Date().toISOString(),
      description,
      aiAssisted: status === "Resolved" || status === "Escalated",
      aiResolution,
      slaPolicy
    };

    // Simulate AI thinking latency
    await new Promise(resolve => setTimeout(resolve, 1500));

    db.push(newGrievance);

    // Persist to JSON file
    await fs.writeFile(dataFilePath, JSON.stringify(db, null, 2), 'utf8');

    return NextResponse.json(newGrievance, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process grievance" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const db = await getDB();
    const body = await req.json();
    const { id, response } = body;

    const ticketIndex = db.findIndex(t => t.id === id);
    if (ticketIndex === -1) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    db[ticketIndex].status = "Resolved";
    db[ticketIndex].agentResolution = response;
    db[ticketIndex].assignedTo = "Admin (Human)";

    await fs.writeFile(dataFilePath, JSON.stringify(db, null, 2), 'utf8');
    return NextResponse.json(db[ticketIndex], { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update grievance" }, { status: 500 });
  }
}
```

---

## A.2 Primary Analytics Dashboard (React Frontend)
**File Context:** `src/app/(dashboard)/page.tsx`  
*Description:* The primary React App Component utilizing functional hooks (`useState`, `useEffect`) and native Next.js asynchronous data fetching protocols to render SLA metrics and active ticket statuses natively on the browser.

```tsx
"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';

function DashboardContent() {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedTickets, setExpandedTickets] = useState<Record<string, boolean>>({});
  
  const searchParams = useSearchParams();
  const search = (searchParams?.get('search') || '').toLowerCase();

  const toggleTicket = (id: string) => {
    setExpandedTickets(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const fetchGrievances = () => {
    fetch('/api/grievances')
      .then(r => r.json())
      .then(data => {
        setGrievances(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchGrievances();
    // Poll to sync live AI changes
    const pollInterval = setInterval(fetchGrievances, 3000);
    return () => clearInterval(pollInterval);
  }, []);

  const displayedGrievances = grievances.filter(g => 
    g.id.toLowerCase().includes(search) || 
    (g.description && g.description.toLowerCase().includes(search))
  );

  const total = displayedGrievances.length;
  const aiResolved = displayedGrievances.filter(g => g.aiAssisted && g.status === 'Resolved').length;
  const critical = displayedGrievances.filter(g => g.urgencyScore >= 0.8).length;

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.headerTitleBox}>
        <h1 className={styles.title}>Manager Dashboard</h1>
        <p className={styles.subtitle}>Overview of enterprise intelligence and grievance resolution metrics.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Submissions</div>
          <div className={styles.statValue}>{total}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Auto-Resolved by AI</div>
          <div className={styles.statValue} style={{ color: '#34d399' }}>{aiResolved}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Critical SLA Issues</div>
          <div className={styles.statValue} style={{ color: '#f87171' }}>{critical}</div>
        </div>
      </div>

      <div className={styles.recentSection}>
        <h2 className={styles.sectionTitle}>Real-time Investigation Log</h2>
        {loading ? <div className={styles.loading}>Loading AI telemetry streams...</div> : (
          <div className={styles.ticketList}>
            {displayedGrievances.map(g => (
              <div key={g.id} className={`${styles.ticketCard} glass-panel animate-fade-in`} onClick={() => toggleTicket(g.id)} style={{ cursor: 'pointer' }}>
                <div className={styles.ticketHeader}>
                  <div className={styles.ticketIdBox}>
                    <div className={styles.ticketId}>{g.id}</div>
                    <span className={styles.dateLabel}>{new Date(g.createdAt).toLocaleString()}</span>
                  </div>
                  <div className={styles.badges}>
                    <span className={styles.categoryBadge}>{g.category}</span>
                    <span className={`${styles.statusBadge}`}>{g.status}</span>
                  </div>
                </div>
                
                <div className={styles.ticketBody}>
                  <p className={styles.description}>"{g.description}"</p>

                  {expandedTickets[g.id] && g.aiAssisted && (
                    <div className={styles.aiResolution} style={{ marginTop: '1rem' }}>
                      <strong>Automaton Action Protocol:</strong> {g.aiResolution}
                    </div>
                  )}
                  {expandedTickets[g.id] && g.agentResolution && (
                    <div className={styles.aiResolution} style={{ marginTop: '1rem', borderLeftColor: '#34d399' }}>
                      <strong>Manual Agent Resolution:</strong> {g.agentResolution}
                    </div>
                  )}
                </div>
                <div className={styles.ticketFooter}>
                  <span><strong>SLA Policy:</strong> {g.slaPolicy}</span>
                  <span><strong>Assigned To:</strong> {g.assignedTo}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem' }}>Initializing Dashboard Modules...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
```
