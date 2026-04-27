"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Analytics Insights', path: '/analytics' },
    { name: 'Active Tickets', path: '/tickets' },
    { name: 'Manual Review', path: '/manual-review' },
    { name: 'Compliance Audit', path: '/audit' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoDot}></div>
        <span className="gradient-text">AIOn</span>
      </div>

      <div className={styles.nav}>
        <Link href="/submit" className={`${styles.navItem} ${styles.active}`} style={{ marginBottom: '1rem', background: 'var(--brand-primary)', color: 'white', border: 'none', justifyContent: 'center' }}>
          + New Grievance
        </Link>

        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className={styles.orgName}>Workspace</div>
      <div className={styles.nav}>
        <Link href="/enterprise" className={`${styles.navItem} ${pathname === '/enterprise' ? styles.active : ''}`}>
          HCLTech Enterprise
        </Link>
        <Link href="/sla" className={`${styles.navItem} ${pathname === '/sla' ? styles.active : ''}`}>
          SLA Policies
        </Link>
      </div>
    </aside>
  );
}
