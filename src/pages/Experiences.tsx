import React, { useState } from 'react';
import styles from '../styles/ExperiencesPage.module.css'; // New CSS module for this page
import ExperienceFilters from '../components/ExperienceFilters'; // Will create this
import ExperienceList from '../components/ExperienceList';     // Will create this


const Experiences: React.FC = () => {
  // State for filters, will be passed to ExperienceFilters and ExperienceList
  const [filters, setFilters] = useState<{
    groupType: string[];
    groupSize: string[];
    duration: string[];
    goals: string[];
  }>({
    groupType: [],
    groupSize: [],
    duration: [],
    goals: [],
  });

  const handleFilterChange = (newFilters: {
    groupType?: string[];
    groupSize?: string[];
    duration?: string[];
    goals?: string[];
  }) => {
    setFilters(prevFilters => ({ ...prevFilters, ...newFilters }));
  };

  return (
    <div className={styles.experiencesPage}>
      <h1 className={styles.pageTitle}>Explore Our Team-Building Experiences</h1>
      <div className={styles.contentWrapper}>
        <aside className={styles.sidebar}>
          <ExperienceFilters filters={filters} onFilterChange={handleFilterChange} />
        </aside>
        <section className={styles.mainContent}>
          <ExperienceList filters={filters} />
        </section>
      </div>
    </div>
  );
};

export default Experiences;
