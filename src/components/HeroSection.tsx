import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/HeroSection.module.css';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>Switch on stronger teams</h1>
        <p>Purpose-built team building for organisations that matter. Connect, grow, and move together.</p>
        <div className={styles.heroActions}>
          <Link to="/experiences" className={styles.primaryButton}>Explore Experiences</Link>
          <Link to="/contact" className={styles.secondaryButton}>Get Started</Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
