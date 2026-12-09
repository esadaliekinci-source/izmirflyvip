"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import { CURRENCY_OPTIONS, type CurrencyChoice, type Rates } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";

type Value = {
  locale: Locale;
  dict: Dictionary;
  rates: Rates;
  currency: CurrencyChoice;
  setCurrency: (c: CurrencyChoice) => void;
};

const STORAGE_KEY = "mvt_currency";

const I18nContext = createContext<Value | null>(null);

export function I18nProvider({
  locale,
  dict,
  rates = {},
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  rates?: Rates;
  children: ReactNode;
}) {
  const [currency, setCurrencyState] = useState<CurrencyChoice>(null);

  // remembered per browser; storage may be blocked, so every access is guarded
  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v && (CURRENCY_OPTIONS as readonly string[]).includes(v)) setCurrencyState(v as CurrencyChoice);
    } catch {}
  }, []);

  function setCurrency(c: CurrencyChoice) {
    setCurrencyState(c);
    try {
      if (c) localStorage.setItem(STORAGE_KEY, c);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  return <I18nContext.Provider value={{ locale, dict, rates, currency, setCurrency }}>{children}</I18nContext.Provider>;
}

export function useI18n(): Value {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
