import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { LOCALES, localePath } from "@/lib/i18n/config";

const PATHS = ["/", "/transfer", "/vehicles", "/prices", "/about", "/faq", "/contact", "/legal/kvkk", "/legal/privacy", "/legal/cookies", "/legal/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${siteConfig.siteUrl}${localePath(locale, path)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${siteConfig.siteUrl}${localePath(l, path)}`]),
        ),
      },
    })),
  );
}
