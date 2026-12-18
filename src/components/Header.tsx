"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/config";
import { localePath, stripLocale } from "@/lib/i18n/config";
import { useI18n } from "./I18nProvider";
import CurrencySwitcher from "./CurrencySwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

const LINKS = [
  { href: "/", key: "home" },
  { href: "/transfer", key: "transfer" },
  { href: "/vehicles", key: "vehicles" },
  { href: "/prices", key: "prices" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header() {
  const { dict, locale } = useI18n();
  const pathname = usePathname();
  const current = stripLocale(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-ink/95 lg:bg-ink/80 lg:backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link href={localePath(locale, "/")} aria-label={siteConfig.brand}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={localePath(locale, l.href)}
              aria-current={current === l.href ? "page" : undefined}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-medium transition",
                current === l.href
                  ? "text-gold"
                  : "text-white/70 hover:text-white",
              )}
            >
              {dict.nav[l.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <CurrencySwitcher />
            <LanguageSwitcher />
          </div>
          <Link
            href={localePath(locale, "/account")}
            aria-label={dict.nav.account}
            title={dict.nav.account}
            className="hidden h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white/80 transition hover:border-gold/50 hover:text-gold lg:flex"
          >
            <User className="h-5 w-5" />
          </Link>
          <Link href={localePath(locale, "/transfer")} className="btn-gold hidden !px-5 !py-2.5 lg:inline-flex">
            {dict.nav.book}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 lg:hidden"
            aria-label={dict.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <nav
              className="container-x flex max-h-[calc(100svh-4rem)] flex-col gap-1 overflow-y-auto overscroll-contain pb-6 pt-2"
              aria-label="Mobile"
            >
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={localePath(locale, l.href)}
                  aria-current={current === l.href ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition",
                    current === l.href
                      ? "bg-white/10 text-gold"
                      : "text-white/80 hover:bg-white/5",
                  )}
                >
                  {dict.nav[l.key]}
                </Link>
              ))}
              <Link href={localePath(locale, "/account")} className="rounded-xl px-4 py-3 text-base font-medium text-white/80 hover:bg-white/5">
                {dict.nav.account}
              </Link>
              <div className="mt-4 space-y-3">
                <LanguageSwitcher variant="inline" />
                <CurrencySwitcher variant="inline" />
              </div>
              <Link
                href={localePath(locale, "/transfer")}
                className="btn-gold mt-5"
              >
                {dict.nav.book}
              </Link>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
