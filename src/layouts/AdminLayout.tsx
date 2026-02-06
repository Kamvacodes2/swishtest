import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import styles from '../styles/AdminLayout.module.css';

const AdminLayout: React.FC = () => {
  const { logout, userName } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h3>SWISH Admin</h3>
          <p>Welcome, {userName || 'Admin'}</p>
        </div>
        <nav className={styles.adminNav}>
          <ul>
            <li><Link to="/dashboard">Dashboard Overview</Link></li>
            <li><Link to="/dashboard/groups">Group Management</Link></li>
            <li><Link to="/dashboard/sessions">Session Management</Link></li>
            <li><Link to="/dashboard/content">Content Access</Link></li>
            <li><Link to="/">Back to Public Site</Link></li>
          </ul>
        </nav>
        <button onClick={handleLogout} className={styles.logoutButton}>
          Logout
        </button>
      </aside>
      <main className={styles.adminContent}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
