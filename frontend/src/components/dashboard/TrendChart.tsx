'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTrends } from '@/hooks/useDashboard';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCompactCurrency, formatCurrency } from '@/lib/format';

function formatK(value: number) {
  return formatCompactCurrency(value);
}

function TrendChartSkeleton() {
  return (
    <Card>
      <Skeleton className="h-4 w-32 mb-4" />
      <Skeleton className="h-52 w-full" />
    </Card>
  );
}

export function TrendChart() {
  const { data, isLoading } = useTrends();

  if (isLoading) return <TrendChartSkeleton />;
  if (!data || data.length === 0) {
    return (
      <Card>
        <p className="mb-4 text-sm font-semibold text-slate-300">Monthly Trends</p>
        <div className="flex h-52 items-center justify-center text-sm text-slate-500">
          No trend data available yet
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-5">
        <p className="text-sm font-semibold text-slate-300">Monthly Trends</p>
        <p className="mt-1 text-xs text-slate-500">Income versus expense across the last 12 months</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2235" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatK}
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip
            contentStyle={{
              background: '#1e1e33',
              border: '1px solid #2a2a45',
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(value) => value != null ? [formatCurrency(Number(value)), ''] : undefined}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }}
          />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#22c55e"
            strokeWidth={2}
            fill="url(#incomeGrad)"
            name="Income"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="expense"
            stroke="#ef4444"
            strokeWidth={2}
            fill="url(#expenseGrad)"
            name="Expense"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
