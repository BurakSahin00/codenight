'use client';

import { useLeaderboard } from '../../lib/query/hooks';

export default function LeaderboardTop10({ asOfDate }: { asOfDate: string }) {
  const { data, isLoading, error } = useLeaderboard(asOfDate);

  if (isLoading) return <div className="animate-pulse h-24 bg-surface rounded" />;
  if (error) return <div className="text-red-500">Failed to load leaderboard.</div>;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Leaderboard (Top 10)</h2>
      <table className="w-full border border-surface rounded bg-white">
        <thead>
          <tr className="bg-surface">
            <th className="px-3 py-2 text-left">Rank</th>
            <th className="px-3 py-2 text-left">User</th>
            <th className="px-3 py-2 text-right">Points</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((row) => (
            <tr key={row.user_id} className="hover:bg-accent/20">
              <td className="px-3 py-2">{row.rank}</td>
              <td className="px-3 py-2">{row.user_id}</td>
              <td className="px-3 py-2 text-right">{row.total_points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
