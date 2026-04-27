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

// Global to ensure we only seed once per server run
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
    {
      id: "GRV-1002",
      userId: "dev-sam",
      category: "Ethical",
      urgencyScore: 0.8,
      status: "Resolved",
      assignedTo: "AI Automaton",
      createdAt: new Date().toISOString(),
      description: "The CV screening model seems to be deprioritizing resumes with gaps in employment.",
      aiAssisted: true,
      aiResolution: "Confidence 92%. Bias detected in employment_gap feature weighting. Automatic rollback to previous model version v2.1.0 initiated. Forwarding to Compliance Officer.",
      slaPolicy: "High (P1)"
    },
    {
      id: "GRV-1003",
      userId: "manager-jane",
      category: "Billing",
      urgencyScore: 0.4,
      status: "Resolved",
      assignedTo: "AI Automaton",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      description: "I was overcharged for the API inference calls last week by about $20.",
      aiAssisted: true,
      aiResolution: "Verified discrepancy using stripe logs. Processed automated refund of $20.00 to original payment method.",
      slaPolicy: "Medium (P2)"
    }
  ];

  const categories = ["Technical", "Ethical", "Billing", "Support"];
  const statuses = ["Open", "Awaiting AI", "Resolved", "Escalated"] as const;
  const slas = ["Low (P3)", "Medium (P2)", "High (P1)", "Critical (P0)"];

  for (let i = 0; i < 37; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    defaultData.push({
      id: `GRV-${1004 + i}`,
      userId: `user-sim-${Math.floor(Math.random() * 1000)}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      urgencyScore: parseFloat(Math.random().toFixed(2)),
      status: status,
      assignedTo: status === "Resolved" ? "AI Automaton" : "Unassigned",
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 86400000 * 7)).toISOString(), // Last 7 days
      description: `Mock grievance ticket for dashboard simulation batch #${i + 1}.`,
      aiAssisted: status === "Resolved" || Math.random() > 0.5,
      aiResolution: status === "Resolved" ? "Automated verification and resolution complete." : undefined,
      slaPolicy: slas[Math.floor(Math.random() * slas.length)]
    });
  }
  return defaultData;
}

// Helper to initialize the file with default data if missing or when server starts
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

    // --- MOCK AI AUTOMATION ENGINE ---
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

    // Simulate AI thinking time (1.5s)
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
    db[ticketIndex].assignedTo = "Alex Intern (Human)";

    await fs.writeFile(dataFilePath, JSON.stringify(db, null, 2), 'utf8');

    return NextResponse.json(db[ticketIndex], { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update grievance" }, { status: 500 });
  }
}
