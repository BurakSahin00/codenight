export const endpoints = {
  dashboard: '/dashboard',
  users: '/users',
  leaderboard: '/leaderboard',
  userDetail: (id: string) => `/users/${id}`,
  userAwards: (id: string) => `/users/${id}/challenge-awards`,
  userBadges: (id: string) => `/users/${id}/badges`,
  userNotifications: (id: string) => `/users/${id}/notifications`,
  userLedger: (id: string) => `/users/${id}/points-ledger`,
  challenges: '/challenges',
};
