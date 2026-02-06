import React from 'react';
import styles from '../styles/HowItWorksSection.module.css';

interface StepProps {
  stepNumber: number;
  title: string;
  description: string;
}

const StepCard: React.FC<StepProps> = ({ stepNumber, title, description }) => {
  return (
    <div className={styles.stepCard}>
      <div className={styles.stepNumber}>{stepNumber}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const HowItWorksSection: React.FC = () => {
  return (
    <section className={styles.howItWorks}>
      <h2>How SWISH Works</h2>
      <div className={styles.stepsContainer}>
        <StepCard
          stepNumber={1}
          title="Define Your Needs"
          description="Tell us your team's goals, size, and preferences to find the perfect experience."
        />
        <StepCard
          stepNumber={2}
          title="Explore Experiences"
          description="Browse our curated selection of team-building activities, tailored for various groups."
        />
        <StepCard
          stepNumber={3}
          title="Book & Connect"
          description="Easily book your chosen experience and get ready to strengthen your team's bonds."
        />
        <StepCard
          stepNumber={4}
          title="Measure Impact"
          description="Track engagement and outcomes to see the real difference SWISH makes for your team."
        />
      </div>
    </section>
  );
};

export default HowItWorksSection;
