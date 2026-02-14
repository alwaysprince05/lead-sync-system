import React, { useState, useEffect } from 'react';
import LeadTable from '../components/LeadTable';
import Loader from '../components/Loader';
import { fetchLeads } from '../services/api';
import styles from './Home.module.css';
import { useToast } from '../components/ui/ToastProvider';

const Home = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToast } = useToast();

  const loadLeads = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchLeads();
      setLeads(data);
    } catch (err) {
      setError('Failed to fetch leads. Please try again.');
      addToast('error', 'Failed to fetch leads');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleNoteAdded = () => {
    addToast('success', 'Note added successfully');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Lead Sync + Notes System</h1>
        <p className={styles.subtitle}>Manage your leads and add intelligent notes</p>
      </header>

      <main className={styles.main}>
        {error && (
          <div className={styles.errorBanner}>
            <p className={styles.errorText}>{error}</p>
            <button className={styles.retryButton} onClick={loadLeads}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <Loader message="Loading leads..." />
        ) : (
          <LeadTable leads={leads} onNoteAdded={handleNoteAdded} />
        )}
      </main>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Built with React + Node.js + SQLite | AI-Powered Summaries
        </p>
      </footer>
    </div>
  );
};

export default Home;
