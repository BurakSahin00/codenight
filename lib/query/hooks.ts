import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../api/client';
import { endpoints } from '../api/endpoints';
import { keys } from './keys';
import {
  User,
  UserState,
  LeaderboardRow,
  Challenge,
  ChallengeAward,
  Badge,
  BadgeAward,
  Notification,
  PointsLedgerEntry,
} from '../../domain/types';

export function useDashboard(asOfDate: string) {
  return useQuery({
    queryKey: keys.dashboard(asOfDate),
    queryFn: () => apiFetch<{ users: UserState[]; leaderboard: LeaderboardRow[]; genres: Record<string, number> }>(
      endpoints.dashboard,
      { as_of_date: asOfDate }
    ),
  });
}

export function useUsers(asOfDate: string, q = '') {
  return useQuery({
    queryKey: keys.users(asOfDate, q),
    queryFn: () => apiFetch<UserState[]>(endpoints.users, { as_of_date: asOfDate, q, limit: 50 }),
  });
}

export function useLeaderboard(asOfDate: string) {
  return useQuery({
    queryKey: keys.leaderboard(asOfDate),
    queryFn: () => apiFetch<LeaderboardRow[]>(endpoints.leaderboard, { as_of_date: asOfDate, limit: 10 }),
  });
}

export function useUserDetail(userId: string, asOfDate: string) {
  return useQuery({
    queryKey: keys.userDetail(userId, asOfDate),
    queryFn: () => apiFetch<UserState>(endpoints.userDetail(userId), { as_of_date: asOfDate }),
  });
}

export function useUserAwards(userId: string, asOfDate: string) {
  return useQuery({
    queryKey: keys.userAwards(userId, asOfDate),
    queryFn: () => apiFetch<ChallengeAward[]>(endpoints.userAwards(userId), { from: asOfDate, to: asOfDate }),
  });
}

export function useUserBadges(userId: string, asOfDate: string) {
  return useQuery({
    queryKey: keys.userBadges(userId, asOfDate),
    queryFn: () => apiFetch<BadgeAward[]>(endpoints.userBadges(userId), { as_of_date: asOfDate }),
  });
}

export function useUserNotifications(userId: string, asOfDate: string) {
  return useQuery({
    queryKey: keys.userNotifications(userId, asOfDate),
    queryFn: () => apiFetch<Notification[]>(endpoints.userNotifications(userId), { from: asOfDate, to: asOfDate }),
  });
}

export function useUserLedger(userId: string, asOfDate: string) {
  return useQuery({
    queryKey: keys.userLedger(userId, asOfDate),
    queryFn: () => apiFetch<PointsLedgerEntry[]>(endpoints.userLedger(userId), { from: asOfDate, to: asOfDate }),
  });
}

export function useChallenges() {
  return useQuery({
    queryKey: keys.challenges(),
    queryFn: () => apiFetch<Challenge[]>(endpoints.challenges),
  });
}
