"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('demo_admin');
  const [password, setPassword] = useState('hcltech_secure');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      // Set the mock token properly
      localStorage.setItem('hcltech_aion_session', 'mock_token_success');
      // Redirect to dashboard
      router.push('/');
    }
  };

  return (
    <div className={styles.loginContainer}>
      <form className={`${styles.loginCard} glass-panel animate-fade-in`} onSubmit={handleLogin}>
        <div className={styles.titleBox}>
          <h1><span style={{color: 'var(--brand-primary)'}}>HCL</span>Tech</h1>
          <h2 className="gradient-text" style={{ fontSize: '1.6rem', marginTop: '0.5rem', letterSpacing: '-0.5px'}}>AIOn Secure Portal</h2>
          <p style={{marginTop: '1rem'}}>Log in to access the Enterprise Grievance Redressal system.</p>
        </div>

        <div className={styles.inputGroup}>
          <label>Enterprise ID</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter your ID"
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Passcode</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className={styles.loginButton}>Authenticate Session</button>
        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: '0.5rem' }}>
          * Demo: Any credentials will authenticate successfully.
        </div>
      </form>
    </div>
  );
}
