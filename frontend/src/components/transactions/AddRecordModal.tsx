'use client';

import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createRecordSchema, CreateRecordData, CATEGORIES, RECORD_TYPES } from '@/schemas/recordSchema';
import { useCreateRecord } from '@/hooks/useRecords';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface AddRecordModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddRecordModal({ open, onClose }: AddRecordModalProps) {
  const { mutateAsync, isPending } = useCreateRecord();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateRecordData>({
    resolver: zodResolver(createRecordSchema) as Resolver<CreateRecordData>,
  });

  async function onSubmit(data: CreateRecordData) {
    await mutateAsync(data);
    reset();
    onClose();
  }

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <Modal open={open} onClose={handleClose} title="Add Transaction">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Type" {...register('type')} error={errors.type?.message}>
            <option value="">Select type</option>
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
            <option value="">Select category</option>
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
          placeholder="0.00"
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
          placeholder="e.g. Monthly salary"
          {...register('description')}
          error={errors.description?.message}
        />

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button type="button" variant="secondary" onClick={handleClose} className="flex-1 justify-center">
            Cancel
          </Button>
          <Button type="submit" loading={isPending} className="flex-1 justify-center">
            Add Record
          </Button>
        </div>
      </form>
    </Modal>
  );
}
