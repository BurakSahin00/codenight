'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { CalendarDays } from 'lucide-react';
import { useState } from 'react';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function Topbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const asOfDate = searchParams.get('as_of_date') || getToday();
  const [date, setDate] = useState(asOfDate);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDate(newDate);
    const params = new URLSearchParams(searchParams.toString());
    params.set('as_of_date', newDate);
    router.replace(`${window.location.pathname}?${params.toString()}`);
  };

  return (
    <header className="flex items-center justify-between bg-surface border-b border-surface px-6 py-4">
      <div className="flex items-center gap-4">
        <CalendarDays className="text-primary" />
        <input
          type="date"
          value={date}
          onChange={handleDateChange}
          className="border border-surface rounded px-2 py-1 bg-white text-primary"
        />
      </div>
      {/* Optional: Add search or user info here */}
    </header>
  );
}
