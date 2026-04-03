'use client';

import { TopHeader } from '@/components/layout/TopHeader';
import { TransactionsTable } from '@/components/transactions/TransactionsTable';

export default function TransactionsPage() {
  return (
    <>
      <TopHeader title="Transactions" />
      <main className="flex-1 p-4 sm:p-6">
        <TransactionsTable />
      </main>
    </>
  );
}
