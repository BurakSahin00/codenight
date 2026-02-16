'use client';

import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { usePathname } from 'next/navigation';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50 flex">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <main className="flex-1 max-w-screen-2xl mx-auto w-full px-6 py-8 space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
