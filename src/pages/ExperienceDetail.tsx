import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAllExperiences } from '../services/experienceService'; // Use getAllExperiences for detail
import type { Experience } from '../services/experienceService';
import styles from '../styles/ExperienceDetail.module.css';

const ExperienceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getAllExperiences() // Fetch all and find the specific one
        .then((experiences) => {
          const foundExperience = experiences.find((exp) => exp.id === id);
          if (foundExperience) {
            setExperience(foundExperience);
          } else {
            setError('Experience not found.');
          }
          setLoading(false);
        })
        .catch(() => {
          setError('Failed to load experience details.');
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) {
    return <div className={styles.container}><p>Loading experience details...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.errorMessage}>{error}</p></div>;
  }

  if (!experience) {
    return <div className={styles.container}><p>No experience data available.</p></div>; // Should be covered by error state
  }

  return (
    <div className={styles.experienceDetail}>
      {/* Hero Section */}
      <section className={styles.heroSection} style={{ backgroundImage: `url(${experience.imageUrl})` }}>
        <div className={styles.heroContent}>
          <h1>{experience.title}</h1>
          <p>{experience.description}</p>
        </div>
      </section>

      <div className={styles.contentWrapper}>
        {/* Overview */}
        <section className={styles.overview}>
          <h2>Overview</h2>
          <p>{experience.description}</p> {/* Reusing description for overview */}
        </section>

        {/* Sections (Tabs or Accordions) - starting with simple list for MVP */}
        <section className={styles.detailsSections}>
          <div className={styles.detailBlock}>
            <h3>Outcomes</h3>
            <ul>
              {experience.goals.map((goal, index) => (
                <li key={index}>{goal}</li>
              ))}
              {/* Add more specific outcomes here if data model expands */}
            </ul>
          </div>
          <div className={styles.detailBlock}>
            <h3>Agenda</h3>
            <ul>
              <li>Introduction & Icebreaker</li>
              <li>Core Activity Sessions (varies by experience)</li>
              <li>Group Reflection & Debrief</li>
              <li>Action Planning</li>
            </ul>
          </div>
          <div className={styles.detailBlock}>
            <h3>What's Included</h3>
            <ul>
              <li>Facilitator guide (digital)</li>
              <li>Activity worksheets</li>
              <li>Access to online resources</li>
              <li>Post-experience feedback survey</li>
            </ul>
          </div>
          <div className={styles.detailBlock}>
            <h3>Requirements</h3>
            <ul>
              <li>Internet connection (for online experiences)</li>
              <li>Basic stationery (for in-person activities)</li>
              <li>Enthusiastic team members!</li>
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section className={styles.pricingSection}>
          <h2>Pricing</h2>
          <p className={styles.priceInfo}>Contact us for a custom quote based on your team size and specific needs.</p>
          <button className={styles.bookingCtaButton}>Book This Experience</button>
        </section>
      </div>
    </div>
  );
};

export default ExperienceDetail;
