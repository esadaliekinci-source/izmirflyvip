import type { Locale } from "./i18n/config";

/** ISO "YYYY-MM-DD" -> locale-aware date, preserving UTC. Invalid input is returned unchanged. */
export function formatDate(date: string, locale: Locale = "tr"): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function formatNumber(n: number, locale: Locale = "tr"): string {
  return new Intl.NumberFormat(locale).format(n);
}

/** Prices are always Turkish Lira (TRY), rounded to whole lira. */
export function formatPrice(amount: number, locale: Locale = "tr"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}
