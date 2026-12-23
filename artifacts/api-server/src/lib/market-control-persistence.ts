import crypto from "node:crypto";
import { db } from "@workspace/db";
import * as schema from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { logger } from "./logger";
import {
  setMarketControl,
  setSmartTrendPersistence,
  type MarketControl,
  type MarketDirection,
} from "../market-stream";

/** Persist smart-trend completions and restore saved controls on boot. */
export function initMarketControlPersistence() {
  setSmartTrendPersistence(async (control: MarketControl) => {
    const key = `synthetic_market_${control.symbol}${control.userId ? `_${control.userId}` : ""}`;
    const value = JSON.stringify({
      symbol: control.symbol,
      direction: control.direction,
      volatility: control.volatility,
      tickIntervalMs: control.tickIntervalMs,
      targetPrice: control.targetPrice ?? null,
      updatedAt: control.updatedAt,
      ...(control.userId ? { userId: control.userId } : {}),
      durationMinutes: control.durationMinutes ?? null,
      expiresAt: control.expiresAt ?? null,
    });
    const existing = (await db.select().from(schema.adminSettings)
      .where(eq(schema.adminSettings.key, key)).limit(1))[0];
    if (existing) {
      await db.update(schema.adminSettings).set({ value }).where(eq(schema.adminSettings.id, existing.id));
    } else {
      await db.insert(schema.adminSettings).values({ id: crypto.randomUUID(), key, value });
    }
  });
}

export async function restoreMarketControls() {
  try {
    const settings = await db.select().from(schema.adminSettings);
    for (const setting of settings) {
      if (!setting.key?.startsWith("synthetic_market_") || !setting.value) continue;
      try {
        const saved = JSON.parse(setting.value) as { symbol: string; direction: MarketDirection; volatility: number; tickIntervalMs: number; targetPrice?: number | null; userId?: string; durationMinutes?: number | null; expiresAt?: string | null };
        setMarketControl(saved);
      } catch (err) {
        logger.warn({ err, key: setting.key }, "Ignoring invalid saved market control");
      }
    }
  } catch (err) {
    logger.error({ err }, "Unable to restore saved market controls; readiness will remain database-driven");
  }
}
