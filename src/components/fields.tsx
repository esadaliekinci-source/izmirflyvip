"use client";

import { CalendarDays, Clock, Minus, Plus, Users } from "lucide-react";
import { useId } from "react";
import { fmt } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function DateField({
  label,
  value,
  min,
  onChange,
}: TextFieldProps & { min?: string }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        <CalendarDays
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
          aria-hidden="true"
        />
        <input
          id={id}
          type="date"
          required
          min={min}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field min-w-0 pl-10 pr-2 sm:pl-11 sm:pr-4"
        />
      </div>
    </div>
  );
}

export function TimeField({ label, value, onChange }: TextFieldProps) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        <Clock
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
          aria-hidden="true"
        />
        <input
          id={id}
          type="time"
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field min-w-0 pl-10 pr-2 sm:pl-11 sm:pr-4"
        />
      </div>
    </div>
  );
}

export function PassengerStepper({
  label,
  value,
  onChange,
  warnAbove,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Shows a warning when the value is above this number (the largest vehicle). */
  warnAbove?: number;
}) {
  const { dict } = useI18n();
  const id = useId();
  const tooMany = warnAbove !== undefined && value > warnAbove;
  const step =
    "flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-gold hover:text-ink active:scale-95 disabled:opacity-40";

  return (
    <div className="min-w-0" role="group" aria-labelledby={`${id}-label`}>
      <span id={`${id}-label`} className="label">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-2xl border border-white/35 bg-white/[0.06] px-2 py-[7px]">
        <Users className="ml-2 h-4 w-4 text-gold" aria-hidden="true" />
        <span
          id={id}
          aria-labelledby={`${id}-label ${id}`}
          className="flex-1 text-center text-[15px] font-semibold tabular-nums"
          aria-live="polite"
        >
          {value}
        </span>
        <button
          type="button"
          className={step}
          aria-label={`${dict.panel.decrease}: ${label}`}
          disabled={value <= 1}
          onClick={() => onChange(Math.max(1, value - 1))}
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={step}
          aria-label={`${dict.panel.increase}: ${label}`}
          disabled={value >= 50}
          onClick={() => onChange(Math.min(50, value + 1))}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {tooMany && (
        <p role="alert" className="mt-2 text-xs text-amber-300">
          {fmt(dict.errors.too_many_passengers, { max: warnAbove })}
        </p>
      )}
    </div>
  );
}
