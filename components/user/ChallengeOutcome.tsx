'use client';

import { useUserAwards } from '../../lib/query/hooks';

export default function ChallengeOutcome({ userId, asOfDate }: { userId: string; asOfDate: string }) {
  const { data, isLoading, error } = useUserAwards(userId, asOfDate);

  if (isLoading) return <div className="animate-pulse h-12 bg-surface rounded" />;
  if (error || !data) return null;

  const award = data[0];

  if (!award) return <div>No challenge awards.</div>;

  return (
    <div className="bg-white border border-surface rounded p-4">
      <div className="font-semibold mb-2">Challenge Outcome</div>
      <div>Triggered: {award.triggered_challenges.join(', ')}</div>
      <div>Selected: {award.selected_challenge}</div>
      <div>Suppressed: {award.suppressed_challenges.join(', ')}</div>
      <div>Reward Points: {award.reward_points}</div>
    </div>
  );
}
