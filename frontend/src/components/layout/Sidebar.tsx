'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

const navItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    roles: ['admin', 'analyst', 'viewer'] as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: 'Transactions',
    href: '/transactions',
    roles: ['admin', 'analyst'] as const,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const visibleItems = navItems.filter(
    (item) => user && (item.roles as readonly string[]).includes(user.role)
  );

  return (
    <aside className="mb-3 rounded-[2rem] border border-slate-800/80 bg-slate-900/80 shadow-[0_18px_60px_-30px_rgba(15,23,42,0.95)] backdrop-blur lg:fixed lg:left-4 lg:top-4 lg:mb-0 lg:flex lg:h-[calc(100vh-2rem)] lg:w-64 lg:flex-col">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-lg shadow-blue-500/30">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-100">Zorvyn</p>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Finance Ops</p>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto px-3 py-4 lg:flex-1 lg:flex-col lg:overflow-visible">
        {visibleItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-w-fit items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium ${
                active
                  ? 'bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <span className={active ? 'text-blue-300' : ''}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {user && (
        <div className="border-t border-slate-800 px-4 py-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold text-slate-200">
                {user.name[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-200">{user.name}</p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.24em] text-slate-500">Role</span>
              <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs capitalize text-slate-300">
                {user.role}
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
