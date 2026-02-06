import { getGroups } from './groupService';
import type { Group } from './groupService';
import { getAllExperiences } from './experienceService';
import type { Experience } from './experienceService';

export interface Session {
  id: string;
  experienceId: string;
  groupId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  facilitator?: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

const STORAGE_KEY = 'swish_sessions';

const initializeSessions = (): Session[] => {
  const storedSessions = localStorage.getItem(STORAGE_KEY);
  if (storedSessions) {
    return JSON.parse(storedSessions);
  }
  const initialSessions: Session[] = [
    {
      id: 's1',
      experienceId: 'exp1',
      groupId: 'g1',
      date: '2026-03-15',
      time: '10:00',
      facilitator: 'Alice Facilitator',
      status: 'Scheduled',
    },
    {
      id: 's2',
      experienceId: 'exp2',
      groupId: 'g2',
      date: '2026-03-20',
      time: '14:00',
      facilitator: 'Bob Facilitator',
      status: 'Scheduled',
    },
    {
      id: 's3',
      experienceId: 'exp3',
      groupId: 'g3',
      date: '2026-02-01',
      time: '09:00',
      facilitator: 'Charlie Facilitator',
      status: 'Completed',
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSessions));
  return initialSessions;
};

// Simulate API calls
export const getSessions = (): Promise<Session[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initializeSessions());
    }, 300);
  });
};

export const addSession = (newSessionData: Omit<Session, 'id' | 'status'>): Promise<Session> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const currentSessions = initializeSessions();
      const sessionToAdd: Session = {
        ...newSessionData,
        id: `s${currentSessions.length + 1}`,
        status: 'Scheduled', // Default status
      };
      const updatedSessions = [...currentSessions, sessionToAdd];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSessions));
      resolve(sessionToAdd);
    }, 300);
  });
};

export const getSessionDetails = async (): Promise<{
  sessions: Session[];
  groups: Group[];
  experiences: Experience[];
}> => {
  const [sessions, groups, experiences] = await Promise.all([
    getSessions(),
    getGroups(),
    getAllExperiences(),
  ]);
  return { sessions, groups, experiences };
};
