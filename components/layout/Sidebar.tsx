'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Trophy } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/challenges', label: 'Challenges', icon: Trophy },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 bg-sidebar-bg text-white flex flex-col py-6 border-r border-surface">
      <div className="px-6 mb-8 text-xl font-bold">Telco Admin</div>
      <nav className="flex-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center px-6 py-3 mb-2 rounded transition ${
              pathname.startsWith(href)
                ? 'bg-accent text-sidebar-bg font-semibold'
                : 'hover:bg-primary/80'
            }`}
          >
            <Icon className="mr-3" />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
