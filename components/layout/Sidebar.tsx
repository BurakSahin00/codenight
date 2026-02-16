'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Trophy } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/users", label: "Users", icon: Users },
  { href: "/challenges", label: "Challenges", icon: Trophy },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-[260px] bg-neutral-50 border-r border-neutral-200 flex flex-col min-h-screen">
      <div className="h-16 flex items-center px-6 font-bold text-blue-600 text-xl tracking-tight">
        <span>Telco Admin</span>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                active
                  ? "bg-blue-50 text-blue-600"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="px-6 py-4 text-xs text-neutral-400">© {new Date().getFullYear()} Telco</div>
    </aside>
  );
}
