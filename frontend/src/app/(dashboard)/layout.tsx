'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Spinner } from '@/components/ui/Spinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    // Viewer cannot access /transactions
    if (user.role === 'viewer' && pathname.startsWith('/transactions')) {
      router.push('/dashboard');
    }
  }, [user, isLoading, pathname, router]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-transparent">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent px-3 py-3 sm:px-4 sm:py-4">
      <Sidebar />
      <div className="flex min-h-screen flex-col rounded-[2rem] border border-slate-800/70 bg-slate-950/35 backdrop-blur lg:ml-72">
        {children}
      </div>
    </div>
  );
}
