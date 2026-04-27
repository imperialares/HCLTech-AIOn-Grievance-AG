"use client";

import styles from './page.module.css';

const slas = [
  {
    level: "Critical (P0)",
    colorClass: styles.critical,
    description: "Catastrophic impact on business operations. Core systems down or massive data breach.",
    responseTime: "15 mins",
    resolutionTime: "2 hours",
    workflow: "Immediate cross-functional war room. Automaton triggers L3 engineering and C-suite notification.",
    icon: "🚨"
  },
  {
    level: "High (P1)",
    colorClass: styles.high,
    description: "Significant impact on multiple users or essential services degraded. No immediate workaround available.",
    responseTime: "1 hour",
    resolutionTime: "8 hours",
    workflow: "Automated routing to L2 support queues. AI attempts known automated remediation protocols.",
    icon: "⚡"
  },
  {
    level: "Medium (P2)",
    colorClass: styles.medium,
    description: "Minor impact affecting individual users or non-critical features. Workarounds exist.",
    responseTime: "4 hours",
    resolutionTime: "24 hours",
    workflow: "General L1 triage queue. AI assists user with knowledge base recommendations before escalating.",
    icon: "🔵"
  },
  {
    level: "Low (P3)",
    colorClass: styles.low,
    description: "General questions, cosmetic issues, or feature requests. No immediate business impact.",
    responseTime: "24 hours",
    resolutionTime: "5 days",
    workflow: "AI natural language processing handles general inquiry responses. Tagged for backlog consideration.",
    icon: "ℹ️"
  }
];

export default function SLAPoliciesPage() {
  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Service Level Agreements</h1>
        <p className={styles.subtitle}>Standardized enterprise definitions for urgency, automated routing logic, and guaranteed resolution SLAs.</p>
      </header>

      <div className={styles.policyGrid}>
        {slas.map((sla, idx) => (
          <div key={idx} className={`${styles.card} ${sla.colorClass}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox}>{sla.icon}</div>
              <h2 className={styles.cardTitle}>{sla.level}</h2>
            </div>
            
            <p className={styles.cardDescription}>{sla.description}</p>
            
            <div className={styles.metricsGrid}>
              <div className={styles.metricBox}>
                <span className={styles.metricLabel}>Max Response</span>
                <span className={styles.metricValue}>{sla.responseTime}</span>
              </div>
              <div className={styles.metricBox}>
                <span className={styles.metricLabel}>Target Resolution</span>
                <span className={styles.metricValue}>{sla.resolutionTime}</span>
              </div>
            </div>

            <div className={styles.workflowSection}>
              <span className={styles.workflowTitle}>Resolution Workflow</span>
              <p className={styles.workflowText}>{sla.workflow}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
