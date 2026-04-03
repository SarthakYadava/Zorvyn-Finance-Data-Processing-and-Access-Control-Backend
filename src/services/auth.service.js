const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma');
const config = require('../config');
const ApiError = require('../utils/ApiError');

async function register(data) {
  const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
  if (existingUser) {
    throw new ApiError(409, 'Email already in use');
  }

  const hashed = await bcrypt.hash(data.password, 10);
  const newUser = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
    },
    select: {
      id: true, name: true, email: true, role: true, isActive: true, createdAt: true,
    },
  });

  return newUser;
}

async function login(data) {
  const user = await prisma.user.findUnique({ where: { email: data.email } });

  // keeping the error message vague on purpose — don't want to hint
  // whether the email exists or the password is wrong
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }
  if (!user.isActive) {
    throw new ApiError(401, 'Account is deactivated');
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

  const { password, ...safeUser } = user;
  return { token, user: safeUser };
}

module.exports = { register, login };
