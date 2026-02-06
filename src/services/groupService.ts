export interface Member {
  id: string;
  name: string;
  email: string;
}

export interface Group {
  id: string;
  name: string;
  members: Member[];
  assignedExperiences: string[]; // IDs of assigned experiences
}

const STORAGE_KEY = 'swish_groups';

// Initialize mock data if not in localStorage
const initializeGroups = (): Group[] => {
  const storedGroups = localStorage.getItem(STORAGE_KEY);
  if (storedGroups) {
    return JSON.parse(storedGroups);
  }
  const initialGroups: Group[] = [
    {
      id: 'g1',
      name: 'Sales Team Q1',
      members: [
        { id: 'm1', name: 'John Doe', email: 'john.doe@example.com' },
        { id: 'm2', name: 'Jane Smith', email: 'jane.smith@example.com' },
      ],
      assignedExperiences: ['exp1'],
    },
    {
      id: 'g2',
      name: 'Marketing Innovators',
      members: [
        { id: 'm3', name: 'Mike Brown', email: 'mike.brown@example.com' },
        { id: 'm4', name: 'Emily White', email: 'emily.white@example.com' },
        { id: 'm5', name: 'David Green', email: 'david.green@example.com' },
      ],
      assignedExperiences: ['exp2', 'exp4'],
    },
    {
      id: 'g3',
      name: 'Youth Ministry Leaders',
      members: [
        { id: 'm6', name: 'Sarah Connor', email: 'sarah.c@example.com' },
      ],
      assignedExperiences: ['exp3'],
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialGroups));
  return initialGroups;
};

// Simulate API calls
export const getGroups = (): Promise<Group[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initializeGroups());
    }, 300); // Simulate network delay
  });
};

export const addGroup = (newGroup: Omit<Group, 'id' | 'members' | 'assignedExperiences'>): Promise<Group> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const currentGroups = initializeGroups();
      const groupToAdd: Group = {
        ...newGroup,
        id: `g${currentGroups.length + 1}`,
        members: [],
        assignedExperiences: [],
      };
      const updatedGroups = [...currentGroups, groupToAdd];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedGroups));
      resolve(groupToAdd);
    }, 300);
  });
};

// For assigning members and experiences, we'll implement that directly in the UI for MVP simplicity
// or expand this service as needed.
