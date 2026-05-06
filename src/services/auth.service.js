const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usersRepository = require('../repositories/users.repository');
const ApiError = require('../utils/ApiError');

async function register(input) {
  const existingUser = await usersRepository.findByEmail(input.email.toLowerCase());

  if (existingUser) {
    throw new ApiError(409, 'Bu email ile kayıtlı bir kullanıcı zaten var.');
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  return usersRepository.create({
    fullName: input.fullName.trim(),
    email: input.email.toLowerCase().trim(),
    passwordHash,
    role: 'user'
  });
}

async function login(input) {
  const user = await usersRepository.findByEmail(input.email.toLowerCase());

  if (!user) {
    throw new ApiError(401, 'Email veya şifre hatalı.');
  }

  const passwordMatch = await bcrypt.compare(input.password, user.password_hash);

  if (!passwordMatch) {
    throw new ApiError(401, 'Email veya şifre hatalı.');
  }

  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );

  return {
    accessToken: token,
    tokenType: 'Bearer',
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
    user: {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      role: user.role
    }
  };
}

async function getProfile(userId) {
  const user = await usersRepository.findById(userId);

  if (!user) {
    throw new ApiError(404, 'Kullanıcı bulunamadı.');
  }

  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at,
    updatedAt: user.updated_at
  };
}

module.exports = {
  register,
  login,
  getProfile
};
