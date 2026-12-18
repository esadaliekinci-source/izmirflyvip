"use client";

import { Check, ChevronDown, Coins } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { CURRENCY_OPTIONS, CURRENCY_SYMBOL, defaultCurrency } from "@/lib/currency";
import { useI18n } from "./I18nProvider";

/** Price currency button, next to the language button. The TL price stays the real one; the choice only changes the converted amount shown beside it. */
export default function CurrencySwitcher({ variant = "dropdown" }: { variant?: "dropdown" | "inline" }) {
  const { dict, locale, currency, setCurrency } = useI18n();
  const active = currency ?? defaultCurrency(locale);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDown(e: PointerEvent) {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  if (variant === "inline") {
    return (
      <div className="flex flex-wrap gap-2" role="group" aria-label={dict.currency.label}>
        {CURRENCY_OPTIONS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={c === active}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-sm transition",
              c === active ? "border-gold bg-gold/15 font-semibold text-gold" : "border-white/15 text-white/70 hover:bg-white/10",
            )}
          >
            {CURRENCY_SYMBOL[c]} {c}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          setOpen(false);
          (root.current?.querySelector("button") as HTMLButtonElement | null)?.focus();
        }
      }}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="currency-switcher-menu"
        aria-label={`${active}, ${dict.currency.label}`}
        className="flex h-10 items-center gap-2 rounded-xl border border-white/15 px-3 text-sm font-medium text-white/80 transition hover:bg-white/10"
      >
        <Coins className="h-4 w-4 text-gold" aria-hidden="true" />
        {active}
        <ChevronDown className={cn("h-3.5 w-3.5 transition", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <ul
          id="currency-switcher-menu"
          aria-label={dict.currency.label}
          className="absolute right-0 top-full z-50 mt-2 w-40 rounded-2xl border border-white/10 bg-navy-800/95 p-1.5 shadow-card backdrop-blur-xl"
        >
          {CURRENCY_OPTIONS.map((c) => (
            <li key={c}>
              <button
                type="button"
                aria-pressed={c === active}
                onClick={() => {
                  setCurrency(c);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm text-white/80 transition hover:bg-white/10"
              >
                <span>
                  {CURRENCY_SYMBOL[c]} {c}
                </span>
                {c === active && <Check className="h-4 w-4 text-gold" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
