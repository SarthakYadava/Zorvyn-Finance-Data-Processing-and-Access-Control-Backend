'use client';

import { useSummary } from '@/hooks/useDashboard';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency } from '@/lib/format';

function KpiCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <Skeleton className="h-4 w-24 mb-3" />
          <Skeleton className="h-7 w-32" />
        </Card>
      ))}
    </div>
  );
}

export function KpiCards() {
  const { data, isLoading } = useSummary();

  if (isLoading) return <KpiCardsSkeleton />;

  const cards = [
    {
      label: 'Total Income',
      value: data?.totalIncome ?? 0,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
        </svg>
      ),
    },
    {
      label: 'Total Expenses',
      value: data?.totalExpenses ?? 0,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
        </svg>
      ),
    },
    {
      label: 'Net Balance',
      value: data?.netBalance ?? 0,
      color: (data?.netBalance ?? 0) >= 0 ? 'text-blue-300' : 'text-red-400',
      bg: (data?.netBalance ?? 0) >= 0 ? 'bg-blue-500/10' : 'bg-red-500/10',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.label}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-400">{card.label}</span>
            <span className={`rounded-lg p-2 ${card.bg} ${card.color}`}>
              {card.icon}
            </span>
          </div>
          <p className={`text-2xl font-bold ${card.color}`}>
            {formatCurrency(card.value)}
          </p>
        </Card>
      ))}
    </div>
  );
}
