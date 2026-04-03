const prisma = require('../utils/prisma');

async function getSummary() {
  const [incomeResult, expenseResult] = await Promise.all([
    prisma.financialRecord.aggregate({
      where: { isDeleted: false, type: 'income' },
      _sum: { amount: true },
    }),
    prisma.financialRecord.aggregate({
      where: { isDeleted: false, type: 'expense' },
      _sum: { amount: true },
    }),
  ]);

  const totalIncome = incomeResult._sum.amount || 0;
  const totalExpenses = expenseResult._sum.amount || 0;

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
  };
}

async function getCategorySummary() {
  const rows = await prisma.financialRecord.groupBy({
    by: ['category', 'type'],
    where: { isDeleted: false },
    _sum: { amount: true },
    orderBy: { _sum: { amount: 'desc' } },
  });

  return rows.map((r) => ({
    category: r.category,
    type: r.type,
    total: r._sum.amount || 0,
  }));
}

async function getRecentTransactions(limit = 10) {
  return prisma.financialRecord.findMany({
    where: { isDeleted: false },
    orderBy: { date: 'desc' },
    take: limit,
    include: { user: { select: { id: true, name: true } } },
  });
}

async function getMonthlyTrends() {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

  // SQLite doesn't have DATE_TRUNC so had to use raw SQL with strftime
  // also Prisma stores dates as unix milliseconds in SQLite, so dividing by 1000
  // before passing to datetime() — took me a bit to figure this one out
  const cutoffMs = twelveMonthsAgo.getTime();

  const rows = await prisma.$queryRaw`
    SELECT
      strftime('%Y-%m', datetime(date/1000, 'unixepoch')) as month,
      CAST(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS REAL) as income,
      CAST(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS REAL) as expense
    FROM FinancialRecord
    WHERE isDeleted = 0
      AND date >= ${cutoffMs}
    GROUP BY month
    ORDER BY month ASC
  `;

  return rows.map((r) => ({
    month: r.month,
    income: Number(r.income) || 0,
    expense: Number(r.expense) || 0,
    net: (Number(r.income) || 0) - (Number(r.expense) || 0),
  }));
}

module.exports = { getSummary, getCategorySummary, getRecentTransactions, getMonthlyTrends };
