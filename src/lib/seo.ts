import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "./config";
import {
  DEFAULT_LOCALE,
  LOCALES,
  OG_LOCALES,
  isLocale,
  localePath,
  type Locale,
} from "./i18n/config";

export type LocaleParams = { params: Promise<{ locale: string }> };

/** Reads the locale from the route and 404s on anything unknown. */
export async function resolveLocale(
  params: LocaleParams["params"],
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

/** Title, description, canonical URL and hreflang alternates for one page. */
export function pageMetadata(
  locale: Locale,
  path: string,
  meta: { title: string; description: string },
  options: { absoluteTitle?: boolean; noindex?: boolean } = {},
): Metadata {
  const url = (l: Locale) => `${siteConfig.siteUrl}${localePath(l, path)}`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = url(l);
  languages["x-default"] = url(DEFAULT_LOCALE);

  const alternateLocale = LOCALES.filter((l) => l !== locale).map(
    (l) => OG_LOCALES[l],
  );

  return {
    title: options.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: url(locale), languages },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: url(locale),
      siteName: siteConfig.brand,
      locale: OG_LOCALES[locale],
      alternateLocale,
      type: "website",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 631,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og.jpg"],
    },
    robots: options.noindex ? { index: false, follow: false } : undefined,
  };
}
