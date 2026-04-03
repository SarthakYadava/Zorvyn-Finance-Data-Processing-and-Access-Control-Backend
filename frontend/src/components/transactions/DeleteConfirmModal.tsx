'use client';

import { useDeleteRecord } from '@/hooks/useRecords';
import { FinancialRecord } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/format';

interface DeleteConfirmModalProps {
  record: FinancialRecord | null;
  onClose: () => void;
}

export function DeleteConfirmModal({ record, onClose }: DeleteConfirmModalProps) {
  const { mutateAsync, isPending } = useDeleteRecord();

  async function handleDelete() {
    if (!record) return;
    await mutateAsync(record.id);
    onClose();
  }

  return (
    <Modal open={!!record} onClose={onClose} title="Delete Transaction" maxWidth="max-w-sm">
      <div className="space-y-4">
        <p className="text-sm text-slate-400">
          Are you sure you want to delete this transaction?{' '}
          <span className="text-slate-200 font-medium capitalize">
            {record?.description || record?.category}
          </span>{' '}
          for{' '}
          <span className="text-slate-200 font-medium">
            {record ? formatCurrency(record.amount) : ''}
          </span>
          .
        </p>
        <p className="text-xs text-slate-500">
          The record will be soft-deleted and removed from all views.
        </p>
        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Button variant="secondary" onClick={onClose} className="flex-1 justify-center">
            Cancel
          </Button>
          <Button variant="danger" loading={isPending} onClick={handleDelete} className="flex-1 justify-center">
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
