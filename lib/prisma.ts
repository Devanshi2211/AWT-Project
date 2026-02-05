// Prisma Client Singleton
// Ensures only one instance of PrismaClient is created in development
// Note: For Prisma 7, ensure DATABASE_URL is set in .env and prisma.config.ts is configured

import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Prisma 7 reads DATABASE_URL from environment automatically when prisma.config.ts is used
// Ensure .env file exists with DATABASE_URL set
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
