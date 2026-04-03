export type Role = 'admin' | 'analyst' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type RecordType = 'income' | 'expense';

export type Category =
  | 'salary'
  | 'rent'
  | 'food'
  | 'utilities'
  | 'entertainment'
  | 'travel'
  | 'healthcare'
  | 'other';

export interface FinancialRecord {
  id: string;
  amount: number;
  type: RecordType;
  category: Category;
  date: string;
  description?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user?: { id: string; name: string; email: string };
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
}

export interface CategorySummaryItem {
  category: Category;
  type: RecordType;
  total: number;
}

export interface TrendItem {
  month: string;
  income: number;
  expense: number;
  net: number;
}

export interface RecordFilters {
  type?: RecordType | '';
  category?: Category | '';
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: { field: string; message: string }[];
}
