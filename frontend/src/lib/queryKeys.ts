import { RecordFilters } from '@/types';

export const queryKeys = {
  dashboard: {
    summary: ['dashboard', 'summary'] as const,
    recent: ['dashboard', 'recent'] as const,
    trends: ['dashboard', 'trends'] as const,
    categorySummary: ['dashboard', 'category-summary'] as const,
  },
  records: {
    all: (filters: RecordFilters) => ['records', filters] as const,
    detail: (id: string) => ['records', id] as const,
  },
};
