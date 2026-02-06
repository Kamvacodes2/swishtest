import React from 'react';
import styles from '../styles/ExperienceFilters.module.css';


interface ExperienceFiltersProps {
  filters: {
    groupType: string[];
    groupSize: string[];
    duration: string[];
    goals: string[];
  };
  onFilterChange: (newFilters: {
    groupType?: string[];
    groupSize?: string[];
    duration?: string[];
    goals?: string[];
  }) => void;
}

const ExperienceFilters: React.FC<ExperienceFiltersProps> = ({ filters, onFilterChange }) => {

  const groupTypes = ['Corporate', 'Church'];
  const groupSizes = ['Small (1-10)', 'Medium (11-50)', 'Large (51+)'];
  const durations = ['< 2 hours', 'Half-day', 'Full-day', 'Multi-day'];
  const goals = ['Communication', 'Trust', 'Leadership', 'Fun', 'Problem Solving', 'Creativity', 'Collaboration'];

  const handleCheckboxChange = (
    category: keyof ExperienceFiltersProps['filters'],
    value: string
  ) => {
    const currentCategoryFilters = filters[category];
    const updatedFilters = currentCategoryFilters.includes(value)
      ? currentCategoryFilters.filter((item) => item !== value)
      : [...currentCategoryFilters, value];
    onFilterChange({ [category]: updatedFilters });
  };

  const handleClearFilters = () => {
    onFilterChange({
      groupType: [],
      groupSize: [],
      duration: [],
      goals: [],
    });
  };

  return (
    <div className={styles.filtersContainer}>
      <h2>Filter Experiences</h2>

      <div className={styles.filterGroup}>
        <h3>Group Type</h3>
        {groupTypes.map((type) => (
          <label key={type} className={styles.checkboxLabel}>
            <input
              type="checkbox"
              value={type}
              checked={filters.groupType.includes(type)}
              onChange={() => handleCheckboxChange('groupType', type)}
            />
            {type}
          </label>
        ))}
      </div>

      <div className={styles.filterGroup}>
        <h3>Group Size</h3>
        {groupSizes.map((size) => (
          <label key={size} className={styles.checkboxLabel}>
            <input
              type="checkbox"
              value={size}
              checked={filters.groupSize.includes(size)}
              onChange={() => handleCheckboxChange('groupSize', size)}
            />
            {size}
          </label>
        ))}
      </div>

      <div className={styles.filterGroup}>
        <h3>Duration</h3>
        {durations.map((duration) => (
          <label key={duration} className={styles.checkboxLabel}>
            <input
              type="checkbox"
              value={duration}
              checked={filters.duration.includes(duration)}
              onChange={() => handleCheckboxChange('duration', duration)}
            />
            {duration}
          </label>
        ))}
      </div>

      <div className={styles.filterGroup}>
        <h3>Goals</h3>
        {goals.map((goal) => (
          <label key={goal} className={styles.checkboxLabel}>
            <input
              type="checkbox"
              value={goal}
              checked={filters.goals.includes(goal)}
              onChange={() => handleCheckboxChange('goals', goal)}
            />
            {goal}
          </label>
        ))}
      </div>

      <button onClick={handleClearFilters} className={styles.clearFiltersButton}>
        Clear Filters
      </button>
    </div>
  );
};

export default ExperienceFilters;
