const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const { users, records } = require('./seedData');

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();

  const seededUsers = [];
  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const createdUser = await prisma.user.create({
      data: { ...user, password: hashedPassword },
    });
    seededUsers.push(createdUser);
  }

  const admin = seededUsers.find((user) => user.role === 'admin');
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
