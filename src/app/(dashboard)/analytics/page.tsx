"use client";

import styles from './page.module.css';

// Mock Data for the graph comparison
const performanceData = [
  { day: 'Mon', ai: 42, manual: 12 },
  { day: 'Tue', ai: 55, manual: 18 },
  { day: 'Wed', ai: 68, manual: 15 },
  { day: 'Thu', ai: 48, manual: 25 },
  { day: 'Fri', ai: 85, manual: 10 },
  { day: 'Sat', ai: 25, manual: 5 },
  { day: 'Sun', ai: 30, manual: 8 }
];

export default function AnalyticsPage() {
  const maxVal = Math.max(...performanceData.map(d => Math.max(d.ai, d.manual)));

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Comparative Analytics</h1>
        <p className={styles.subtitle}>Real-time monitoring of AI automation efficiency versus human agent interventions across the enterprise.</p>
      </header>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Automated Cost Savings</div>
          <div className={styles.statValue} style={{ color: 'var(--brand-secondary)' }}>$14,250</div>
          <div className={styles.statMetric}>+12.5% this week</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Machine Learning Reverts</div>
          <div className={styles.statValue} style={{ color: 'var(--status-critical-text)' }}>3</div>
          <div className={styles.statMetric}>Bias interventions</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statLabel}>Average AI Confidence</div>
          <div className={styles.statValue} style={{ color: 'var(--status-resolved-text)' }}>94.2%</div>
          <div className={styles.statMetric}>Based on NLP intent mapping</div>
        </div>
      </div>

      <div className={`${styles.chartContainer} glass-panel animate-fade-in`}>
        <div className={styles.chartHeader}>
          <h2>Resolution Pipeline Comparison</h2>
          <div className={styles.legend}>
            <div className={styles.legendItem}>
              <span className={styles.legendColor} style={{ background: 'var(--brand-primary)' }}></span>
              AI Automaton
            </div>
            <div className={styles.legendItem}>
              <span className={styles.legendColor} style={{ background: 'rgba(255,255,255,0.2)' }}></span>
              Manual Agents
            </div>
          </div>
        </div>

        <div className={styles.graph}>
          {performanceData.map((data, idx) => {
            const aiHeight = (data.ai / maxVal) * 100;
            const manualHeight = (data.manual / maxVal) * 100;

            return (
              <div key={idx} className={styles.barGroup}>
                <div className={styles.bars}>
                  <div className={styles.barWrapper}>
                    <div className={styles.tooltip}>{data.ai}</div>
                    <div 
                      className={`${styles.bar} ${styles.aiBar}`} 
                      style={{ height: `${aiHeight}%` }}
                    ></div>
                  </div>
                  <div className={styles.barWrapper}>
                    <div className={styles.tooltip}>{data.manual}</div>
                    <div 
                      className={`${styles.bar} ${styles.manualBar}`} 
                      style={{ height: `${manualHeight}%` }}
                    ></div>
                  </div>
                </div>
                <div className={styles.xAxisLabel}>{data.day}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
