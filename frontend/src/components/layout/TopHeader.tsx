'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { ResetDemoDataButton } from '@/components/layout/ResetDemoDataButton';

interface TopHeaderProps {
  title: string;
}

export function TopHeader({ title }: TopHeaderProps) {
  const router = useRouter();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    router.push('/login');
  }

  const roleColors: Record<string, string> = {
    admin: 'bg-indigo-500/15 text-indigo-400',
    analyst: 'bg-cyan-500/15 text-cyan-400',
    viewer: 'bg-slate-500/15 text-slate-400',
  };

  return (
    <header className="flex flex-col gap-4 border-b border-slate-800/80 bg-slate-900/55 px-5 py-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Workspace</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-100">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        {user && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${roleColors[user.role] ?? ''}`}
          >
            {user.role}
          </span>
        )}
        {user?.role === 'admin' && <ResetDemoDataButton />}
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign out
        </Button>
      </div>
    </header>
  );
}
