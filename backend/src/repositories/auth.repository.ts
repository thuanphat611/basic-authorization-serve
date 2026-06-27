import { prisma } from '@libs/index.js';

interface CreateUserParams {
  email: string;
  username: string;
  passwordHash: string;
}

interface SaveRefreshTokenParams {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  deviceName?: string;
  deviceOs?: string;
  browser?: string;
}

const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
};

const findUserByUsername = async (username: string) => {
  return prisma.user.findUnique({
    where: {
      username,
    },
  });
};

const createUser = async ({ email, username, passwordHash }: CreateUserParams) => {
  return prisma.user.create({
    data: {
      email,
      username,
      passwordHash,
    },
  });
};

const updateLastLogin = async (userId: string) => {
  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      lastLoginAt: new Date(),
    },
  });
};

const saveRefreshToken = async ({
  userId,
  tokenHash,
  expiresAt,
  deviceName,
  deviceOs,
  browser,
}: SaveRefreshTokenParams) => {
  const existing = await prisma.refreshToken.findFirst({
    where: {
      userId,
    },
  });

  if (existing) {
    return prisma.refreshToken.update({
      where: {
        id: existing.id,
      },
      data: {
        tokenHash,
        expiresAt,
        deviceName,
        deviceOs,
        browser,
        lastUsedAt: new Date(),
      },
    });
  }

  return prisma.refreshToken.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
      deviceName,
      deviceOs,
      browser,
    },
  });
};

const authRepository = {
  findUserByEmail,
  findUserByUsername,
  createUser,
  updateLastLogin,
  saveRefreshToken,
};

export default authRepository;
