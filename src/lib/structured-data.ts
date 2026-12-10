import { siteConfig } from "./config";
import { localePath, type Locale } from "./i18n/config";
import { getDictionary, type Dictionary } from "./i18n";

export type JsonLdNode = Record<string, unknown>;

const SCHEMA_CONTEXT = "https://schema.org";

const ORGANIZATION_ID = `${siteConfig.siteUrl}/#organization`;
const BUSINESS_ID = `${siteConfig.siteUrl}/#business`;
const SERVICE_ID = `${siteConfig.siteUrl}/#service`;
const WEBSITE_ID = `${siteConfig.siteUrl}/#website`;

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

function absoluteUrl(path: string): string {
  return `${siteConfig.siteUrl}${path}`;
}

function localizedHome(locale: Locale): string {
  return absoluteUrl(localePath(locale, "/"));
}

/** True when every required NAP value is present (no placeholders are published). */
export function hasCompleteNap(): boolean {
  const { streetAddress, locality, region, postalCode, country, mapsUrl, geo } =
    siteConfig;

  return (
    Boolean(streetAddress) &&
    Boolean(locality) &&
    Boolean(region) &&
    Boolean(postalCode) &&
    Boolean(country) &&
    Boolean(mapsUrl) &&
    Number.isFinite(geo.lat) &&
    Number.isFinite(geo.lng)
  );
}

/** Extracts opens/closes from values such as "Mo-Su 00:00-23:59". */
function openingHoursSpecification(): JsonLdNode {
  const match = /(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/.exec(
    siteConfig.openingHours,
  );
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...ALL_DAYS],
    opens: match?.[1] ?? "00:00",
    closes: match?.[2] ?? "23:59",
  };
}

export function organizationNode(locale: Locale): JsonLdNode {
  const sameAs = [
    siteConfig.instagramUrl,
    siteConfig.mapsUrl,
    siteConfig.gbpUrl,
  ]
    .map((value) => value.trim())
    .filter((value) => value.length > 0);

  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.brand,
    url: localizedHome(locale),
    logo: absoluteUrl("/icon.png"),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Business node carrying the NAP details. Returns `null` when configuration is
 * incomplete so the graph never publishes placeholder or fake values.
 */
export function localBusinessNode(locale: Locale): JsonLdNode | null {
  if (!hasCompleteNap()) return null;

  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: siteConfig.brand,
    url: localizedHome(locale),
    telephone: `+${siteConfig.whatsappNumber}`,
    email: siteConfig.email,
    image: absoluteUrl("/og.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.locality,
      addressRegion: siteConfig.region,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    openingHoursSpecification: [openingHoursSpecification()],
    areaServed: { "@type": "AdministrativeArea", name: siteConfig.region },
    provider: { "@id": ORGANIZATION_ID },
  };
}

export function serviceNode(
  locale: Locale,
  dict: Dictionary,
  providerId: string = BUSINESS_ID,
): JsonLdNode {
  return {
    "@type": "TaxiService",
    "@id": SERVICE_ID,
    name: `${siteConfig.brand} — ${siteConfig.airportName}`,
    description: dict.home.jsonLdDescription,
    provider: { "@id": providerId },
    areaServed: { "@type": "AdministrativeArea", name: siteConfig.region },
    ...(locale ? { inLanguage: locale } : {}),
  };
}

export function websiteNode(locale: Locale): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: localizedHome(locale),
    name: siteConfig.brand,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: locale,
  };
}

export function homeGraph(locale: Locale, dict: Dictionary): JsonLdNode {
  const organization = organizationNode(locale);
  const business = localBusinessNode(locale);
  const providerId = business ? BUSINESS_ID : ORGANIZATION_ID;
  const service = serviceNode(locale, dict, providerId);
  const website = websiteNode(locale);

  const graph: JsonLdNode[] = [organization];
  if (business) graph.push(business);
  graph.push(service, website);

  return { "@context": SCHEMA_CONTEXT, "@graph": graph };
}

export function breadcrumbNode(
  locale: Locale,
  path: string,
  title: string,
): JsonLdNode {
  const dict = getDictionary(locale);
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const items: JsonLdNode[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: dict.nav.home,
      item: localizedHome(locale),
    },
  ];

  if (normalized !== "/") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: title,
      item: absoluteUrl(localePath(locale, normalized)),
    });
  }

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function faqNode(dict: Dictionary, locale: Locale): JsonLdNode {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
