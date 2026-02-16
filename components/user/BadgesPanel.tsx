'use client';

import { useUserBadges } from '../../lib/query/hooks';

export default function BadgesPanel({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserBadges(userId, asOfDate);

  if (isLoading) return <div className="animate-pulse h-12 bg-surface rounded" />;
  if (error || !data) return null;

  return (
    <div className="bg-white border border-surface rounded p-4">
      <div className="font-semibold mb-2">Earned Badges</div>
      <div className="flex gap-2">
        {data.map((b) => (
          <div key={b.badge_id} className="bg-accent text-sidebar-bg rounded px-3 py-1 text-sm font-semibold">
            {b.badge_id}
          </div>
        ))}
      </div>
    </div>
  );
}
