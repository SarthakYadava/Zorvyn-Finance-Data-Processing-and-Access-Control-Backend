'use client';

import { useState } from 'react';
import { useRecords } from '@/hooks/useRecords';
import { FinancialRecord, RecordFilters } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { RoleGate } from '@/components/ui/RoleGate';
import { FilterBar } from './FilterBar';
import { AddRecordModal } from './AddRecordModal';
import { EditRecordModal } from './EditRecordModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { formatCurrency, formatDate } from '@/lib/format';

function TableSkeleton() {
  return (
    <div className="space-y-2">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-lg bg-slate-900">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-28 ml-auto" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  );
}

export function TransactionsTable() {
  const [filters, setFilters] = useState<RecordFilters>({ page: 1, limit: 20 });
  const [addOpen, setAddOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<FinancialRecord | null>(null);
  const [deleteRecord, setDeleteRecord] = useState<FinancialRecord | null>(null);

  const { data, isLoading } = useRecords(filters);
  const records = data?.records ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/55 p-4 sm:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <FilterBar filters={filters} onChange={setFilters} />
          <RoleGate allowedRoles={['admin']}>
            <Button onClick={() => setAddOpen(true)} className="xl:self-start">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Record
            </Button>
          </RoleGate>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/80">
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Description</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wide">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">By</th>
              <RoleGate allowedRoles={['admin']}>
                <th className="px-4 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wide">Actions</th>
              </RoleGate>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-4">
                  <TableSkeleton />
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-sm text-slate-500">
                  No records found. Try adjusting your filters.
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr key={record.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-400">
                    {formatDate(record.date)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge type={record.type} />
                  </td>
                  <td className="px-4 py-3 text-slate-300 capitalize">{record.category}</td>
                  <td className="px-4 py-3 text-slate-400 max-w-xs truncate">
                    {record.description || <span className="text-slate-600">-</span>}
                  </td>
                  <td className={`px-4 py-3 text-right font-semibold tabular-nums ${record.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                    {formatCurrency(record.amount, { signed: record.type === 'income' })}
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">
                    {record.user?.name ?? '-'}
                  </td>
                  <RoleGate allowedRoles={['admin']}>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditRecord(record)}
                          className="rounded-md p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-700 transition-colors"
                          title="Edit"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => setDeleteRecord(record)}
                          className="rounded-md p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          title="Delete"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </RoleGate>
                </tr>
              ))
            )}
          </tbody>
          </table>
        </div>
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing {(meta.page - 1) * meta.limit + 1}-
            {Math.min(meta.page * meta.limit, meta.total)} of {meta.total} records
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={meta.page <= 1}
              onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) - 1 }))}
            >
              Previous
            </Button>
            <span className="px-2">
              {meta.page} / {meta.totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={meta.page >= meta.totalPages}
              onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) + 1 }))}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <AddRecordModal open={addOpen} onClose={() => setAddOpen(false)} />
      <EditRecordModal record={editRecord} onClose={() => setEditRecord(null)} />
      <DeleteConfirmModal record={deleteRecord} onClose={() => setDeleteRecord(null)} />
    </div>
  );
}
