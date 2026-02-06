import React from 'react';
import styles from '../styles/WhoSwishIsForSection.module.css';

interface TargetGroupProps {
  icon: string; // Placeholder for icon class or symbol
  title: string;
  description: string;
}

const TargetGroupCard: React.FC<TargetGroupProps> = ({ icon, title, description }) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div> {/* Replace with actual icon later */}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

const WhoSwishIsForSection: React.FC = () => {
  return (
    <section className={styles.whoSwishIsFor}>
      <h2>Who is SWISH for?</h2>
      <div className={styles.cardsContainer}>
        <TargetGroupCard
          icon="🏢" // Placeholder
          title="Corporate Teams"
          description="Strengthen internal bonds, improve communication, and boost collaboration in a professional setting."
        />
        <TargetGroupCard
          icon="⛪" // Placeholder
          title="Churches & Ministries"
          description="Build unity, foster a sense of belonging, and align your community with shared values through engaging activities."
        />
        <TargetGroupCard
          icon="👥" // Placeholder
          title="Large Groups & Events"
          description="Engage large audiences effectively, from conferences to community gatherings, ensuring everyone feels connected."
        />
      </div>
    </section>
  );
};

export default WhoSwishIsForSection;
