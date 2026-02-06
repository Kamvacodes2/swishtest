import React, { useEffect, useState } from 'react';
import { getSessionDetails, addSession } from '../services/sessionService';
import type { Session } from '../services/sessionService';
import type { Group } from '../services/groupService';
import type { Experience } from '../services/experienceService';
import styles from '../styles/SessionManagement.module.css';

const SessionManagement: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [newSessionExperienceId, setNewSessionExperienceId] = useState<string>('');
  const [newSessionGroupId, setNewSessionGroupId] = useState<string>('');
  const [newSessionDate, setNewSessionDate] = useState<string>('');
  const [newSessionTime, setNewSessionTime] = useState<string>('');
  const [newSessionFacilitator, setNewSessionFacilitator] = useState<string>('');

  useEffect(() => {
    fetchSessionData();
  }, []);

  const fetchSessionData = () => {
    setLoading(true);
    getSessionDetails()
      .then((data) => {
        setSessions(data.sessions);
        setGroups(data.groups);
        setExperiences(data.experiences);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load session data.');
        setLoading(false);
      });
  };

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSessionExperienceId || !newSessionGroupId || !newSessionDate || !newSessionTime) {
      alert('Please fill all required fields for the new session.');
      return;
    }

    addSession({
      experienceId: newSessionExperienceId,
      groupId: newSessionGroupId,
      date: newSessionDate,
      time: newSessionTime,
      facilitator: newSessionFacilitator.trim() || undefined,
    })
      .then(() => {
        // Clear form
        setNewSessionExperienceId('');
        setNewSessionGroupId('');
        setNewSessionDate('');
        setNewSessionTime('');
        setNewSessionFacilitator('');
        fetchSessionData(); // Refresh the list
      })
      .catch(() => {
        setError('Failed to add session.');
      });
  };

  if (loading) {
    return <div className={styles.container}><p>Loading sessions...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.errorMessage}>{error}</p></div>;
  }

  return (
    <div className={styles.sessionManagement}>
      <h1>Session Management</h1>

      <section className={styles.addSessionSection}>
        <h2>Schedule New Session</h2>
        <form onSubmit={handleAddSession} className={styles.addSessionForm}>
          <div className={styles.formGroup}>
            <label htmlFor="experience">Experience</label>
            <select
              id="experience"
              value={newSessionExperienceId}
              onChange={(e) => setNewSessionExperienceId(e.target.value)}
              required
            >
              <option value="">Select an Experience</option>
              {experiences.map((exp) => (
                <option key={exp.id} value={exp.id}>{exp.title}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="group">Group</label>
            <select
              id="group"
              value={newSessionGroupId}
              onChange={(e) => setNewSessionGroupId(e.target.value)}
              required
            >
              <option value="">Select a Group</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              value={newSessionDate}
              onChange={(e) => setNewSessionDate(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="time">Time</label>
            <input
              type="time"
              id="time"
              value={newSessionTime}
              onChange={(e) => setNewSessionTime(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="facilitator">Facilitator (Optional)</label>
            <input
              type="text"
              id="facilitator"
              value={newSessionFacilitator}
              onChange={(e) => setNewSessionFacilitator(e.target.value)}
            />
          </div>
          <button type="submit" className={styles.addButton}>Schedule Session</button>
        </form>
      </section>

      <section className={styles.sessionsListSection}>
        <h2>Upcoming & Past Sessions</h2>
        {sessions.length === 0 ? (
          <p>No sessions scheduled yet.</p>
        ) : (
          <div className={styles.sessionsGrid}>
            {sessions.map((session) => (
              <div key={session.id} className={styles.sessionCard}>
                <h3>{experiences.find(exp => exp.id === session.experienceId)?.title || 'Unknown Experience'}</h3>
                <p><strong>Group:</strong> {groups.find(group => group.id === session.groupId)?.name || 'Unknown Group'}</p>
                <p><strong>Date:</strong> {session.date}</p>
                <p><strong>Time:</strong> {session.time}</p>
                <p><strong>Facilitator:</strong> {session.facilitator || 'N/A'}</p>
                <p><strong>Status:</strong> <span className={`${styles.status} ${styles[session.status.toLowerCase()]}`}>{session.status}</span></p>
                {/* Future: Add buttons for Edit, Cancel, Track Attendance */}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default SessionManagement;
