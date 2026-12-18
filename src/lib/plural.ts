import type { Locale } from "./i18n/config";

/** "5 пассажиров", "1 Passenger": picks the right plural form for the locale. */
export function countLabel(
  n: number,
  forms: Record<string, string>,
  locale: Locale,
): string {
  const category = new Intl.PluralRules(locale).select(n);
  return `${n} ${forms[category] ?? forms.other ?? ""}`.trim();
}
