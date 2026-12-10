import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { LOCALES, localePath } from "@/lib/i18n/config";
import { LEGAL_UPDATED } from "@/lib/legal";

const CONTENT_UPDATED = new Date("2026-12-07");
const LEGAL_UPDATED_DATE = new Date(LEGAL_UPDATED);

type RouteEntry = {
  path: string;
  lastModified: Date;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
};

const ROUTES: RouteEntry[] = [
  {
    path: "/",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/transfer",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/vehicles",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/prices",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/about",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/faq",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/contact",
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/legal/kvkk",
    lastModified: LEGAL_UPDATED_DATE,
    changeFrequency: "monthly",
    priority: 0.3,
  },
  {
    path: "/legal/privacy",
    lastModified: LEGAL_UPDATED_DATE,
    changeFrequency: "monthly",
    priority: 0.3,
  },
  {
    path: "/legal/cookies",
    lastModified: LEGAL_UPDATED_DATE,
    changeFrequency: "monthly",
    priority: 0.3,
  },
  {
    path: "/legal/terms",
    lastModified: LEGAL_UPDATED_DATE,
    changeFrequency: "monthly",
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap(({ path, lastModified, changeFrequency, priority }) =>
    LOCALES.map((locale) => ({
      url: `${siteConfig.siteUrl}${localePath(locale, path)}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [
            l,
            `${siteConfig.siteUrl}${localePath(l, path)}`,
          ]),
        ),
      },
    })),
  );
}
