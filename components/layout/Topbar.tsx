'use client';

import { CalendarDays } from "lucide-react";
// import { Avatar } from "@/components/ui/avatar"; // Use your avatar component
// import { Breadcrumb } from "@/components/ui/breadcrumb"; // Use your breadcrumb component

export default function Topbar() {
  return (
    <header className="h-16 flex items-center justify-between bg-white border-b border-neutral-200 px-6">
      <div className="flex items-center gap-4">
        {/* <Breadcrumb /> */}
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">Dashboard</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="text-blue-600 w-5 h-5" />
          <input
            type="date"
            className="border border-neutral-200 rounded-lg px-3 py-1 text-sm bg-neutral-50 focus:outline-blue-600"
          />
        </div>
        {/* <Avatar src="/avatar.png" alt="User" /> */}
      </div>
    </header>
  );
}
