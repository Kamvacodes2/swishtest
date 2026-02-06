export interface Experience {
  id: string;
  title: string;
  description: string;
  duration: string;
  groupSize: string;
  groupType: string; // Added groupType
  deliveryType: 'In-person' | 'Online';
  imageUrl: string;
  goals: string[];
}

export const mockExperiences: Experience[] = [
  {
    id: 'exp1',
    title: 'Communication Masterclass',
    description: 'Enhance team communication through interactive challenges and expert-led sessions.',
    duration: 'Half-day',
    groupSize: 'Medium (11-50)',
    groupType: 'Corporate', // Added groupType
    deliveryType: 'In-person',
    imageUrl: 'https://via.placeholder.com/400x250/b0e0e6/333333?text=Communication',
    goals: ['Communication', 'Trust'],
  },
  {
    id: 'exp2',
    title: 'Leadership Ascent',
    description: 'Develop leadership skills and strategic thinking in a simulated expedition environment.',
    duration: 'Full-day',
    groupSize: 'Medium (11-50)',
    groupType: 'Corporate', // Added groupType
    deliveryType: 'In-person',
    imageUrl: 'https://via.placeholder.com/400x250/ADD8E6/333333?text=Leadership',
    goals: ['Leadership', 'Problem Solving'],
  },
  {
    id: 'exp3',
    title: 'Virtual Escape Room',
    description: 'A thrilling online escape room experience designed to boost remote team collaboration.',
    duration: '2 hours',
    groupSize: 'Small (1-10)',
    groupType: 'Church', // Added groupType
    deliveryType: 'Online',
    imageUrl: 'https://via.placeholder.com/400x250/87CEEB/333333?text=Virtual+Escape',
    goals: ['Collaboration', 'Fun'],
  },
  {
    id: 'exp4',
    title: 'Creative Problem Solving Workshop',
    description: 'Unleash your team\'s creativity and innovative thinking to tackle complex problems.',
    duration: 'Half-day',
    groupSize: 'Large (51+)',
    groupType: 'Corporate', // Added groupType
    deliveryType: 'In-person',
    imageUrl: 'https://via.placeholder.com/400x250/6495ED/333333?text=Creativity',
    goals: ['Creativity', 'Problem Solving'],
  },
  {
    id: 'exp5',
    title: 'Youth Group Adventure Race',
    description: 'An outdoor adventure race tailored for youth groups to build teamwork and spiritual bonds.',
    duration: 'Full-day',
    groupSize: 'Large (51+)',
    groupType: 'Church',
    deliveryType: 'In-person',
    imageUrl: 'https://via.placeholder.com/400x250/FFD700/333333?text=Youth+Race',
    goals: ['Fun', 'Collaboration', 'Trust'],
  },
  {
    id: 'exp6',
    title: 'Strategic Planning Retreat',
    description: 'Facilitated retreat for leadership teams to align on vision and strategic goals.',
    duration: 'Multi-day',
    groupSize: 'Small (1-10)',
    groupType: 'Corporate',
    deliveryType: 'In-person',
    imageUrl: 'https://via.placeholder.com/400x250/FFA500/333333?text=Strategy+Retreat',
    goals: ['Leadership', 'Communication', 'Trust'],
  },
];

export const getFeaturedExperiences = (): Promise<Experience[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockExperiences.slice(0, 3)); // Return top 3 as featured
    }, 500); // Simulate network delay
  });
};

export const getAllExperiences = (): Promise<Experience[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockExperiences);
    }, 500); // Simulate network delay
  });
};