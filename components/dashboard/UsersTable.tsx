'use client';

import { useUsers } from '../../lib/query/hooks';
import { useRouter, useSearchParams } from 'next/navigation';

export default function UsersTable({ asOfDate }: { asOfDate: string }) {
  const { data, isLoading, error } = useUsers(asOfDate);
  const router = useRouter();
  const searchParams = useSearchParams();

  if (isLoading) return <div className="animate-pulse h-32 bg-surface rounded" />;
  if (error) return <div className="text-red-500">Failed to load users.</div>;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Users</h2>
      <table className="w-full border border-surface rounded bg-white">
        <thead>
          <tr className="bg-surface">
            <th className="px-3 py-2 text-left">Name</th>
            <th className="px-3 py-2 text-left">City</th>
            <th className="px-3 py-2 text-right">Total Points</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((u: import('../../domain/types').UserState) => (
            <tr
              key={u.user_id}
              className="hover:bg-accent/20 cursor-pointer"
              onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.set('as_of_date', asOfDate);
                router.push(`/users/${u.user_id}?${params.toString()}`);
              }}
            >
              <td className="px-3 py-2">{u.user_id}</td>
              <td className="px-3 py-2 text-right">{u.total_points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
