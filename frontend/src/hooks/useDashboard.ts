'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryKeys';
import {
  DashboardSummary,
  FinancialRecord,
  CategorySummaryItem,
  TrendItem,
} from '@/types';
import { useAuth } from '@/contexts/AuthContext';

export function useSummary() {
  return useQuery({
    queryKey: queryKeys.dashboard.summary,
    queryFn: () =>
      api.get<DashboardSummary>('/api/dashboard/summary').then((r) => r.data),
  });
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: queryKeys.dashboard.recent,
    queryFn: () =>
      api
        .get<FinancialRecord[]>('/api/dashboard/recent')
        .then((r) => r.data),
  });
}

export function useTrends() {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.dashboard.trends,
    queryFn: () =>
      api.get<TrendItem[]>('/api/dashboard/trends').then((r) => r.data),
    enabled: user?.role === 'admin' || user?.role === 'analyst',
  });
}

export function useCategorySummary() {
  const { user } = useAuth();
  return useQuery({
    queryKey: queryKeys.dashboard.categorySummary,
    queryFn: () =>
      api
        .get<CategorySummaryItem[]>('/api/dashboard/category-summary')
        .then((r) => r.data),
    enabled: user?.role === 'admin' || user?.role === 'analyst',
  });
}
