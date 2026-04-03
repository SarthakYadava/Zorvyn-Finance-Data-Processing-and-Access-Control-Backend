'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useCategorySummary } from '@/hooks/useDashboard';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

const COLORS = [
  '#6366f1', '#22c55e', '#ef4444', '#f59e0b',
  '#06b6d4', '#a855f7', '#ec4899', '#84cc16',
];

function CategoryDonutSkeleton() {
  return (
    <Card>
      <Skeleton className="h-4 w-36 mb-4" />
      <Skeleton className="h-52 w-full rounded-full mx-auto max-w-[200px]" />
    </Card>
  );
}

export function CategoryDonut() {
  const { data, isLoading } = useCategorySummary();

  if (isLoading) return <CategoryDonutSkeleton />;

  // Group by category (sum across income + expense)
  const grouped: Record<string, number> = {};
  data?.forEach((item) => {
    grouped[item.category] = (grouped[item.category] ?? 0) + item.total;
  });

  const chartData = Object.entries(grouped).map(([name, value]) => ({
    name,
    value: Math.round(value),
  }));

  if (chartData.length === 0) {
    return (
      <Card>
        <p className="mb-4 text-sm font-semibold text-slate-300">Spending by Category</p>
        <div className="flex h-52 items-center justify-center text-sm text-slate-500">
          No category data available
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-300">Spending by Category</p>
        <p className="mt-1 text-xs text-slate-500">Grouped across all available record types</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: '#1e1e33',
              border: '1px solid #2a2a45',
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(value) => value != null ? [`Rs. ${Number(value).toLocaleString('en-IN')}`, ''] : undefined}
            labelStyle={{ color: '#94a3b8', textTransform: 'capitalize' }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: '#94a3b8', textTransform: 'capitalize' }}
            iconType="circle"
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
