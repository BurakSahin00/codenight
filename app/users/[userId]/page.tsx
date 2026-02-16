'use client';

import UserHeader from '../../../components/user/UserHeader';
import MetricsPanel from '../../../components/user/MetricsPanel';
import ChallengeOutcome from '../../../components/user/ChallengeOutcome';
import BadgesPanel from '../../../components/user/BadgesPanel';
import NotificationsPanel from '../../../components/user/NotificationsPanel';
import PointsOverTime from '../../../components/user/PointsOverTime';
import { useSearchParams } from 'next/navigation';

export default function UserDetailPage({ params }: { params: { userId: string } }) {
  const searchParams = useSearchParams();
  const asOfDate = searchParams.get('as_of_date') || new Date().toISOString().slice(0, 10);
  const userId = params.userId;

  return (
    <section className="max-w-4xl mx-auto p-4 space-y-8">
      <UserHeader userId={userId} asOfDate={asOfDate} />
      <MetricsPanel userId={userId} asOfDate={asOfDate} />
      <ChallengeOutcome userId={userId} asOfDate={asOfDate} />
      <BadgesPanel userId={userId} asOfDate={asOfDate} />
      <NotificationsPanel userId={userId} asOfDate={asOfDate} />
      <PointsOverTime userId={userId} asOfDate={asOfDate} />
    </section>
  );
}
