"use client";
import styles from './Header.module.css';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';

function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initSearch = searchParams?.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initSearch);

  useEffect(() => {
    setSearchTerm(searchParams?.get('search') || '');
  }, [searchParams]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    if (val.trim() === '') {
      router.push('/');
    } else {
      router.push(`/?search=${encodeURIComponent(val)}`);
    }
  };

  return (
    <div className={styles.searchBar}>
      <input 
        type="text" 
        placeholder="Search grievances by ID or text..." 
        className={styles.searchInput}
        value={searchTerm}
        onChange={handleSearch}
      />
    </div>
  );
}

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('hcltech_aion_session');
    router.push('/login');
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <div className={styles.hclLogo}>
          <span><span className={styles.hclBlue}>HCL</span><span className={styles.hclNavy}>Tech</span></span>
          <span className={styles.supercharging}>Supercharging<br/>Progress™</span>
        </div>
        
        <Suspense fallback={
          <div className={styles.searchBar}>
            <input type="text" placeholder="Loading..." className={styles.searchInput} disabled />
          </div>
        }>
          <SearchInput />
        </Suspense>
      </div>

      <div className={styles.userSection}>
        <div className={styles.roleBadge}>Enterprise SLA: P0 - P3</div>
        <div className={styles.userInfo}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-on-light)' }}>Alex Intern</div>
            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>System Admin</div>
          </div>
          <div className={styles.avatar}>AI</div>
        </div>
        <button 
          onClick={handleLogout}
          style={{
            marginLeft: '0.5rem',
            padding: '0.3rem 0.8rem',
            background: 'var(--text-on-light)',
            color: 'white',
            borderRadius: '4px',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--status-critical-text)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'var(--text-on-light)'}
        >
          Log Out
        </button>
      </div>
    </header>
  );
}
