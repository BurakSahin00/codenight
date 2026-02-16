'use client';

import { useUserDetail } from '../../lib/query/hooks';

export default function UserHeader({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserDetail(userId, asOfDate);
  const user = data as import('../../domain/types').User | undefined;

  if (isLoading) return <div className="animate-pulse h-12 bg-surface rounded" />;
  if (error || !user) return <div className="text-red-500">User not found.</div>;

  return (
    <div className="flex items-center gap-6 bg-white border border-surface rounded p-4">
      <div className="text-xl font-bold">{user.user_id}</div>
      <div className="text-primary">{user.city}</div>
    </div>
  );
}
