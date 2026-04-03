const prisma = require('../utils/prisma');
const ApiError = require('../utils/ApiError');
const { paginate } = require('../utils/pagination');

function buildFilters(query) {
  const where = { isDeleted: false };

  if (query.type) where.type = query.type;
  if (query.category) where.category = query.category;
  if (query.search) where.description = { contains: query.search };

  if (query.startDate || query.endDate) {
    where.date = {};
    if (query.startDate) where.date.gte = new Date(query.startDate);
    if (query.endDate) where.date.lte = new Date(query.endDate);
  }

  return where;
}

async function create(data, userId) {
  return prisma.financialRecord.create({
    data: {
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: new Date(data.date),
      description: data.description,
      userId,
    },
  });
}

async function getRecords(filters) {
  const { skip, take, meta } = paginate(filters.page, filters.limit);
  const where = buildFilters(filters);

  const [records, total] = await Promise.all([
    prisma.financialRecord.findMany({
      where,
      skip,
      take,
      orderBy: { date: 'desc' },
      include: { user: { select: { id: true, name: true, email: true } } },
    }),
    prisma.financialRecord.count({ where }),
  ]);

  return { records, meta: meta(total) };
}

async function getRecordById(id) {
  const record = await prisma.financialRecord.findFirst({
    where: { id, isDeleted: false },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!record) throw new ApiError(404, 'Record not found');
  return record;
}

async function updateRecord(id, data) {
  await getRecordById(id);
  const changes = { ...data };
  if (data.date) changes.date = new Date(data.date);
  return prisma.financialRecord.update({ where: { id }, data: changes });
}

async function deleteRecord(id) {
  await getRecordById(id);
  // soft delete — just flag it, don't actually remove the row
  // financial records should stay in the DB for history/audit purposes
  await prisma.financialRecord.update({ where: { id }, data: { isDeleted: true } });
}

module.exports = { create, getRecords, getRecordById, updateRecord, deleteRecord };
