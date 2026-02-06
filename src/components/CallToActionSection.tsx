import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/CallToActionSection.module.css';

const CallToActionSection: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <h2>Ready to Elevate Your Team?</h2>
      <p>Join the growing number of organizations transforming their team dynamics with SWISH.</p>
      <Link to="/contact" className={styles.ctaButton}>Get Started Today</Link>
    </section>
  );
};

export default CallToActionSection;
