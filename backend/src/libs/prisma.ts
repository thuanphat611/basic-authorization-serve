import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';

import { envConfig } from '../config/index.js';

const globalForPrisma = globalThis as {
  prisma?: PrismaClient;
};

const adapter = new PrismaPg({
  connectionString: envConfig.database.url,
});

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: envConfig.nodeEnv === 'development' ? ['query', 'warn', 'error'] : ['error'],
  });

if (envConfig.nodeEnv !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
