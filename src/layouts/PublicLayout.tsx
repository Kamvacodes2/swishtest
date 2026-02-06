import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from '../styles/PublicLayout.module.css'; // Import the CSS module

const PublicLayout: React.FC = () => {
  return (
    <div className={styles.publicLayout}> {/* Apply publicLayout class */}
      <Header />
      <main className={styles.publicMain}> {/* Apply publicMain class */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;

