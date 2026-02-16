'use client';

import { useUserNotifications } from '../../lib/query/hooks';

export default function NotificationsPanel({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserNotifications(userId, asOfDate);

  if (isLoading) return <div className="animate-pulse h-12 bg-surface rounded" />;
  if (error || !data) return null;

  return (
    <div className="bg-white border border-surface rounded p-4">
      <div className="font-semibold mb-2">Notifications</div>
      <ul>
        {data.map((n) => (
          <li key={n.notification_id} className="mb-1">
            <span className="font-semibold">{n.channel}:</span> {n.message} <span className="text-xs text-gray-500">{n.sent_at}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
