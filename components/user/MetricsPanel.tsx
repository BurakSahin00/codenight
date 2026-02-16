'use client';

import { useUserDetail } from '../../lib/query/hooks';

export default function MetricsPanel({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserDetail(userId, asOfDate);

  if (isLoading) return <div className="animate-pulse h-16 bg-surface rounded" />;
  if (error || !data) return null;

  return (
    <div className="grid grid-cols-3 gap-4 bg-white border border-surface rounded p-4">
      <div>
        <div className="font-semibold">Today</div>
        <div>Minutes: {data.listen_minutes_today}</div>
        <div>Tracks: {data.unique_tracks_today}</div>
        <div>Playlist Adds: {data.playlist_additions_today}</div>
        <div>Shares: {data.shares_today}</div>
      </div>
      <div>
        <div className="font-semibold">Last 7 Days</div>
        <div>Minutes: {data.listen_minutes_7d}</div>
        <div>Tracks: {data.unique_tracks_7d}</div>
        <div>Shares: {data.shares_7d}</div>
      </div>
      <div>
        <div className="font-semibold">Streak</div>
        <div>Days: {data.listen_streak_days}</div>
      </div>
    </div>
  );
}
