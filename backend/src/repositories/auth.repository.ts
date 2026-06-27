import { prisma } from '../libs/index.js';

interface CreateUserParams {
  email: string;
  username: string;
  passwordHash: string;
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

const authRepository = {
  findUserByEmail,
  findUserByUsername,
  createUser,
};

export default authRepository;
