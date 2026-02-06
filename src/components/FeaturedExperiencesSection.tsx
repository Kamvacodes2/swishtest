import React, { useEffect, useState } from 'react';
import { getFeaturedExperiences } from '../services/experienceService';
import type { Experience } from '../services/experienceService';
import styles from '../styles/FeaturedExperiencesSection.module.css';
import { Link } from 'react-router-dom';
import ExperienceCard from './ExperienceCard'; // Import the standalone ExperienceCard

const FeaturedExperiencesSection: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getFeaturedExperiences().then((data) => {
      setExperiences(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <section className={styles.featuredExperiences}><p>Loading featured experiences...</p></section>;
  }

  return (
    <section className={styles.featuredExperiences}>
      <h2>Featured Experiences</h2>
      <div className={styles.cardsContainer}>
        {experiences.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />
        ))}
      </div>
      <div className={styles.cta}>
        <Link to="/experiences" className={styles.viewAllButton}>View All Experiences</Link>
      </div>
    </section>
  );
};

export default FeaturedExperiencesSection;
