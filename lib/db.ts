import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is missing.");
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pool: Pool | undefined;
};

const pool =
  globalForPrisma.pool ??
  new Pool({
    connectionString,
    // Vercel Prisma Postgres can cold-start; give it plenty of time.
    connectionTimeoutMillis: 20_000,
    // Keep idle connections alive for up to 10 s — matching Prisma Postgres
    // idle timeout on the cloud side to avoid "connection terminated" errors.
    idleTimeoutMillis: 10_000,
    // Serverless: a small pool is sufficient and avoids exhausting cloud limits.
    max: 5,
  });

// Surface pool-level errors in the console instead of crashing silently.
if (!globalForPrisma.pool) {
  pool.on("error", (err) => {
    console.error("[pg pool] unexpected error:", err);
  });
}

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.pool = pool;
}
