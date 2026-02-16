'use client';

import UsersTable from '../../components/dashboard/UsersTable';
import LeaderboardTop10 from '../../components/dashboard/LeaderboardTop10';
import TopGenreChart from '../../components/dashboard/TopGenreChart';
import { useSearchParams } from 'next/navigation';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const asOfDate = searchParams.get('as_of_date') || getToday();

  return (
    <div className="grid grid-cols-2 gap-6">
      <div>
        <UsersTable asOfDate={asOfDate} />
      </div>
      <div>
        <LeaderboardTop10 asOfDate={asOfDate} />
        <TopGenreChart asOfDate={asOfDate} />
      </div>
    </div>
  );
}
