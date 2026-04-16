"use client";
import { useEffect, useState } from 'react';
import styles from '../page.module.css';

export default function ManualReview() {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);

  const fetchGrievances = () => {
    fetch('/api/grievances')
      .then(r => r.json())
      .then(data => {
        // filter out Resolved tickets
        const active = data.filter((g: any) => g.status !== 'Resolved');
        setGrievances(active);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchGrievances();
    const interval = setInterval(fetchGrievances, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleResponseChange = (id: string, value: string) => {
    setResponses(prev => ({ ...prev, [id]: value }));
  };

  const handleResolve = async (id: string) => {
    const text = responses[id];
    if (!text || text.trim() === '') return;
    
    setSubmitting(id);
    try {
      await fetch('/api/grievances', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, response: text }),
      });
      // Clear input and refetch locally
      setResponses(prev => ({ ...prev, [id]: '' }));
      fetchGrievances();
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.headerTitleBox}>
        <h1 className={styles.title}>Manual Review Queue</h1>
        <p className={styles.subtitle}>Execute human intervention steps and resolve L1-L3 open tickets.</p>
      </div>

      <div className={styles.recentSection}>
        {loading ? <div className={styles.loading}>Loading action queue...</div> : (
          <div className={styles.ticketList}>
            {grievances.length === 0 && <div style={{ color: 'var(--text-tertiary)'}}>No active tickets right now! You are all caught up.</div>}
            {grievances.map(g => (
              <div key={g.id} className={`${styles.ticketCard} glass-panel animate-fade-in`}>
                <div className={styles.ticketHeader}>
                  <div className={styles.ticketIdBox}>
                    <div className={styles.ticketId}>{g.id}</div>
                    <span className={styles.dateLabel}>{new Date(g.createdAt).toLocaleString()}</span>
                  </div>
                  <div className={styles.badges}>
                    <span className={styles.categoryBadge}>{g.category}</span>
                    <span className={`${styles.statusBadge} ${styles[g.status.replace(/\s+/g, '')]}`}>{g.status}</span>
                  </div>
                </div>
                
                <div className={styles.ticketBody}>
                  <p className={styles.description}>"{g.description}"</p>
                  {g.aiAssisted && (
                    <div className={styles.aiResolution} style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                       <div className={styles.aiAgentHeader}>
                        <div className={styles.aiIcon}>AI</div>
                        <strong>Automaton Telemetry Logs</strong>
                      </div>
                      <div style={{ color: 'var(--text-secondary)'}}>{g.aiResolution}</div>
                    </div>
                  )}
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', marginTop: '0.5rem'}}>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--brand-secondary)', marginBottom: '0.5rem', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Draft Manual Resolution</label>
                  <textarea 
                    value={responses[g.id] || ''}
                    onChange={(e) => handleResponseChange(g.id, e.target.value)}
                    placeholder="Enter support execution steps or resolution response..."
                    style={{
                      width: '100%',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '1rem',
                      color: 'white',
                      minHeight: '80px',
                      resize: 'vertical',
                      outline: 'none',
                      fontFamily: 'inherit',
                      fontSize: '1rem',
                      marginBottom: '1rem'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--brand-secondary)'}
                    onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button 
                      onClick={() => handleResolve(g.id)}
                      disabled={submitting === g.id || !responses[g.id]?.trim()}
                      style={{
                        background: (submitting === g.id || !responses[g.id]?.trim()) ? 'rgba(255,255,255,0.1)' : 'var(--brand-primary)',
                        color: (submitting === g.id || !responses[g.id]?.trim()) ? 'rgba(255,255,255,0.4)' : 'white',
                        padding: '0.7rem 1.4rem',
                        borderRadius: '6px',
                        fontWeight: 600,
                        cursor: (submitting === g.id || !responses[g.id]?.trim()) ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                        letterSpacing: '0.5px'
                      }}
                    >
                      {submitting === g.id ? 'Resolving...' : 'Submit Resolution'}
                    </button>
                  </div>
                </div>

                <div className={styles.ticketFooter} style={{ marginTop: '1.5rem' }}>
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
