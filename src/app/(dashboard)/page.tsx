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
    // Poll every 3 seconds to keep data fresh and display simulator tickets dynamically
    const pollInterval = setInterval(fetchGrievances, 3000);
    return () => clearInterval(pollInterval);
  }, []);

  // Simulator Effect: Auto-pushes dummy tickets periodically
  useEffect(() => {
    const prompts = [
      "The core internal database is extremely slow and returning 500 errors",
      "I was wrongly charged twice for my HCLTech subscription",
      "There is a severe ethical bias detected in the new CV ranking model",
      "Login gateway is crashing when hitting the API",
      "Money was deducted from my corporate account but the cloud resources are not active",
      "I need help understanding how to configure my dashboard user profile settings",
      "Can someone explain the new analytics dashboard metrics to my team?"
    ];

    const generateDummyTicket = () => {
      const description = prompts[Math.floor(Math.random() * prompts.length)];
      fetch('/api/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          description, 
          userId: `sim-user-${Math.floor(Math.random()*1000)}` 
        })
      });
    };

    // Push a standard mock AI ticket into the system every 60 seconds
    const simulatorInterval = setInterval(generateDummyTicket, 60000);
    return () => clearInterval(simulatorInterval);
  }, []);

  const displayedGrievances = grievances.filter(g => 
    g.id.toLowerCase().includes(search) || 
    (g.description && g.description.toLowerCase().includes(search)) ||
    (g.userId && g.userId.toLowerCase().includes(search))
  );

  const total = displayedGrievances.length;
  //const resolved = displayedGrievances.filter(g => g.status === 'Resolved').length;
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
          <div className={styles.statLabel}>Submissions (Searched)</div>
          <div className={styles.statValue}>{total}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Auto-Resolved by AI</div>
          <div className={styles.statValue} style={{ color: 'var(--status-low-text)' }}>{aiResolved}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Critical SLA Issues</div>
          <div className={styles.statValue} style={{ color: 'var(--status-critical-text)' }}>{critical}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Avg Resolution Time</div>
          <div className={styles.statValue} style={{ color: 'var(--brand-secondary)' }}>1.2s</div>
        </div>
      </div>

      <div className={styles.recentSection}>
        <h2 className={styles.sectionTitle}>Real-time Investigation Log</h2>
        {loading ? <div className={styles.loading}>Loading AI telemetry streams...</div> : (
          <div className={styles.ticketList}>
            {displayedGrievances.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                No grievances match your search criteria. Waiting for simulation traffic...
              </div>
            )}
            {displayedGrievances.map(g => (
              <div key={g.id} className={`${styles.ticketCard} glass-panel animate-fade-in`} onClick={() => toggleTicket(g.id)} style={{ cursor: 'pointer' }}>
                <div className={styles.ticketHeader}>
                  <div className={styles.ticketIdBox}>
                    <div className={styles.ticketId}>{g.id}</div>
                    <span className={styles.dateLabel}>{new Date(g.createdAt).toLocaleString()}</span>
                  </div>
                  <div className={styles.badges}>
                    <span className={styles.categoryBadge}>{g.category}</span>
                    <span className={`${styles.statusBadge} ${styles[g.status.replace(/\s+/g, '')]}`}>{g.status}</span>
                    {g.status !== 'Resolved' ? (
                      <span className={styles.categoryBadge} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)' }}>Human Intervention: Required</span>
                    ) : (
                      <span className={styles.categoryBadge} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.2)' }}>Fully Automated</span>
                    )}
                  </div>
                </div>
                <div className={styles.ticketBody}>
                  <p className={styles.description}>"{g.description}"</p>
                  
                  {!expandedTickets[g.id] && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--brand-secondary)', marginTop: '1rem', fontWeight: 600 }}>
                      ► Click to view Investigation & Response Action
                    </div>
                  )}

                  {expandedTickets[g.id] && g.aiAssisted && (
                    <div className={styles.aiResolution} style={{ marginTop: '1rem' }}>
                      <div className={styles.aiAgentHeader}>
                        <div className={styles.aiIcon}>AI</div>
                        <strong>Automaton Action Protocol</strong>
                      </div>
                      <div>{g.aiResolution}</div>
                    </div>
                  )}
                  {expandedTickets[g.id] && !g.aiAssisted && !g.agentResolution && (
                    <div className={styles.aiResolution} style={{ marginTop: '1rem', borderLeftColor: 'var(--text-tertiary)', background: 'rgba(255,255,255,0.02)' }}>
                      <div style={{ color: 'var(--text-tertiary)' }}>Ticket is currently open and awaiting manual L1 review.</div>
                    </div>
                  )}
                  {expandedTickets[g.id] && g.agentResolution && (
                    <div className={styles.aiResolution} style={{ marginTop: '1rem', borderLeftColor: 'var(--status-resolved-text)' }}>
                      <div className={styles.aiAgentHeader} style={{ color: 'var(--status-resolved-text)'}}>
                        <div className={styles.aiIcon} style={{ background: 'var(--status-resolved-text)', color: 'white'}}>H</div>
                        <strong>Manual Agent Resolution</strong>
                      </div>
                      <div style={{ color: 'var(--text-on-light)' }}>{g.agentResolution}</div>
                    </div>
                  )}
                </div>
                <div className={styles.ticketFooter}>
                  <span><strong>User:</strong> {g.userId}</span>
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
    <Suspense fallback={<div style={{ padding: '2rem', color: 'var(--text-tertiary)' }}>Initializing Dashboard Modules...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
