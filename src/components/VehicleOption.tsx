"use client";

import { countLabel } from "@/lib/plural";
import { m } from "framer-motion";
import { Check, Luggage, MessageCircle, Users } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { trackWhatsapp } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { QuoteVehicle } from "@/lib/types";
import ApproxPrice from "./ApproxPrice";
import { useI18n } from "./I18nProvider";

// Code-split the decorative count-up animation out of the initial bundle.
const AnimatedNumber = dynamic(() => import("./AnimatedNumber"));

/** Selectable vehicle card with the live price (wizard step 3). */
export default function VehicleOption({
  vehicle,
  selected,
  onSelect,
  askHref,
}: {
  vehicle: QuoteVehicle;
  selected: boolean;
  onSelect: () => void;
  /** WhatsApp link used when this vehicle has no online price on the route. */
  askHref: string;
}) {
  const { dict, locale } = useI18n();
  const hasPrice = vehicle.price !== null;
  const available = vehicle.available;

  return (
    <m.div
      whileHover={available ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "card relative p-5 transition-colors duration-300",
        !available && "opacity-45 grayscale",
        selected && "border-gold/70 ring-1 ring-gold/40",
        available && !selected && "hover:border-gold/40",
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl bg-ink/40 sm:h-28 sm:w-56 sm:shrink-0">
          {vehicle.image.endsWith(".svg") ? (
            <img
              src={vehicle.image}
              alt={vehicle.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={vehicle.image}
              alt={vehicle.name}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, 224px"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            {vehicle.name}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2 text-sm text-white/75">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1">
              <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {countLabel(vehicle.capacity, dict.vehicle.passengersCount, locale)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1">
              <Luggage className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {countLabel(vehicle.luggageCapacity, dict.vehicle.luggageCount, locale)}
            </span>
          </div>
          {!available && (
            <p className="mt-3 text-xs text-amber-300">
              {dict.wizard.unavailable}
            </p>
          )}
        </div>

        <div className="sm:text-right">
          {hasPrice ? (
            <>
              <p className="label !mb-0">{dict.wizard.price}</p>
              <p className="font-display text-3xl font-semibold">
                <span className="gold-text">
                  <AnimatedNumber value={vehicle.price ?? 0} locale={locale} />
                </span>{" "}
                <span className="text-lg text-white/60">TL</span>
              </p>
              <ApproxPrice tl={vehicle.price ?? 0} />
              <button
                type="button"
                disabled={!available}
                onClick={onSelect}
                className="btn-gold mt-3 w-full sm:w-auto"
              >
                {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                {selected ? dict.wizard.selected : dict.wizard.selectVehicle}
              </button>
            </>
          ) : (
            <>
              <p className="max-w-[14rem] text-sm text-white/60 sm:ml-auto">
                {dict.wizard.priceOnRequest}
              </p>
              <a
                href={askHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsapp({ locale, source: "wizard" })}
                aria-disabled={!available}
                className={cn(
                  "btn-ghost mt-3 w-full sm:w-auto",
                  !available && "pointer-events-none",
                )}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {dict.wizard.askPrice}
              </a>
            </>
          )}
        </div>
      </div>
    </m.div>
  );
}
