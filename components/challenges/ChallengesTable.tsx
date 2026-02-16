'use client';

import { useChallenges } from '../../lib/query/hooks';
import { useState } from 'react';

export default function ChallengesTable() {
  const { data, isLoading, error } = useChallenges();
  const [typeFilter, setTypeFilter] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  if (isLoading) return <div className="animate-pulse h-32 bg-surface rounded" />;
  if (error) return <div className="text-red-500">Failed to load challenges.</div>;

  let filtered = data || [];
  if (typeFilter) filtered = filtered.filter((c) => c.challenge_type === typeFilter);
  if (activeFilter) filtered = filtered.filter((c) => c.is_active === (activeFilter === 'active'));
  filtered = filtered.sort((a, b) => sortAsc ? a.priority - b.priority : b.priority - a.priority);

  const types = Array.from(new Set((data || []).map((c) => c.challenge_type)));

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Challenges</h2>
      <div className="flex gap-2 mb-2">
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-surface rounded px-2 py-1">
          <option value="">All Types</option>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={activeFilter} onChange={e => setActiveFilter(e.target.value)} className="border border-surface rounded px-2 py-1">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          className="bg-accent text-sidebar-bg rounded px-3 py-1"
          onClick={() => setSortAsc(s => !s)}
        >
          Sort Priority {sortAsc ? '↑' : '↓'}
        </button>
      </div>
      <table className="w-full border border-surface rounded bg-white">
        <thead>
          <tr className="bg-surface">
            <th className="px-3 py-2 text-left">Name</th>
            <th className="px-3 py-2 text-left">Type</th>
            <th className="px-3 py-2 text-left">Condition</th>
            <th className="px-3 py-2 text-right">Reward</th>
            <th className="px-3 py-2 text-right">Priority</th>
            <th className="px-3 py-2 text-center">Active</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((c) => (
            <tr key={c.challenge_id} className="hover:bg-accent/20">
              <td className="px-3 py-2">{c.challenge_name}</td>
              <td className="px-3 py-2">{c.challenge_type}</td>
              <td className="px-3 py-2">{c.condition}</td>
              <td className="px-3 py-2 text-right">{c.reward_points}</td>
              <td className="px-3 py-2 text-right">{c.priority}</td>
              <td className="px-3 py-2 text-center">{c.is_active ? '✅' : '❌'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
