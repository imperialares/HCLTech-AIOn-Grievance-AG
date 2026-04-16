"use client";
import { useEffect, useState } from 'react';
import styles from '../page.module.css';

export default function ActiveTickets() {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/grievances')
      .then(r => r.json())
      .then(data => {
        // filter out Resolved tickets
        const active = data.filter((g: any) => g.status !== 'Resolved');
        setGrievances(active);
        setLoading(false);
      });
  }, []);

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.headerTitleBox}>
        <h1 className={styles.title}>Active Tickets</h1>
        <p className={styles.subtitle}>Currently unresolved grievances awaiting L1-L3 Support or AI Escalation.</p>
      </div>

      <div className={styles.recentSection}>
        {loading ? <div className={styles.loading}>Loading active tickets...</div> : (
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
                    <div className={styles.aiResolution}>
                      <div className={styles.aiAgentHeader}>
                        <div className={styles.aiIcon}>AI</div>
                        <strong>Automaton Action Protocol</strong>
                      </div>
                      <div>{g.aiResolution}</div>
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
