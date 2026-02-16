export const keys = {
  dashboard: (asOfDate: string) => ['dashboard', asOfDate],
  users: (asOfDate: string, q: string) => ['users', asOfDate, q],
  leaderboard: (asOfDate: string) => ['leaderboard', asOfDate],
  userDetail: (userId: string, asOfDate: string) => ['userDetail', userId, asOfDate],
  userAwards: (userId: string, asOfDate: string) => ['userAwards', userId, asOfDate],
  userBadges: (userId: string, asOfDate: string) => ['userBadges', userId, asOfDate],
  userNotifications: (userId: string, asOfDate: string) => ['userNotifications', userId, asOfDate],
  userLedger: (userId: string, asOfDate: string) => ['userLedger', userId, asOfDate],
  challenges: () => ['challenges'],
};
