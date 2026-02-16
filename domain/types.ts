export type User = {
  user_id: string;
  name: string;
  surname: string;
  city: string;
  role: string;
};

export type UserState = {
  user_id: string;
  as_of_date: string;
  listen_minutes_today: number;
  unique_tracks_today: number;
  playlist_additions_today: number;
  shares_today: number;
  listen_minutes_7d: number;
  unique_tracks_7d: number;
  shares_7d: number;
  listen_streak_days: number;
  total_points: number;
};

export type LeaderboardRow = {
  rank: number;
  user_id: string;
  total_points: number;
};

export type Challenge = {
  challenge_id: string;
  challenge_name: string;
  challenge_type: string;
  condition: string;
  reward_points: number;
  priority: number;
  is_active: boolean;
};

export type ChallengeAward = {
  award_id: string;
  user_id: string;
  as_of_date: string;
  triggered_challenges: string[];
  selected_challenge: string;
  suppressed_challenges: string[];
  reward_points: number;
  timestamp: string;
};

export type Badge = {
  badge_id: string;
  badge_name: string;
  threshold_points: number;
};

export type BadgeAward = {
  user_id: string;
  badge_id: string;
  awarded_at: string;
};

export type Notification = {
  notification_id: string;
  user_id: string;
  channel: string;
  message: string;
  sent_at: string;
};

export type PointsLedgerEntry = {
  ledger_id: string;
  user_id: string;
  points_delta: number;
  source: string;
  source_ref: string;
  created_at: string;
};
