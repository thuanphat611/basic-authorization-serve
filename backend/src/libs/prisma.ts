import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma';

import { envConfig } from '../config/index.js';

const global = globalThis as {
  prisma?: PrismaClient;
};

const adapter = new PrismaPg({
  connectionString: envConfig.database.url,
});

const prisma =
  global.prisma ??
  new PrismaClient({
    adapter,
    log: envConfig.nodeEnv === 'development' ? ['query', 'warn', 'error'] : ['error'],
  });

if (envConfig.nodeEnv !== 'production') {
  global.prisma = prisma;
}

export default prisma;
