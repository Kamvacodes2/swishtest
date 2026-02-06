import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.mission}>
          <h3>SWISH</h3>
          <p>Where teams connect, grow, and move together.</p>
        </div>
        <div className={styles.links}>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className={styles.social}>
          {/* Placeholder for social media icons */}
          <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
          <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
          <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} SWISH. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
