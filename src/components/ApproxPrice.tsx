"use client";

import { approxAmounts } from "@/lib/currency";
import { useI18n } from "./I18nProvider";

/** Indicative converted price (EUR / USD) shown under the TL price for non-Turkish visitors. */
export default function ApproxPrice({ tl, className }: { tl: number; className?: string }) {
  const { locale, rates, dict, currency } = useI18n();
  const amounts = approxAmounts(tl, rates, locale, currency);
  if (amounts.length === 0) return null;
  return (
    <p className={className ?? "mt-1 text-sm text-white/60"} title={dict.currency.note}>
      ≈ {amounts.join(" · ")}
    </p>
  );
}
