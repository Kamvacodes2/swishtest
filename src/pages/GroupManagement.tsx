import React, { useEffect, useState } from 'react';
import { getGroups, addGroup } from '../services/groupService';
import type { Group } from '../services/groupService';
import styles from '../styles/GroupManagement.module.css';

const GroupManagement: React.FC = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [newGroupName, setNewGroupName] = useState<string>('');

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = () => {
    setLoading(true);
    getGroups()
      .then((data) => {
        setGroups(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load groups.');
        setLoading(false);
      });
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) {
      alert('Group name cannot be empty.');
      return;
    }
    addGroup({ name: newGroupName.trim() })
      .then(() => {
        setNewGroupName('');
        fetchGroups(); // Refresh the list
      })
      .catch(() => {
        setError('Failed to add group.');
      });
  };

  if (loading) {
    return <div className={styles.container}><p>Loading groups...</p></div>;
  }

  if (error) {
    return <div className={styles.container}><p className={styles.errorMessage}>{error}</p></div>;
  }

  return (
    <div className={styles.groupManagement}>
      <h1>Group Management</h1>

      <section className={styles.addGroupSection}>
        <h2>Add New Group</h2>
        <form onSubmit={handleAddGroup} className={styles.addGroupForm}>
          <input
            type="text"
            placeholder="New Group Name"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            className={styles.groupInput}
          />
          <button type="submit" className={styles.addButton}>Add Group</button>
        </form>
      </section>

      <section className={styles.groupsListSection}>
        <h2>Existing Groups</h2>
        {groups.length === 0 ? (
          <p>No groups found. Add one above!</p>
        ) : (
          <div className={styles.groupsGrid}>
            {groups.map((group) => (
              <div key={group.id} className={styles.groupCard}>
                <h3>{group.name}</h3>
                <p>{group.members.length} Members</p>
                <p>{group.assignedExperiences.length} Assigned Experiences</p>
                {/* Future: Add buttons for View Details, Add Members, Assign Experiences */}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default GroupManagement;
