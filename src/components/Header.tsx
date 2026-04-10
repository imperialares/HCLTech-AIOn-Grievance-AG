import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.searchBar}>
        <input 
          type="text" 
          placeholder="Search grievances, users or SLA ID..." 
          className={styles.searchInput} 
        />
      </div>

      <div className={styles.userSection}>
        <div className={styles.roleBadge}>Enterprise SLA: P0 - P3</div>
        <div className={styles.userInfo}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Alex Intern</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>System Admin</div>
          </div>
          <div className={styles.avatar}>AI</div>
        </div>
      </div>
    </header>
  );
}
