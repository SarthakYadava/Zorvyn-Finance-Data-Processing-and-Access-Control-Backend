const prisma = require('../utils/prisma');
const ApiError = require('../utils/ApiError');
const { paginate } = require('../utils/pagination');

// fields to return for any user query — password is never included
const userFields = {
  id: true, name: true, email: true, role: true, isActive: true, createdAt: true, updatedAt: true,
};

async function getProfile(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: userFields });
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

async function getAllUsers(page, limit) {
  const { skip, take, meta } = paginate(page, limit);
  const [users, total] = await Promise.all([
    prisma.user.findMany({ skip, take, select: userFields, orderBy: { createdAt: 'desc' } }),
    prisma.user.count(),
  ]);
  return { users, meta: meta(total) };
}

async function getUserById(id) {
  const user = await prisma.user.findUnique({ where: { id }, select: userFields });
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

async function updateUser(id, data) {
  await getUserById(id);
  return prisma.user.update({ where: { id }, data, select: userFields });
}

async function deactivateUser(id, requestingUserId) {
  // prevent admins from locking themselves out
  if (id === requestingUserId) {
    throw new ApiError(400, 'Cannot deactivate your own account');
  }
  await getUserById(id);
  return prisma.user.update({ where: { id }, data: { isActive: false }, select: userFields });
}

module.exports = { getProfile, getAllUsers, getUserById, updateUser, deactivateUser };
