"use client";

import { countLabel } from "@/lib/plural";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { approxAmounts } from "@/lib/currency";
import { saveDraft } from "@/lib/draft";
import { localePath } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/pricing";
import { useI18n } from "./I18nProvider";

type Row = { id: string; name: string; prices: Record<string, number> };

/** Public price list: every area with the fixed TL price per vehicle (+ approximate EUR/USD). */
export default function PriceTable({
  vehicles,
  rows,
}: {
  vehicles: { id: string; name: string; capacity: number }[];
  rows: Row[];
}) {
  const { dict, locale, rates, currency } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const needle = q.trim().toLocaleLowerCase(locale);
  const shown = rows.filter((r) => !needle || r.name.toLocaleLowerCase(locale).includes(needle));

  function open(r: Row) {
    saveDraft({ direction: "from_airport", destination: { id: r.id, name: r.name }, quote: null, vehicleId: null, autoQuote: false });
    router.push(localePath(locale, "/transfer"));
  }

  return (
    <div>
      <label htmlFor="price-search" className="sr-only">{dict.prices.search}</label>
      <input
        id="price-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={dict.prices.search}
        className="field max-w-sm"
      />

      {/* Phones: one card per route (a 640px wide table forces sideways scrolling) */}
      <ul className="mt-6 space-y-3 md:hidden">
        {shown.map((r) => (
          <li key={r.id} className="card p-4">
            <button type="button" onClick={() => open(r)} className="flex w-full items-center justify-between gap-3 text-left">
              <span className="font-display text-lg font-semibold">{r.name}</span>
              <ArrowRight className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            </button>
            <dl className="mt-3 space-y-2 border-t border-white/10 pt-3 text-sm">
              {vehicles.map((v) => {
                const price = r.prices[v.id];
                const approx = price ? approxAmounts(price, rates, locale, currency) : [];
                return (
                  <div key={v.id} className="flex items-baseline justify-between gap-3">
                    <dt className="text-white/70">
                      {v.name} <span className="text-xs text-white/60">≤ {v.capacity}</span>
                    </dt>
                    <dd className="text-right">
                      {price ? (
                        <>
                          <span className="font-display text-lg font-semibold text-gold">{formatNumber(price, locale)} TL</span>
                          {approx.length > 0 && <span className="block text-xs text-white/50">≈ {approx.join(" · ")}</span>}
                        </>
                      ) : (
                        <span className="text-white/50">{dict.prices.ask}</span>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
        {shown.length === 0 && <li className="card p-6 text-center text-white/50">{dict.prices.empty}</li>}
      </ul>

      <div className="card mt-6 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wider text-white/50">
              <th className="p-4 font-semibold">{dict.prices.route}</th>
              {vehicles.map((v) => (
                <th key={v.id} className="p-4 font-semibold">
                  {v.name}
                  <span className="block text-[11px] font-normal normal-case text-white/60">
                    ≤ {countLabel(v.capacity, dict.vehicle.passengersCount, locale)}
                  </span>
                </th>
              ))}
              <th className="p-4" />
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-t border-white/10 transition hover:bg-white/[0.04]">
                <td className="p-4 font-medium">{r.name}</td>
                {vehicles.map((v) => {
                  const price = r.prices[v.id];
                  const approx = price ? approxAmounts(price, rates, locale, currency) : [];
                  return (
                    <td key={v.id} className="p-4">
                      {price ? (
                        <>
                          <span className="font-display text-lg font-semibold text-gold">{formatNumber(price, locale)} TL</span>
                          {approx.length > 0 && <span className="block text-xs text-white/50">≈ {approx.join(" · ")}</span>}
                        </>
                      ) : (
                        <span className="text-white/50">{dict.prices.ask}</span>
                      )}
                    </td>
                  );
                })}
                <td className="p-4 text-right">
                  <button
                    type="button"
                    onClick={() => open(r)}
                    aria-label={`${dict.home.routesCta}: ${r.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-gold transition hover:border-gold/50"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="p-6 text-center text-white/50">{dict.prices.empty}</p>}
      </div>

      <p className="mt-4 text-sm text-white/55">{dict.prices.note}</p>
      {locale !== "tr" && (
        <p className="mt-1 text-xs text-white/60">
          {dict.currency.note}{" "}
          <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-gold">
            Rates by Exchange Rate API
          </a>
        </p>
      )}

      <Link href={localePath(locale, "/transfer")} className="btn-gold mt-8 inline-flex">
        {dict.prices.cta}
      </Link>
    </div>
  );
}
