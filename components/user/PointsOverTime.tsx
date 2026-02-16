'use client';

import { useUserLedger } from '../../lib/query/hooks';

export default function PointsOverTime({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserLedger(userId, asOfDate);

  if (isLoading) return <div className="animate-pulse h-24 bg-surface rounded" />;
  if (error || !data) return null;

  // Simple chart stub: show points over time as a list
  return (
    <div className="bg-white border border-surface rounded p-4 mt-2">
      <div className="font-semibold mb-2">Points Ledger</div>
      <ul>
        {data.map((entry) => (
          <li key={entry.ledger_id} className="mb-1">
            <span className="font-semibold">{entry.points_delta > 0 ? '+' : ''}{entry.points_delta}</span> ({entry.source}) <span className="text-xs text-gray-500">{entry.created_at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
