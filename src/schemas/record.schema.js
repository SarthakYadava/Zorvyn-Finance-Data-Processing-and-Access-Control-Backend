const { z } = require('zod');

const CATEGORIES = ['salary', 'rent', 'food', 'utilities', 'entertainment', 'travel', 'healthcare', 'other'];

const createRecordSchema = z.object({
  amount: z.number().positive('Amount must be a positive number'),
  type: z.enum(['income', 'expense']),
  category: z.enum(CATEGORIES),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date format'),
  description: z.string().max(500).optional(),
});

const updateRecordSchema = createRecordSchema.partial();

const querySchema = z.object({
  type: z.enum(['income', 'expense']).optional(),
  category: z.enum(CATEGORIES).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().optional(),
  limit: z.coerce.number().optional(),
});

module.exports = { createRecordSchema, updateRecordSchema, querySchema, CATEGORIES };
