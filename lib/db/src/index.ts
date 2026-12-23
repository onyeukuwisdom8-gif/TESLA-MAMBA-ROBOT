import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

// Serverless (Vercel) functions are short-lived and many instances can run at
// once, so cap the pool hard there and rely on Neon's pooled connection
// string (the "-pooler" host) to multiplex. Long-lived servers keep a
// normal pool. Override with DATABASE_POOL_MAX if needed.
const isServerless = Boolean(process.env.VERCEL);
const configuredMax = Number(process.env.DATABASE_POOL_MAX);
const max = Number.isFinite(configuredMax) && configuredMax > 0
  ? Math.min(configuredMax, 20)
  : isServerless ? 2 : 10;

if (!process.env.DATABASE_URL) {
  // Do not throw at import time: the serverless function must still load so
  // /api/health can answer and misconfiguration shows as 503s, not a crash.
  console.error("DATABASE_URL is not set; database routes will fail until it is configured.");
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max,
  idleTimeoutMillis: isServerless ? 10_000 : 30_000,
  connectionTimeoutMillis: 10_000,
  allowExitOnIdle: isServerless,
});
pool.on("error", (error) => {
  console.error("Unexpected database pool error", error);
});
export const db = drizzle(pool, { schema });

export * from "./schema";
