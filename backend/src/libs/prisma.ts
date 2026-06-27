import { PrismaClient } from '@prisma/client/extension';

import { envConfig } from '../config/index.js';

const global = globalThis as {
  prisma?: PrismaClient;
};

const prisma =
  global.prisma ??
  new PrismaClient({
    log: envConfig.nodeEnv === 'development' ? ['query', 'warn', 'error'] : ['error'],
  });

if (envConfig.nodeEnv !== 'production') {
  global.prisma = prisma;
}

export default prisma;
