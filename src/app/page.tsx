"use client";
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/grievances')
      .then(r => r.json())
      .then(data => {
        setGrievances(data);
        setLoading(false);
      });
  }, []);

  const total = grievances.length;
  const resolved = grievances.filter(g => g.status === 'Resolved').length;
  const aiResolved = grievances.filter(g => g.aiAssisted && g.status === 'Resolved').length;
  const critical = grievances.filter(g => g.urgencyScore >= 0.8).length;

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.headerTitleBox}>
        <h1 className={styles.title}>Manager Dashboard</h1>
        <p className={styles.subtitle}>Overview of enterprise intelligence and grievance resolution metrics.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Total Submissions</div>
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
