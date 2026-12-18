"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { cn } from "@/lib/cn";
import {
  LOCALES,
  LOCALE_LABELS,
  localePath,
  stripLocale,
} from "@/lib/i18n/config";
import { useI18n } from "./I18nProvider";

/** Pure helper mapping a navigation key to the next option index (wrapping). */
export function nextOptionIndex(
  current: number,
  length: number,
  key: "ArrowDown" | "ArrowUp" | "Home" | "End",
): number {
  if (length <= 0) return 0;
  switch (key) {
    case "ArrowDown":
      return (current + 1) % length;
    case "ArrowUp":
      return (current - 1 + length) % length;
    case "Home":
      return 0;
    case "End":
      return length - 1;
  }
}

export default function LanguageSwitcher({
  variant = "dropdown",
}: {
  variant?: "dropdown" | "inline";
}) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const base = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, LOCALES.indexOf(locale)),
  );
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (root.current && !root.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const moveFocus = useCallback((index: number) => {
    const next = ((index % LOCALES.length) + LOCALES.length) % LOCALES.length;
    setActiveIndex(next);
    options.current[next]?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const selected = Math.max(0, LOCALES.indexOf(locale));
    setActiveIndex(selected);
    options.current[selected]?.focus();
  }, [open, locale]);

  function closeAndRestoreFocus() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onMenuKeyDown(e: ReactKeyboardEvent<HTMLUListElement>) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveFocus(nextOptionIndex(activeIndex, LOCALES.length, "ArrowDown"));
        break;
      case "ArrowUp":
        e.preventDefault();
        moveFocus(nextOptionIndex(activeIndex, LOCALES.length, "ArrowUp"));
        break;
      case "Home":
        e.preventDefault();
        moveFocus(nextOptionIndex(activeIndex, LOCALES.length, "Home"));
        break;
      case "End":
        e.preventDefault();
        moveFocus(nextOptionIndex(activeIndex, LOCALES.length, "End"));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        options.current[activeIndex]?.click();
        break;
      case "Escape":
        e.preventDefault();
        closeAndRestoreFocus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  if (variant === "inline") {
    return (
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={dict.nav.language}
      >
        {LOCALES.map((l) => (
          <Link
            key={l}
            href={localePath(l, base)}
            hrefLang={l}
            prefetch={false}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-sm transition",
              l === locale
                ? "border-gold bg-gold/15 font-semibold text-gold"
                : "border-white/15 text-white/70 hover:bg-white/10",
            )}
          >
            <span lang={l}>{LOCALE_LABELS[l]}</span>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
          } else if (e.key === "Escape" && open) {
            e.preventDefault();
            setOpen(false);
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-switcher-menu"
        aria-label={`${locale.toUpperCase()}, ${dict.nav.language}`}
        className="flex h-10 items-center gap-2 rounded-xl border border-white/15 px-3 text-sm font-medium text-white/80 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <Globe className="h-4 w-4 text-gold" aria-hidden="true" />
        {locale.toUpperCase()}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul
          id="language-switcher-menu"
          role="listbox"
          aria-label={dict.nav.language}
          tabIndex={-1}
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 top-full z-50 mt-2 w-44 rounded-2xl border border-white/10 bg-navy-800/95 p-1.5 shadow-card backdrop-blur-xl"
        >
          {LOCALES.map((l, index) => (
            <li key={l} role="presentation">
              <Link
                ref={(node) => {
                  options.current[index] = node;
                }}
                href={localePath(l, base)}
                hrefLang={l}
                role="option"
                aria-selected={index === activeIndex}
                tabIndex={index === activeIndex ? 0 : -1}
                prefetch={false}
                onClick={() => {
                  setOpen(false);
                }}
                onFocus={() => setActiveIndex(index)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-white/80 outline-none transition hover:bg-white/10 focus-visible:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold",
                  index === activeIndex && "bg-white/5",
                )}
              >
                <span lang={l}>{LOCALE_LABELS[l]}</span>
                {l === locale && (
                  <Check className="h-4 w-4 text-gold" aria-hidden="true" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
