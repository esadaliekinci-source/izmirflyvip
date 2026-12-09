import { unstable_cache } from "next/cache";
import { prisma } from "./db";
import type { Rates } from "./currency";

export const SETTINGS_TAG = "settings";

/** Exchange rates for the converted prices. Never throws: without a database the site just shows TL. */
export const getRates = unstable_cache(
  async (): Promise<Rates> => {
    try {
      const rows = await prisma.setting.findMany({ where: { key: { in: ["rate_EUR", "rate_USD"] } } });
      const rates: Rates = {};
      for (const r of rows) {
        const v = Number(r.value);
        if (!Number.isFinite(v) || v <= 0) continue;
        if (r.key === "rate_EUR") rates.EUR = v;
        if (r.key === "rate_USD") rates.USD = v;
      }
      return rates;
    } catch {
      return {};
    }
  },
  ["rates"],
  { tags: [SETTINGS_TAG], revalidate: 600 },
);
