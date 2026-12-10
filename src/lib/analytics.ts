import type { Locale } from "@/lib/i18n/config";

type AnalyticsProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    vaq?: unknown[][];
    va?: (...args: unknown[]) => void;
  }
}

export function track(name: string, data: AnalyticsProps = {}): void {
  if (typeof window === "undefined") return;
  window.vaq = window.vaq || [];
  window.vaq.push(["event", { name, data }]);
}

export function trackQuote({
  locale,
  direction,
  vehicleCount,
}: {
  locale: Locale;
  direction: string;
  vehicleCount: number;
}): void {
  track("quote_requested", { locale, direction, vehicleCount });
}

export function trackVehicle({
  locale,
  vehicleId,
  priceBand,
}: {
  locale: Locale;
  vehicleId: string;
  priceBand?: string;
}): void {
  track("vehicle_selected", {
    locale,
    vehicleId,
    ...(priceBand ? { priceBand } : {}),
  });
}

export function trackBooking({
  locale,
  success,
  errorCode,
}: {
  locale: Locale;
  success: boolean;
  errorCode?: string;
}): void {
  track("booking_submitted", {
    locale,
    success,
    ...(errorCode ? { errorCode } : {}),
  });
}

export function trackWhatsapp({
  locale,
  source,
}: {
  locale: Locale;
  source: string;
}): void {
  track("whatsapp_click", { locale, source });
}
