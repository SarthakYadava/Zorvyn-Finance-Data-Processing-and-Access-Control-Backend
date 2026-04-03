'use client';

import { useRecentTransactions } from '@/hooks/useDashboard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatDate } from '@/lib/format';

function RecentTransactionsSkeleton() {
  return (
    <Card>
      <Skeleton className="h-4 w-36 mb-4" />
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <div>
                <Skeleton className="h-3.5 w-24 mb-1.5" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </Card>
  );
}

export function RecentTransactions() {
  const { data, isLoading } = useRecentTransactions();

  if (isLoading) return <RecentTransactionsSkeleton />;

  return (
    <Card>
      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-300">Recent Transactions</p>
        <p className="mt-1 text-xs text-slate-500">Latest activity across the shared finance ledger</p>
      </div>
      {!data || data.length === 0 ? (
        <div className="flex h-32 items-center justify-center text-sm text-slate-500">
          No transactions yet
        </div>
      ) : (
        <div className="space-y-1">
          {data.map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between rounded-lg px-2 py-2.5 hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`h-8 w-8 shrink-0 rounded-lg flex items-center justify-center text-xs font-bold uppercase ${
                    record.type === 'income'
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {record.category[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate capitalize">
                    {record.description || record.category}
                  </p>
                  <p className="text-xs text-slate-500">{formatDate(record.date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <Badge type={record.type} />
                <span
                  className={`text-sm font-semibold tabular-nums ${
                    record.type === 'income' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {formatCurrency(record.amount, { signed: record.type === 'income' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
