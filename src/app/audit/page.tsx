"use client";
import { useEffect, useState } from 'react';
import styles from '../page.module.css';

export default function ComplianceAudit() {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/grievances')
      .then(r => r.json())
      .then(data => {
        // Filter compliance relevant tickets (Ethical, Compliance, Billing, or High priority items)
        const compliance = data.filter((g: any) => 
          g.category === 'Ethical' || g.category === 'Compliance' || g.slaPolicy === 'Critical (P0)'
        );
        setGrievances(compliance);
        setLoading(false);
      });
  }, []);

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.headerTitleBox}>
        <h1 className={styles.title}>Compliance Audit Log</h1>
        <p className={styles.subtitle}>Immutable ledger of ethical, compliance, and P0 incidents for GDPR & AI-Ethics reporting.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`} style={{ borderTopColor: 'var(--status-high-text)'}}>
          <div className={styles.statLabel}>Ethical Flags</div>
          <div className={styles.statValue} style={{ color: 'var(--status-high-text)'}}>{grievances.filter(g => g.category === 'Ethical').length}</div>
        </div>
        <div className={`${styles.statCard} glass-panel`} style={{ borderTopColor: 'var(--status-critical-text)'}}>
          <div className={styles.statLabel}>Security / P0 Audits</div>
          <div className={styles.statValue} style={{ color: 'var(--status-critical-text)'}}>{grievances.filter(g => g.slaPolicy === 'Critical (P0)').length}</div>
        </div>
      </div>

      <div className={styles.recentSection} style={{ marginTop: '1rem' }}>
        {loading ? <div className={styles.loading}>Loading secure ledger...</div> : (
          <div className={styles.ticketList}>
            {grievances.length === 0 && <div style={{ color: 'var(--text-tertiary)'}}>No compliance records found.</div>}
            {grievances.map(g => (
              <div key={g.id} className={`${styles.ticketCard} glass-panel animate-fade-in`}>
                <div className={styles.ticketHeader}>
                  <div className={styles.ticketIdBox}>
                    <div className={styles.ticketId}>{g.id}</div>
                    <span className={styles.dateLabel}>{new Date(g.createdAt).toLocaleString()}</span>
                  </div>
                  <div className={styles.badges}>
                    <span className={styles.categoryBadge} style={{ background: 'var(--status-critical-bg)', color: 'var(--status-critical-text)' }}>AUDIT TRAIL</span>
                    <span className={`${styles.statusBadge} ${styles[g.status.replace(/\s+/g, '')]}`}>{g.status}</span>
                  </div>
                </div>
                <div className={styles.ticketBody}>
                  <p className={styles.description}>"{g.description}"</p>
                  {g.aiAssisted && (
                    <div className={styles.aiResolution}>
                      <div className={styles.aiAgentHeader}>
                        <div className={styles.aiIcon}>AI</div>
                        <strong>Compliance Enforcer Protocol</strong>
                      </div>
                      <div>{g.aiResolution}</div>
                    </div>
                  )}
                </div>
                <div className={styles.ticketFooter}>
                  <span><strong>User:</strong> {g.userId}</span>
                  <span><strong>Category:</strong> {g.category}</span>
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
