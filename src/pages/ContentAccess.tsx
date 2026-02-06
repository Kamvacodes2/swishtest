import React, { useEffect, useState } from 'react';
import { getAllExperiences } from '../services/experienceService';
import type { Experience } from '../services/experienceService';
import styles from '../styles/ContentAccess.module.css';

const ContentAccess: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllExperiences()
      .then((data) => {
        setExperiences(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load experiences for content access.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className={styles.container}><p>Loading content...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.errorMessage}>{error}</p></div>;
  }

  return (
    <div className={styles.contentAccess}>
      <h1>Content Access</h1>

      <section className={styles.experienceContentSection}>
        <h2>Your Available Experiences & Guides</h2>
        {experiences.length === 0 ? (
          <p>No experiences available yet.</p>
        ) : (
          <div className={styles.experiencesGrid}>
            {experiences.map((exp) => (
              <div key={exp.id} className={styles.experienceCard}>
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
                <div className={styles.contentLinks}>
                  <a href={`/guides/${exp.id}/worksheet.pdf`} target="_blank" rel="noopener noreferrer">Download Worksheet (PDF)</a>
                  <a href={`/guides/${exp.id}/facilitator_guide.pdf`} target="_blank" rel="noopener noreferrer">Download Facilitator Guide (PDF)</a>
                  <a href={`/experiences/${exp.id}`} target="_blank" rel="noopener noreferrer">View Experience Details</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ContentAccess;
