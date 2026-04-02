const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const passwordAdmin = await bcrypt.hash('admin123', 10);
  const passwordAnalyst = await bcrypt.hash('analyst123', 10);
  const passwordViewer = await bcrypt.hash('viewer123', 10);

  const admin = await prisma.user.create({
    data: { name: 'Admin User', email: 'admin@example.com', password: passwordAdmin, role: 'admin' },
  });
  await prisma.user.create({
    data: { name: 'Analyst User', email: 'analyst@example.com', password: passwordAnalyst, role: 'analyst' },
  });
  await prisma.user.create({
    data: { name: 'Viewer User', email: 'viewer@example.com', password: passwordViewer, role: 'viewer' },
  });

  // Create financial records
  const records = [
    { amount: 50000, type: 'income',  category: 'salary',        date: '2026-01-01', description: 'January salary' },
    { amount: 50000, type: 'income',  category: 'salary',        date: '2026-02-01', description: 'February salary' },
    { amount: 50000, type: 'income',  category: 'salary',        date: '2026-03-01', description: 'March salary' },
    { amount: 15000, type: 'income',  category: 'other',         date: '2026-02-15', description: 'Freelance project' },
    { amount: 15000, type: 'expense', category: 'rent',          date: '2026-01-05', description: 'January rent' },
    { amount: 15000, type: 'expense', category: 'rent',          date: '2026-02-05', description: 'February rent' },
    { amount: 15000, type: 'expense', category: 'rent',          date: '2026-03-05', description: 'March rent' },
    { amount: 1200,  type: 'expense', category: 'food',          date: '2026-01-10', description: 'Groceries' },
    { amount: 800,   type: 'expense', category: 'food',          date: '2026-01-22', description: 'Restaurant dinner' },
    { amount: 1500,  type: 'expense', category: 'food',          date: '2026-02-08', description: 'Weekly groceries' },
    { amount: 2000,  type: 'expense', category: 'food',          date: '2026-02-20', description: 'Birthday dinner' },
    { amount: 900,   type: 'expense', category: 'food',          date: '2026-03-12', description: 'Groceries' },
    { amount: 3500,  type: 'expense', category: 'utilities',     date: '2026-01-15', description: 'Electricity and internet' },
    { amount: 4000,  type: 'expense', category: 'utilities',     date: '2026-02-15', description: 'Electricity and internet' },
    { amount: 3800,  type: 'expense', category: 'utilities',     date: '2026-03-15', description: 'Electricity and internet' },
    { amount: 1500,  type: 'expense', category: 'entertainment', date: '2026-01-20', description: 'Movie and gaming' },
    { amount: 2500,  type: 'expense', category: 'entertainment', date: '2026-03-08', description: 'Concert tickets' },
    { amount: 8000,  type: 'expense', category: 'travel',        date: '2026-02-25', description: 'Weekend trip' },
    { amount: 5000,  type: 'expense', category: 'travel',        date: '2026-03-20', description: 'Day trip' },
    { amount: 2500,  type: 'expense', category: 'healthcare',    date: '2026-01-30', description: 'Doctor visit and medicines' },
  ];

  for (const record of records) {
    await prisma.financialRecord.create({
      data: { ...record, date: new Date(record.date), userId: admin.id },
    });
  }

  console.log('Seed complete: 3 users and 20 financial records created.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
