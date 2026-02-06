export interface DashboardSummary {
  upcomingSessions: number;
  activeGroups: number;
  totalParticipants: number;
  averageRating: number;
  recentFeedback: { id: string; user: string; comment: string; rating: number }[];
}

export const getDashboardSummary = (): Promise<DashboardSummary> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        upcomingSessions: 5,
        activeGroups: 12,
        totalParticipants: 250,
        averageRating: 4.7,
        recentFeedback: [
          { id: 'f1', user: 'Alice Smith', comment: 'Great experience, very engaging!', rating: 5 },
          { id: 'f2', user: 'Bob Johnson', comment: 'Loved the communication masterclass.', rating: 4 },
          { id: 'f3', user: 'Charlie Brown', comment: 'Good team building, some activities could be shorter.', rating: 4 },
        ],
      });
    }, 500); // Simulate network delay
  });
};
