import React, { useEffect, useState } from 'react';
import { getAllExperiences } from '../services/experienceService';
import type { Experience } from '../services/experienceService';
import ExperienceCard from './ExperienceCard';
import styles from '../styles/ExperienceList.module.css';

interface ExperienceListProps {
  filters: {
    groupType: string[];
    groupSize: string[];
    duration: string[];
    goals: string[];
  };
}

const ExperienceList: React.FC<ExperienceListProps> = ({ filters }) => {
  const [allExperiences, setAllExperiences] = useState<Experience[]>([]);
  const [filteredExperiences, setFilteredExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAllExperiences().then((data) => {
      setAllExperiences(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let tempExperiences = [...allExperiences];

    // Apply filters
    if (filters.groupType.length > 0) {
      tempExperiences = tempExperiences.filter((exp) =>
        filters.groupType.includes(exp.groupType)
      );
    }
    if (filters.groupSize.length > 0) {
      tempExperiences = tempExperiences.filter((exp) =>
        filters.groupSize.includes(exp.groupSize)
      );
    }
    if (filters.duration.length > 0) {
      tempExperiences = tempExperiences.filter((exp) =>
        filters.duration.includes(exp.duration)
      );
    }
    if (filters.goals.length > 0) {
      tempExperiences = tempExperiences.filter((exp) =>
        exp.goals.some(goal => filters.goals.includes(goal))
      );
    }

    setFilteredExperiences(tempExperiences);
  }, [filters, allExperiences]);

  if (loading) {
    return <div className={styles.loadingMessage}>Loading experiences...</div>;
  }

  if (filteredExperiences.length === 0) {
    return <div className={styles.noResultsMessage}>No experiences match your filters.</div>;
  }

  return (
    <div className={styles.experienceList}>
      {filteredExperiences.map((exp) => (
        <ExperienceCard key={exp.id} experience={exp} />
      ))}
    </div>
  );
};

export default ExperienceList;
