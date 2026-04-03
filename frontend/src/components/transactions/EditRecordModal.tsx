'use client';

import { useEffect } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createRecordSchema, CreateRecordData, CATEGORIES, RECORD_TYPES } from '@/schemas/recordSchema';
import { useUpdateRecord } from '@/hooks/useRecords';
import { FinancialRecord } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface EditRecordModalProps {
  record: FinancialRecord | null;
  onClose: () => void;
}

export function EditRecordModal({ record, onClose }: EditRecordModalProps) {
  const { mutateAsync, isPending } = useUpdateRecord();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateRecordData>({
    resolver: zodResolver(createRecordSchema) as Resolver<CreateRecordData>,
  });

  useEffect(() => {
    if (record) {
      reset({
        amount: record.amount,
        type: record.type,
        category: record.category,
        date: record.date.split('T')[0],
        description: record.description ?? '',
      });
    }
  }, [record, reset]);

  async function onSubmit(data: CreateRecordData) {
    if (!record) return;
    await mutateAsync({ id: record.id, data });
    onClose();
  }

  return (
    <Modal open={!!record} onClose={onClose} title="Edit Transaction">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Type" {...register('type')} error={errors.type?.message}>
            {RECORD_TYPES.map((t) => (
              <option key={t} value={t} className="capitalize">
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </Select>

          <Select
            label="Category"
            {...register('category')}
            error={errors.category?.message}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="capitalize">
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </Select>
        </div>

        <Input
          label="Amount"
          type="number"
          step="0.01"
          min="0"
          {...register('amount')}
          error={errors.amount?.message}
        />

        <Input
          label="Date"
          type="date"
          {...register('date')}
          error={errors.date?.message}
        />

        <Input
          label="Description (optional)"
          {...register('description')}
          error={errors.description?.message}
        />

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1 justify-center">
            Cancel
          </Button>
          <Button type="submit" loading={isPending} className="flex-1 justify-center">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
