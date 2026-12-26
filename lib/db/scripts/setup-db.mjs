#!/usr/bin/env node
/**
 * Initialize a fresh Neon (or any Postgres) database for TESLA MAMBA ROBOT.
 *
 * Runs migrations 0000-0006 in order. Every migration is idempotent
 * (CREATE TABLE/INDEX IF NOT EXISTS, ON CONFLICT DO NOTHING), so re-running
 * is safe and never drops data. There is deliberately NO HTTP setup
 * endpoint: run this once from a trusted shell (Codespace/local) with the
 * Neon connection string in DATABASE_URL, e.g.
 *
 *   DATABASE_URL='postgres://...-pooler.../neondb?sslmode=require' pnpm run db:setup
 *
 * Use the pooled ("-pooler") Neon URL, same as production.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const MIGRATIONS = [
  "0000_base_schema.sql",
  "0001_mamba_robot.sql",
  "0002_mamba_packages_seed.sql",
  "0003_portfolios_dedupe.sql",
  "0004_client_withdrawal_codes.sql",
  "0005_mamba_robot_v2.sql",
  "0006_withdrawal_client_codes.sql",
  "0007_daily_trade_limits.sql",
];

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set. Set it to the Neon pooled connection string and re-run.");
  process.exit(1);
}
try {
  const url = new URL(connectionString);
  console.log(`Target database host: ${url.hostname} (database: ${url.pathname.slice(1)})`);
} catch {
  console.error("DATABASE_URL is not a valid URL.");
  process.exit(1);
}

const migrationsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../migrations");
const client = new pg.Client({ connectionString, connectionTimeoutMillis: 15_000 });
await client.connect();
try {
  // Serialize concurrent setup runs.
  await client.query("SELECT pg_advisory_lock(727272)");
  for (const name of MIGRATIONS) {
    const sql = await readFile(path.join(migrationsDir, name), "utf8");
    process.stdout.write(`Applying ${name} ... `);
    await client.query(sql);
    console.log("ok");
  }
  const tables = await client.query(
    "SELECT count(*)::int AS n FROM information_schema.tables WHERE table_schema = 'public'",
  );
  const packages = await client.query("SELECT count(*)::int AS n FROM mamba_packages");
  console.log(`Done. Public tables: ${tables.rows[0].n}. Mamba packages seeded: ${packages.rows[0].n}.`);
} finally {
  await client.query("SELECT pg_advisory_unlock(727272)").catch(() => {});
  await client.end();
}
