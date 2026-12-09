import { unstable_cache } from "next/cache";
import { CURRENCIES, type Currency, type Rates } from "./currency";
import { prisma } from "./db";

export const SETTINGS_TAG = "settings";

/**
 * Live exchange rates (free, no API key): TL per 1 unit of each currency, refreshed hourly.
 * Source: open.er-api.com (ExchangeRate-API). Returns {} if the service is unreachable.
 */
export async function fetchLiveRates(): Promise<Rates> {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/TRY", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return {};
    const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
    if (data.result !== "success" || !data.rates) return {};
    const rates: Rates = {};
    for (const code of CURRENCIES) {
      const perTl = data.rates[code]; // 1 TL = perTl units of the currency
      if (typeof perTl === "number" && perTl > 0) rates[code] = 1 / perTl;
    }
    return rates;
  } catch {
    return {};
  }
}

/** Rates the owner typed in the admin panel. They win over the live ones. */
export async function getManualRates(): Promise<Rates> {
  try {
    const rows = await prisma.setting.findMany({ where: { key: { in: CURRENCIES.map((c) => `rate_${c}`) } } });
    const rates: Rates = {};
    for (const r of rows) {
      const code = r.key.replace("rate_", "") as Currency;
      const v = Number(r.value);
      if (CURRENCIES.includes(code) && Number.isFinite(v) && v > 0) rates[code] = v;
    }
    return rates;
  } catch {
    return {};
  }
}

/** Rates used on the site: live, with the owner's manual values on top. Never throws. */
export const getRates = unstable_cache(
  async (): Promise<Rates> => {
    const [live, manual] = await Promise.all([fetchLiveRates(), getManualRates()]);
    return { ...live, ...manual };
  },
  ["rates-v2"],
  { tags: [SETTINGS_TAG], revalidate: 3600 },
);
