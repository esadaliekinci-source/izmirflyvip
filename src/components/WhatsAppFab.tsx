"use client";

import { Instagram, MessageCircle } from "lucide-react";
import { trackWhatsapp } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import { useI18n } from "./I18nProvider";

/** Floating contact bubbles (bottom right): Instagram page and WhatsApp chat. */
export default function WhatsAppFab({ label }: { label: string }) {
  const { locale } = useI18n();
  const base =
    "flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full text-white shadow-lg shadow-black/40 ring-1 ring-white/20 transition duration-300 hover:scale-110";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-2.5 pb-[env(safe-area-inset-bottom)] sm:bottom-5 sm:right-5 sm:gap-3">
      <a
        href={siteConfig.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={`${base} hidden sm:flex bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]`}
      >
        <Instagram className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        onClick={() => trackWhatsapp({ locale, source: "fab" })}
        className={`${base} bg-[#25D366] !text-[#0b1a12]`}
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </a>
    </div>
  );
}
