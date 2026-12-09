import type { Locale } from "./i18n/config";

export const CURRENCIES = ["EUR", "USD", "GBP", "RUB"] as const;
export type Currency = (typeof CURRENCIES)[number];

/** TL per 1 unit of each currency. Live from the internet, or typed by the owner in the admin panel. */
export type Rates = Partial<Record<Currency, number>>;

/** Which currencies each language shows next to the TL price (Turkish visitors see TL only). */
const SHOWN: Record<Locale, Currency[]> = {
  tr: [],
  en: ["USD", "EUR", "GBP"],
  de: ["EUR", "USD"],
  ru: ["RUB", "USD", "EUR"],
};

const INTL: Record<Locale, string> = { tr: "tr-TR", en: "en-GB", de: "de-DE", ru: "ru-RU" };

/** What the visitor picked in the currency button: a currency, "TRY" (TL only), or null = the language's default. */
export type CurrencyChoice = Currency | "TRY" | null;
export const CURRENCY_OPTIONS = ["TRY", "EUR", "USD", "GBP", "RUB"] as const;
export const CURRENCY_SYMBOL: Record<(typeof CURRENCY_OPTIONS)[number], string> = { TRY: "₺", EUR: "€", USD: "$", GBP: "£", RUB: "₽" };

/** The code shown on the button when nothing was picked yet. */
export function defaultCurrency(locale: Locale): (typeof CURRENCY_OPTIONS)[number] {
  return SHOWN[locale][0] ?? "TRY";
}

/** Indicative converted amounts for a TL price, e.g. ["$32", "€30"]. Empty for Turkish visitors or without rates. */
export function approxAmounts(tl: number, rates: Rates, locale: Locale, choice: CurrencyChoice = null): string[] {
  const out: string[] = [];
  if (choice === "TRY") return out;
  for (const code of choice ? [choice] : SHOWN[locale]) {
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
