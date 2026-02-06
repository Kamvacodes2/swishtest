import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}> {/* New wrapper for content */}
        <div className={styles.logo}>
          <Link to="/">SWISH</Link>
        </div>
        <nav className={styles.nav}>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/experiences">Experiences</Link></li>
            <li className={styles.dropdown}>
              <Link to="/solutions">Solutions <span className={styles.arrow}>&#9660;</span></Link> {/* Down arrow */}
              <div className={styles.dropdownContent}>
                <Link to="/solutions/corporate">Corporate</Link>
                <Link to="/solutions/church">Church</Link>
                <Link to="/solutions/large-groups">Large Groups</Link>
              </div>
            </li>
            <li className={styles.dropdown}>
              <Link to="/resources">Resources <span className={styles.arrow}>&#9660;</span></Link> {/* Down arrow */}
              <div className={styles.dropdownContent}>
                <Link to="/resources/blog">Blog</Link>
                <Link to="/resources/guides">Guides</Link>
                <Link to="/resources/case-studies">Case Studies</Link>
              </div>
            </li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
          </ul>
        </nav>
        <div className={styles.authButtons}>
          <Link to="/login" className={styles.loginButton}>Login</Link>
          <Link to="/register" className={styles.registerButton}>Register</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
