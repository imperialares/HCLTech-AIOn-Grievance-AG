"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function Submit() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("john.developer@enterprise.com");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await fetch('/api/grievances', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description, userId })
    });
    setSubmitting(false);
    router.push('/');
  };

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <h1 className={styles.title}>Submit Grievance</h1>
      <p className={styles.subtitle}>Report a platform issue. Our AI Automation Engine will instantly categorize, prioritize, and assign your request based on Enterprise SLA policies.</p>

      <form className={`${styles.formCard} glass-panel`} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label>User / Client ID</label>
          <input 
            type="text" 
            value={userId} 
            onChange={e => setUserId(e.target.value)} 
            required 
            className={styles.input} 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Grievance Description (Detailed Logs & Context)</label>
          <textarea 
            placeholder="Describe the issue in detail. e.g., 'The model is returning 500 errors consistently in production affecting 10k users', or 'I was overcharged on my inference bill...'"
            rows={6}
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            className={styles.textarea}
          />
        </div>

        <button type="submit" disabled={submitting} className={styles.submitBtn}>
          {submitting ? 'AI Logic Engine is Processing...' : 'Submit to AI Engine'}
        </button>
      </form>
    </div>
  );
}
