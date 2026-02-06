import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import styles from '../styles/AuthPage.module.css'; // Shared styles for auth pages

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic validation for MVP
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    // Simulate login success based on hardcoded credentials or a simple check
    // For MVP, if username is 'admin' and password is 'password', log in as tenantAdmin
    // Otherwise, simulate a generic user (guest role initially, can be expanded)
    if (username === 'admin' && password === 'password') {
      login(username, 'tenantAdmin');
      navigate('/dashboard');
    } else if (username && password) { // Any other combo logs in as a regular user
      login(username, 'guest'); // Or a 'participant' role if defined
      navigate('/dashboard'); // Or a user-specific dashboard
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2>Login to SWISH</h2>
        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div className={styles.formGroup}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className={styles.errorMessage}>{error}</p>}
          <button type="submit" className={styles.submitButton}>Login</button>
        </form>
        <p className={styles.authLink}>
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
