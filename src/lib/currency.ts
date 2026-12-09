import type { Locale } from "./i18n/config";

/** TL per 1 unit of each currency, set by the owner in the admin panel. Missing = not shown. */
export type Rates = { EUR?: number; USD?: number };
export const CURRENCIES = ["EUR", "USD"] as const;

const INTL: Record<Locale, string> = { tr: "tr-TR", en: "en-GB", de: "de-DE", ru: "ru-RU" };

/** Indicative converted amounts for a TL price, e.g. ["€32", "$35"]. Empty for Turkish visitors or without rates. */
export function approxAmounts(tl: number, rates: Rates, locale: Locale): string[] {
  if (locale === "tr") return [];
  const out: string[] = [];
  for (const code of CURRENCIES) {
    const rate = rates[code];
    if (!rate || rate <= 0) continue;
    out.push(
      new Intl.NumberFormat(INTL[locale], { style: "currency", currency: code, maximumFractionDigits: 0 }).format(
        Math.round(tl / rate),
      ),
    );
  }
  return out;
}
