'use client';

import { Card } from "@/components/ui/Card";
import UsersTable from "@/components/dashboard/UsersTable";
import LeaderboardTop10 from "@/components/dashboard/LeaderboardTop10";
import TopGenreChart from "@/components/dashboard/TopGenreChart";
import { Users, Trophy } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { icon: <Users className="text-blue-600 w-6 h-6" />, label: "Total Users", value: 1245 },
    { icon: <Trophy className="text-yellow-400 w-6 h-6" />, label: "Total Points", value: 98765 },
  ];

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Stat Cards */}
      <div className="col-span-12 flex gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="flex items-center gap-4 w-64 hover:scale-[1.01]">
            {stat.icon}
            <div>
              <div className="text-3xl font-semibold text-neutral-900">{stat.value}</div>
              <div className="text-sm text-neutral-500">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>
      {/* Users Table */}
      <div className="col-span-7">
        <Card>
          <UsersTable />
        </Card>
      </div>
      {/* Leaderboard & Genre Chart */}
      <div className="col-span-5 space-y-6">
        <Card>
          <LeaderboardTop10 />
        </Card>
        <Card>
          <TopGenreChart />
        </Card>
      </div>
    </div>
  );
}