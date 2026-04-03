import { z } from 'zod';

export const CATEGORIES = [
  'salary',
  'rent',
  'food',
  'utilities',
  'entertainment',
  'travel',
  'healthcare',
  'other',
] as const;

export const RECORD_TYPES = ['income', 'expense'] as const;

export const createRecordSchema = z.object({
  amount: z.coerce.number().positive('Amount must be positive'),
  type: z.enum(RECORD_TYPES, { error: 'Type is required' }),
  category: z.enum(CATEGORIES, { error: 'Category is required' }),
  date: z.string().min(1, 'Date is required'),
  description: z.string().max(500).optional(),
});

export const updateRecordSchema = createRecordSchema.partial();

export type CreateRecordData = z.infer<typeof createRecordSchema>;
export type UpdateRecordData = z.infer<typeof updateRecordSchema>;
