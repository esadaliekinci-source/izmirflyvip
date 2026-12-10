import type { Direction, QuoteVehicle } from "./types";
import { siteConfig } from "./config";
import {
  formatNumber as formatNumberLocale,
  formatPrice as formatPriceLocale,
} from "./format";
import type { Locale } from "./i18n/config";

/**
 * Fixed route pricing: every price is a row in the database (destination x vehicle), edited in /admin.
 * There is no calculation. The server looks the price up for quotes and again for bookings.
 */
export type VehicleInfo = {
  id: string;
  name: string;
  capacity: number;
  luggageCapacity: number;
  image: string;
};

export function evaluateVehicles(
  vehicles: VehicleInfo[],
  priceByVehicle: ReadonlyMap<string, number>,
  passengers: number,
): QuoteVehicle[] {
  return vehicles.map((v) => ({
    id: v.id,
    name: v.name,
    capacity: v.capacity,
    luggageCapacity: v.luggageCapacity,
    image: v.image,
    price: priceByVehicle.get(v.id) ?? null,
    available: passengers <= v.capacity,
  }));
}

/** Human-readable route labels for a direction. */
export function routeLabels(
  direction: Direction,
  destinationName: string,
): { from: string; to: string } {
  return direction === "from_airport"
    ? { from: siteConfig.airportName, to: destinationName }
    : { from: destinationName, to: siteConfig.airportName };
}

export const formatNumber = (n: number, locale: Locale = "tr") =>
  formatNumberLocale(n, locale);
export const formatPrice = (n: number, locale: Locale = "tr") =>
  formatPriceLocale(n, locale);
