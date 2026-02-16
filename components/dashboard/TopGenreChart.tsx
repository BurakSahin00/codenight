'use client';

import { useDashboard } from '../../lib/query/hooks';

export default function TopGenreChart({ asOfDate }: { asOfDate: string }) {
  const { data, isLoading, error } = useDashboard(asOfDate);

  if (isLoading) return <div className="animate-pulse h-32 bg-surface rounded mt-6" />;
  if (error) return null;

  const genres = data?.genres || {};
  const total = Object.values(genres).reduce((a, b) => a + b, 0);

  if (!total) return null;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Top Genre Distribution</h2>
      <div className="flex gap-2">
        {Object.entries(genres).map(([genre, count]) => (
          <div key={genre} className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white"
              style={{ opacity: count / total + 0.3 }}
            >
              {genre[0]}
            </div>
            <div className="text-xs mt-1">{genre}</div>
            <div className="text-xs">{count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
