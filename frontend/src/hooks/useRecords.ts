'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { queryKeys } from '@/lib/queryKeys';
import { FinancialRecord, PaginationMeta, RecordFilters } from '@/types';
import { CreateRecordData, UpdateRecordData } from '@/schemas/recordSchema';

export function useRecords(filters: RecordFilters) {
  const params = new URLSearchParams();
  if (filters.type) params.set('type', filters.type);
  if (filters.category) params.set('category', filters.category);
  if (filters.startDate) params.set('startDate', filters.startDate);
  if (filters.endDate) params.set('endDate', filters.endDate);
  if (filters.search) params.set('search', filters.search);
  if (filters.page) params.set('page', String(filters.page));
  if (filters.limit) params.set('limit', String(filters.limit));

  const query = params.toString();

  return useQuery({
    queryKey: queryKeys.records.all(filters),
    queryFn: async () => {
      const res = await api.get<FinancialRecord[]>(
        `/api/records${query ? `?${query}` : ''}`
      );
      return { records: res.data, meta: res.meta as PaginationMeta };
    },
  });
}

export function useCreateRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateRecordData) =>
      api.post<FinancialRecord>('/api/records', data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['records'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useUpdateRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRecordData }) =>
      api
        .patch<FinancialRecord>(`/api/records/${id}`, data)
        .then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['records'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useDeleteRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      api.delete(`/api/records/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['records'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useResetDemoData() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () =>
      api
        .post<{ users: number; records: number; requiresRelogin: boolean }>(
          '/api/dashboard/reset-demo',
          {}
        )
        .then((r) => r.data),
    onSuccess: () => {
      qc.clear();
    },
  });
}
