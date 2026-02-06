import React from 'react';
import { Link } from 'react-router-dom';
import type { Experience } from '../services/experienceService';
import styles from '../styles/ExperienceCard.module.css';

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience }) => {
  return (
    <div className={styles.card}>
      <img src={experience.imageUrl} alt={experience.title} className={styles.cardImage} />
      <div className={styles.cardContent}>
        <h3>{experience.title}</h3>
        <p className={styles.description}>{experience.description}</p>
        <div className={styles.meta}>
          <span>{experience.duration}</span>
          <span>{experience.groupSize}</span>
        </div>
        <Link to={`/experiences/${experience.id}`} className={styles.detailsButton}>View Details</Link>
      </div>
    </div>
  );
};

export default ExperienceCard;
