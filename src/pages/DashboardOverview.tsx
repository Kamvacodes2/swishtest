import React, { useEffect, useState } from 'react';
import { getDashboardSummary } from '../services/dashboardService';
import type { DashboardSummary } from '../services/dashboardService';
import styles from '../styles/DashboardOverview.module.css';

const DashboardOverview: React.FC = () => {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDashboardSummary()
      .then((data) => {
        setSummary(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load dashboard summary.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className={styles.container}><p>Loading dashboard...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.errorMessage}>{error}</p></div>;
  }

  if (!summary) {
    return <div className={styles.container}><p>No dashboard data available.</p></div>;
  }

  return (
    <div className={styles.dashboardOverview}>
      <h1>Dashboard Overview</h1>
      <div className={styles.widgetsGrid}>
        <div className={styles.widgetCard}>
          <h3>Upcoming Sessions</h3>
          <p className={styles.metric}>{summary.upcomingSessions}</p>
        </div>
        <div className={styles.widgetCard}>
          <h3>Active Groups</h3>
          <p className={styles.metric}>{summary.activeGroups}</p>
        </div>
        <div className={styles.widgetCard}>
          <h3>Total Participants</h3>
          <p className={styles.metric}>{summary.totalParticipants}</p>
        </div>
        <div className={styles.widgetCard}>
          <h3>Average Rating</h3>
          <p className={styles.metric}>{summary.averageRating}/5</p>
        </div>
      </div>

      <div className={styles.feedbackSection}>
        <h2>Recent Feedback</h2>
        <div className={styles.feedbackList}>
          {summary.recentFeedback.map((feedback) => (
            <div key={feedback.id} className={styles.feedbackCard}>
              <p className={styles.feedbackComment}>"{feedback.comment}"</p>
              <p className={styles.feedbackAuthor}>- {feedback.user} ({feedback.rating}/5)</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
