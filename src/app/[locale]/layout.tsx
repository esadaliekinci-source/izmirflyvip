import GoldRainBackground from "@/components/GoldRainBackground";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getRates } from "@/lib/settings";
import { I18nProvider } from "@/components/I18nProvider";
import WhatsAppFab from "@/components/WhatsAppFab";
import QuickEditHotkey from "@/components/QuickEditHotkey";
import VercelSpeedInsights from "@/components/VercelSpeedInsights";
import MotionProvider from "@/components/MotionProvider";
import { siteConfig } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { LOCALES } from "@/lib/i18n/config";
import { resolveLocale, type LocaleParams } from "@/lib/seo";
import "../globals.css";

const sans = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});
// Headings only: not preloaded, so it never competes with the hero image and body font.
// The browser fetches just the subset a page needs (unicode-range), e.g. Cyrillic only on /ru.
const display = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-display",
  display: "swap",
  preload: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// Static pages refresh every 5 minutes (and instantly when the owner saves rates) so converted prices stay current.
export const revalidate = 300;

export const viewport: Viewport = {
  themeColor: "#050403",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(
  _props: LocaleParams,
): Promise<Metadata> {
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    applicationName: siteConfig.brand,
    openGraph: {
      siteName: siteConfig.brand,
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 631 }],
    },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
    title: { default: siteConfig.brand, template: `%s | ${siteConfig.brand}` },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: LocaleParams["params"];
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const rates = await getRates();

  return (
    <html lang={locale} className={`${sans.variable} ${display.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          {dict.common.skip}
        </a>
        <GoldRainBackground />
        <div className="relative z-10">
          <I18nProvider locale={locale} dict={dict} rates={rates}>
            <MotionProvider>
              <Header />
              <main id="main">{children}</main>
              <Footer locale={locale} dict={dict} />
              <WhatsAppFab label={dict.contact.whatsapp} />
              <QuickEditHotkey />
            </MotionProvider>
          </I18nProvider>
          <VercelSpeedInsights />
        </div>
      </body>
    </html>
  );
}
