const bcrypt = require('bcryptjs');
const prisma = require('../utils/prisma');
const { users, records } = require('../../prisma/seedData');

async function resetDemoData() {
  return prisma.$transaction(async (tx) => {
    await tx.financialRecord.deleteMany();
    await tx.user.deleteMany();

    const seededUsers = [];
    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      const createdUser = await tx.user.create({
        data: { ...user, password: hashedPassword },
      });
      seededUsers.push(createdUser);
    }

    const admin = seededUsers.find((user) => user.role === 'admin');
    for (const record of records) {
      await tx.financialRecord.create({
        data: {
          ...record,
          date: new Date(record.date),
          userId: admin.id,
        },
      });
    }

    return {
      users: seededUsers.length,
      records: records.length,
      requiresRelogin: true,
    };
  });
}

module.exports = { resetDemoData };
