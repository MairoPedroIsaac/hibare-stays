import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

// One client per server process. In development, Next.js reloads modules on every
// change, so the client is kept on globalThis to avoid opening new connections each time.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set. Add your Neon connection string to .env (see README).');
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

// After `prisma generate` (e.g. a new table), the cached client is from the old code and
// doesn't know the new tables, so it is replaced instead of reused.
const cached = globalForPrisma.prisma;
export const db = cached instanceof PrismaClient ? cached : createClient();
if (cached && cached !== db) void cached.$disconnect();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
