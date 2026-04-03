'use client';

import { TopHeader } from '@/components/layout/TopHeader';
import { KpiCards } from '@/components/dashboard/KpiCards';
import { TrendChart } from '@/components/dashboard/TrendChart';
import { CategoryDonut } from '@/components/dashboard/CategoryDonut';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { RoleGate } from '@/components/ui/RoleGate';

export default function DashboardPage() {
  return (
    <>
      <TopHeader title="Dashboard" />
      <main className="flex-1 space-y-6 p-4 sm:p-6">
        <KpiCards />

        <RoleGate allowedRoles={['admin', 'analyst']}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <TrendChart />
            </div>
            <div className="lg:col-span-1">
              <CategoryDonut />
            </div>
          </div>
        </RoleGate>

        <RecentTransactions />
      </main>
    </>
  );
}
