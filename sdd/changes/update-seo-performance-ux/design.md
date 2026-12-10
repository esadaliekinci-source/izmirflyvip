# Design — Update SEO, Performance, UX, Localization and Quality

## 1. Document Overview

| Version | Date       | Author    | Change                                                       | Reviewer |
| ------- | ---------- | --------- | ------------------------------------------------------------ | -------- |
| v1.0    | 2026-12-09 | CodeAgent | Initial design based on repository analysis and user answers | Pending  |

**Inputs**

- Repository analysis (see `sdd/project.md`).
- User decisions: all three areas, phased; Vercel + Supabase; Google Business Profile/reviews available; Vercel Analytics + Speed Insights; moderate risk (deps + safe refactors); full localization.
- Business NAP (provided by user):

| Field             | Value                                                            | Confidence                                                                                                                    |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Name              | `İzmir Fly Vip Transfer`                                         | High                                                                                                                          |
| Street + no.      | `Mustafa Kemal Mahallesi 697/14 Sokak A Blok No:5, İçkapı No:14` | High                                                                                                                          |
| Locality / region | `Buca` / `İzmir`                                                 | High                                                                                                                          |
| Postal code       | `35390`                                                          | High                                                                                                                          |
| Country           | `TR`                                                             | High                                                                                                                          |
| Phone             | `+90 552 879 81 99` (`+905528798199`)                            | High                                                                                                                          |
| WhatsApp          | `905528798199`                                                   | High (confirmed by user; `.env.example` must be corrected from `90512348199`)                                                 |
| Geo               | `38.36234436177994, 27.14851680879122`                           | High                                                                                                                          |
| Hours             | 24 hours, every day                                              | High                                                                                                                          |
| Maps link         | `https://maps.app.goo.gl/Yh8Gm8QgtfFDQJ1YA`                      | Medium — use the short link now with an env override for the canonical `/maps/place/...` URL from the Google Business Profile |
| Plus code         | `946X+VC Buca, İzmir`                                            | High                                                                                                                          |

## 2. Requirements Analysis

### 2.1 Background

The product is a live, conversion-driven booking site. Organic search drives qualified traffic; page speed and mobile usability directly affect both ranking and booking conversion. The implementation is solid but several high-leverage improvements are missing (see `proposal.md`).

### 2.2 Goals

| Dimension    | Goal                                            | Measure                                                                                     |
| ------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Business     | More qualified booking requests                 | `booking_submitted` and WhatsApp click trend (Vercel Analytics)                             |
| SEO          | Complete, accurate structured data and metadata | Rich Results Test passes for Organization/LocalBusiness/Breadcrumb/FAQ; zero missing `<h1>` |
| Performance  | Meet Core Web Vitals "good" on mobile           | p75 LCP < 2.5s, CLS < 0.1, INP < 200ms                                                      |
| UX/A11y      | WCAG 2.1 AA on interactive surfaces             | Keyboard-only booking + language switch; contrast AA                                        |
| Localization | No untranslated business surface                | de/ru legal available, locale-aware dates/prices, no hardcoded tr strings                   |
| Quality      | Prevent regressions                             | `typecheck`, `lint`, `test`, `build` green in CI                                            |

### 2.3 Scope

**Included**

- SEO structured data, metadata, headings, sitemap/robots, manifest.
- `next/image` migration, JS reduction, ISR, background cost, fonts untouched.
- Modal focus management, language switcher keyboard support, icon semantics, contrast, form error ARIA.
- Locale-aware formatting, WhatsApp/contact string centralization, de/ru legal documents + notice, NAP consistency.
- Vercel Analytics + Speed Insights + funnel events.
- ESLint, tests, CI, shared validation.

**Excluded**

- No pricing model change, no database schema change, no new business features.
- No redesign of the visual language.
- No automatic machine translation of legal texts without native review (translations are drafted and marked for review).
- No PII analytics.

### 2.4 Business Rules

| ID   | Rule                                                                                               | Timing         | On violation                            | Priority |
| ---- | -------------------------------------------------------------------------------------------------- | -------------- | --------------------------------------- | -------- |
| BR-1 | Structured data MUST reflect real NAP only                                                         | Build/render   | Omit business node if config incomplete | P0       |
| BR-2 | No `AggregateRating` until review data is verified eligible under Google policy (deferred by user) | Implementation | Do not emit rating                      | P0       |
| BR-7 | `priceRange` is deferred and MUST NOT be emitted until a real value is chosen                      | Implementation | Omit property                           | P1       |
| BR-3 | Analytics MUST NOT receive PII                                                                     | Every event    | Strip/reject field                      | P0       |
| BR-4 | Prices remain server-authoritative                                                                 | Always         | No change                               | P0       |
| BR-5 | Booking page stays `noindex`                                                                       | Always         | Keep metadata robots                    | P1       |
| BR-6 | Legal translation carries a "prevailing language" notice                                           | Render         | Show notice                             | P1       |

### 2.5 Non-Functional Requirements

| Category        | Requirement                            | Acceptance                           |
| --------------- | -------------------------------------- | ------------------------------------ |
| Performance     | Static delivery + optimized images     | LCP < 2.5s p75 mobile                |
| Reliability     | Admin edits invalidate content         | Edit visible on next request         |
| Security        | No new client secrets; CSP unchanged   | `next build` and headers check       |
| Maintainability | One source of truth for NAP/formatting | Only `config.ts`/helpers hold values |
| Compatibility   | All four locales render                | No hydration errors; `tsc` clean     |

## 3. Technical Solution

### 3.1 Decisions

| Decision                       | Choice                                                                                          | Alternatives considered           | Rationale                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------ |
| Structured data implementation | New `src/lib/structured-data.ts` pure builders + a `<JsonLd data={...}/>` server component      | Inline objects per page           | Reuse, testability, type safety, single @id graph                                    |
| Business schema type           | `LocalBusiness` with `@id` + nested/`Service` + `TaxiService` for the service                   | One monolithic `TaxiService`      | `TaxiService` is a `Service` (no address); `LocalBusiness` carries NAP               |
| Reviews / priceRange           | Omit `AggregateRating`; defer `priceRange`                                                      | Emit rating + `₺₺` now            | User decision; avoids Google policy risk                                             |
| Social images                  | Static `/og.jpg` default merged into every page; per-page override optional                     | Dynamic `ImageResponse` per route | Dynamic OG adds edge runtime + build complexity; static is enough and fast           |
| Image strategy                 | `next/image` for raster; inline/plain `<img>` with dimensions for local SVG art                 | All through `next/image`          | Next does not optimize SVG; inline SVG preserves styling and avoids optimizer config |
| JS reduction                   | Replace `template.tsx` motion wrapper with CSS keyframe transition; lazy-load decorative motion | Remove Framer Motion entirely     | CSS handles the global fade cheaply; interactive components keep Framer              |
| Rendering                      | ISR (`export const revalidate = 300`) on public pages; keep `unstable_cache` + `revalidateTag`  | Keep `force-dynamic`              | Static HTML + CDN, admin edits still invalidate                                      |
| Locale formatting              | `Intl.*` with explicit locale and `TRY`; keep ISO storage                                       | Manual string ops                 | Correct, zero-dependency, testable                                                   |
| Legal de/ru                    | Author localized docs with a localized "prevailing language" notice, flagged for native review  | Keep English fallback             | User requested full localization; notice handles legal risk                          |
| Analytics                      | `@vercel/analytics` + `@vercel/speed-insights`                                                  | GA4 / Plausible                   | Cookieless, first-party, zero consent banner, native CWV                             |
| Testing                        | `node:test` for pure libs; Vitest + Testing Library + jsdom for components                      | Jest + RTL / Playwright only      | Minimal new tooling; component a11y needs DOM                                        |
| CI                             | GitHub Actions with Postgres service container                                                  | Vercel-only checks                | `next build` needs DB at build time for static pages                                 |

### 3.2 Risks and Trade-offs

| Risk                                               | Impact                          | Mitigation                                                                                         |
| -------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Static generation needs DB at build time           | CI/build failure without DB     | CI Postgres service + `prisma migrate deploy` + seed; document Vercel envs                         |
| `revalidateTag` + `unstable_cache` behavior on ISR | Stale admin edits               | Verify in preview; fall back to `revalidatePath` on admin mutations if needed                      |
| SVG + `next/image` optimizer                       | 400 responses / broken icons    | Keep vehicle SVGs inline or as plain `<img>` with width/height                                     |
| Legal translations inaccurate                      | Legal exposure                  | Localized disclaimer; keep tr/en as binding; native + legal review checklist                       |
| Google Maps short link                             | Broken `sameAs` later           | Store canonical place URL in env; documentation to update                                          |
| `AggregateRating` misuse                           | Google manual action            | Do not emit until eligibility verified (BR-2)                                                      |
| Moving off `force-dynamic`                         | Stale content window up to 300s | 300s TTL + tag invalidation; acceptable for route/pricing content                                  |
| Full dictionary serialized to client               | RSC payload size                | Measure; only optimize if the bundle report shows material impact (out of phase 2 scope otherwise) |
| Removing Framer from template changes animation    | Visual regression               | Match timing/easing with CSS (`EASE` token); visual check                                          |

### 3.3 Technology Selection

| Category       | Choice                                            | Reason                  | Usage                         |
| -------------- | ------------------------------------------------- | ----------------------- | ----------------------------- |
| Framework      | Next.js 15 App Router (existing)                  | Already in use          | Routing, metadata, ISR, image |
| Language       | TypeScript strict (existing)                      | Type safety             | All new code                  |
| Styling        | Tailwind 3.4 (existing)                           | Existing design system  | Contrast/spacing fixes        |
| Animation      | Framer Motion (existing, reduced)                 | Existing                | Keep interactive only         |
| Analytics      | `@vercel/analytics` (new)                         | First-party, cookieless | Pageviews + funnel events     |
| CWV            | `@vercel/speed-insights` (new)                    | Real-user CWV           | Per-route vitals              |
| Lint           | `eslint` + `eslint-config-next` (new)             | Next-native             | CI lint                       |
| Test           | `node:test` + `tsx` (existing)                    | Zero new runtime        | Lib tests                     |
| Component test | `vitest`, `@testing-library/react`, `jsdom` (new) | DOM a11y tests          | Modal/switcher                |
| Validation     | `zod` (existing)                                  | Shared schema           | Client + server               |

### 3.4 Architecture

```mermaid
flowchart TB
  subgraph Build["Build / CI"]
    CI[GitHub Actions] --> PG[(Postgres service)]
    CI --> TC[typecheck]
    CI --> LINT[lint]
    CI --> TEST[unit + component tests]
    CI --> BUILD[next build]
  end

  subgraph Request["Request (Vercel)"]
    CDN[CDN / ISR cache] --> RSC[Server Components]
    RSC --> CACHE[unstable_cache + tags]
    CACHE --> DB[(Supabase Postgres)]
    RSC --> IMG[next/image optimizer]
    RSC --> JSONLD[structured-data.ts]
  end

  subgraph Client["Client bundle"]
    LAYOUT[Locale layout\nAnalytics + SpeedInsights]
    CSS[CSS page transition]
    LAZY[Lazy decorative motion]
    WIZ[Booking wizard]
  end

  RSC --> LAYOUT
  LAYOUT --> CSS
  LAYOUT --> LAZY
  LAYOUT --> WIZ
  ADMIN[Admin mutation] -->|revalidateTag| CACHE
  ADMIN -->|revalidateTag| CDN
```

### 3.5 Module Division

| Module                                                           | Responsibility                                                                           | Depends on                            | Interface                                            |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| `src/lib/structured-data.ts` (new)                               | Build Organization/LocalBusiness/Service/Breadcrumb/FAQ nodes from `siteConfig` + locale | `config.ts`, `i18n/config.ts`, `i18n` | Pure functions returning `JsonLdNode`                |
| `src/components/JsonLd.tsx` (new)                                | Render a JSON-LD `<script>` safely                                                       | React                                 | Props `{ data }`                                     |
| `src/lib/seo.ts` (changed)                                       | Add OG/Twitter image + locale alternates                                                 | `config`, `i18n/config`               | `pageMetadata(...)`                                  |
| `src/lib/format.ts` (new) or extended `pricing.ts`/`datetime.ts` | Locale-aware date/number/price                                                           | `i18n/config`                         | `formatDate(date, locale)`, `formatPrice(n, locale)` |
| `src/lib/analytics.ts` (new)                                     | Typed funnel event helpers, PII-free                                                     | `@vercel/analytics`                   | `trackQuote`, `trackBooking`, `trackWhatsapp`        |
| `src/app/manifest.ts` (new)                                      | Web app manifest                                                                         | `config`                              | MetadataRoute                                        |
| `src/components/Modal.tsx` (changed)                             | Focus trap/restore                                                                       | DOM                                   | Existing props                                       |
| `src/components/LanguageSwitcher.tsx` (changed)                  | Roving focus keyboard nav                                                                | `i18n/config`                         | Existing props                                       |
| `src/lib/validation.ts` (changed)                                | Export client-usable schema/subset                                                       | `zod`                                 | Existing                                             |
| `eslint.config.mjs` (new)                                        | Lint rules                                                                               | `eslint-config-next`                  | CLI                                                  |
| `tests/*` (new)                                                  | Unit/component tests                                                                     | node:test, vitest                     | CLI                                                  |

### 3.6 Extensibility

| Dimension                | Approach                                              | Effort |
| ------------------------ | ----------------------------------------------------- | ------ |
| Add a locale             | Extend `LOCALES`, dictionary, legal map, `OG_LOCALES` | Low    |
| Change NAP               | Edit `.env` → all schema/dictionaries derive          | Low    |
| Change currency display  | `formatPrice` single helper                           | Low    |
| Add structured data type | New pure builder + `JsonLd`                           | Low    |
| Add funnel event         | `src/lib/analytics.ts`                                | Low    |

### 3.7 Patterns

| Pattern                 | Where                              | Purpose            |
| ----------------------- | ---------------------------------- | ------------------ |
| Single source of truth  | `siteConfig` for NAP/contact       | Consistency (BR-1) |
| Pure builder + renderer | `structured-data.ts` + `JsonLd`    | Testability        |
| Adapter/helper          | `formatPrice`, `formatDate`        | Locale isolation   |
| Progressive enhancement | CSS transition; lazy motion        | Performance        |
| Cache tagging           | `unstable_cache` + `revalidateTag` | Freshness with ISR |

## 4. Interface / Config Design

No public HTTP API changes. New/changed configuration contract:

| Variable                      | Required       | Default                 | Purpose                        | Confidence |
| ----------------------------- | -------------- | ----------------------- | ------------------------------ | ---------- |
| `NEXT_PUBLIC_SITE_URL`        | Yes (prod)     | `http://localhost:3000` | Canonical, sitemap, schema     | High       |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes            | —                       | WhatsApp link + schema contact | High       |
| `NEXT_PUBLIC_CONTACT_PHONE`   | Yes            | —                       | Display + schema telephone     | High       |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Yes            | —                       | Display + schema email         | High       |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | Yes            | real address            | Display + schema address       | High       |
| `NEXT_PUBLIC_CONTACT_GEO_LAT` | New            | `38.36234436177994`     | Schema geo                     | High       |
| `NEXT_PUBLIC_CONTACT_GEO_LNG` | New            | `27.14851680879122`     | Schema geo                     | High       |
| `NEXT_PUBLIC_GOOGLE_MAPS_URL` | New            | short link              | `sameAs` / map CTA             | Medium     |
| `NEXT_PUBLIC_OPENING_HOURS`   | New            | `Mo-Su 00:00-23:59`     | Schema hours + display         | High       |
| `NEXT_PUBLIC_GBP_URL`         | New (optional) | —                       | `sameAs` canonical place       | Medium     |

`siteConfig` additions: `address` (structured), `geo`, `mapsUrl`, `openingHours`, `postalCode`, `locality`, `region`, `country`. All derived from env with real fallbacks. `priceRange` is intentionally not added until a real value is chosen (BR-7).

**Structured-data output contract (home page)**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "İzmir Fly Vip Transfer",
      "url": "https://example.com/",
      "logo": "https://example.com/icon.png",
      "sameAs": [
        "https://www.instagram.com/izmirflyviptransfer/",
        "https://maps.app.goo.gl/..."
      ]
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://example.com/#business",
      "name": "İzmir Fly Vip Transfer",
      "telephone": "+905528798199",
      "email": "izmirflyvip@gmail.com",
      "image": "https://example.com/og.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Mustafa Kemal Mahallesi 697/14 Sokak A Blok No:5, İçkapı No:14",
        "addressLocality": "Buca",
        "addressRegion": "İzmir",
        "postalCode": "35390",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 38.36234436177994,
        "longitude": 27.14851680879122
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "areaServed": { "@type": "AdministrativeArea", "name": "İzmir" },
      "provider": { "@id": "https://example.com/#organization" }
    },
    {
      "@type": "TaxiService",
      "@id": "https://example.com/#service",
      "name": "İzmir Airport VIP Transfer",
      "provider": { "@id": "https://example.com/#business" },
      "areaServed": { "@type": "AdministrativeArea", "name": "İzmir" }
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com/",
      "name": "İzmir Fly Vip Transfer",
      "publisher": { "@id": "https://example.com/#organization" },
      "inLanguage": "tr"
    }
  ]
}
```

`priceRange` and `AggregateRating` are intentionally omitted (user decision): no rating until review eligibility is confirmed (BR-2), and no `priceRange` until a real value is chosen (BR-7).

## 5. Data Model

**Not applicable** — no database tables or columns change. The existing `Booking`, `Vehicle`, `Destination`, `RoutePrice` models are untouched.

**Baseline toolchain issue discovered (must be fixed first):**

- `npx tsc --noEmit` currently fails for two unrelated reasons:
  1. Stale `.next/types` reference deleted routes (`src/app/[locale]/fiyatlar`, `rehber`, `transfer/[slug]`). Fix: clean `.next` before typecheck (and/or rely on fresh `next build`).
  2. The generated Prisma client expects `Booking.reference`, but `prisma/schema.prisma` has no `reference` field, the init migration has no `reference` column, and `src/app/api/bookings/route.ts:49-71` creates the row without it and derives the display value via `booking.id.slice(-8).toUpperCase()`. **User decision: Option A — regenerate the client from the checked-in schema.** Run `npx prisma generate` (no DB migration); `reference` disappears from the client types and `npm run typecheck` passes. Persisting a unique, searchable reference (Option B) is explicitly out of scope and would be a separate proposal.
- CI and the `typecheck` task MUST start from a clean `.next` and a freshly generated Prisma client.

## 6. Business Flows

### 6.1 Public page render (after change)

```mermaid
sequenceDiagram
  participant V as Visitor
  participant CDN as Vercel CDN/ISR
  participant SC as Server Component
  participant Cache as unstable_cache
  participant DB as Supabase
  V->>CDN: GET /en/vehicles
  alt cache valid
    CDN-->>V: static HTML (metadata + JSON-LD)
  else cache stale/miss
    CDN->>SC: render
    SC->>Cache: getActiveVehicles()
    Cache->>DB: query
    SC-->>CDN: HTML + JSON-LD
    CDN-->>V: HTML
  end
```

### 6.2 Admin edit invalidation

```mermaid
sequenceDiagram
  participant A as Admin
  participant API as /api/admin/*
  participant C as unstable_cache
  participant CDN as ISR cache
  A->>API: PUT price/vehicle
  API->>C: revalidateTag("vehicles"/"destinations")
  API->>CDN: invalidate affected route
  A-->>API: 200
  Note over CDN: Next request re-renders with new data
```

### 6.3 Booking funnel events

| Step                   | Event               | Props (no PII)                                   |
| ---------------------- | ------------------- | ------------------------------------------------ |
| Quote success          | `quote_requested`   | `locale`, `direction`, `vehicleCount`            |
| Vehicle selected       | `vehicle_selected`  | `locale`, `vehicleId` (internal id), `priceBand` |
| Booking success        | `booking_submitted` | `locale`, `success: true`                        |
| Booking failure        | `booking_submitted` | `locale`, `success: false`, `errorCode`          |
| WhatsApp/contact click | `whatsapp_click`    | `locale`, `source`                               |

### 6.4 Exception handling

| Scenario                  | Handling                                      | User feedback       |
| ------------------------- | --------------------------------------------- | ------------------- |
| NAP env missing           | Omit LocalBusiness node; log once server-side | None (no broken UI) |
| Image load failure        | `next/image` fallback + `sizes`; alt text     | Browser alt         |
| Analytics blocked         | Script no-ops                                 | None                |
| Legal translation missing | Fallback language + localized notice          | Notice              |

## 7. Module / Class Design

```mermaid
classDiagram
  class StructuredData {
    +organizationNode(locale)
    +localBusinessNode(locale)
    +serviceNode(locale)
    +breadcrumbNode(locale, path)
    +faqNode(dict, locale)
    +homeGraph(locale)
  }
  class Formatters {
    +formatDate(date, locale)
    +formatPrice(amount, locale)
    +formatNumber(n, locale)
  }
  class Analytics {
    +trackQuote(props)
    +trackBooking(props)
    +trackWhatsapp(props)
  }
  StructuredData --> SiteConfig
  Formatters --> LocaleConfig
```

Key signatures:

```ts
// src/lib/structured-data.ts
export type JsonLdNode = Record<string, unknown>;
export function homeGraph(locale: Locale, dict: Dictionary): JsonLdNode;
export function breadcrumbNode(
  locale: Locale,
  path: string,
  title: string,
): JsonLdNode;
export function faqNode(dict: Dictionary, locale: Locale): JsonLdNode;

// src/lib/format.ts
export function formatDate(date: string, locale: Locale): string; // ISO in -> localized out
export function formatPrice(amount: number, locale: Locale): string; // TRY, integer
export function formatNumber(n: number, locale: Locale): string;

// src/lib/analytics.ts
export function trackQuote(p: {
  locale: Locale;
  direction: string;
  vehicleCount: number;
}): void;
export function trackBooking(p: {
  locale: Locale;
  success: boolean;
  errorCode?: string;
}): void;
export function trackWhatsapp(p: { locale: Locale; source: string }): void;
```

`formatDate`/`formatPrice` signatures change; all call sites MUST pass `locale` (or default to `tr` for server-only legal/admin code to preserve behavior). **Confidence: Medium** — final call-site sweep is required.

## 8. DFX Constraints

### 8.1 Performance

- LCP < 2.5s, CLS < 0.1, INP < 200ms (p75 mobile).
- First-load JS per public route should not increase; target a reduction from removing Framer Motion from `template.tsx`.
- ISR TTL 300s; static HTML served from CDN.

### 8.2 Reliability

- Admin edits invalidate within one request cycle.
- Schema generation degrades gracefully if env incomplete (BR-1).
- No hydration mismatches; locale is server-resolved.

### 8.3 Security

- No secrets added to client.
- CSP unchanged; analytics domains allowed by Next/Vercel automatically (verify `connect-src` if a custom CSP blocks `/_vercel/insights`).
  - **Note:** current CSP `connect-src 'self'` may block Vercel Analytics beacons. Design must extend `connect-src` to `https://vitals.vercel-insights.com` / same-origin `/_vercel/insights` is same-origin. Vercel Analytics posts to `/_vercel/insights/view` (same origin), so `'self'` is sufficient. Verify in preview.
- Analytics events PII-free (BR-3).

### 8.4 Maintainability

- NAP and formats centralized.
- Lint + typecheck + tests in CI.

### 8.5 Compatibility

- All four locales; `x-default` preserved.
- No URL changes; no DB migration required (unless `reference` decision changes).

## 9. Test Design

### 9.1 Strategy

| Type      | Target       | Scope                                                          | Owner |
| --------- | ------------ | -------------------------------------------------------------- | ----- |
| Unit      | Pure libs    | structured-data, format, validation, whatsapp, datetime, legal | Dev   |
| Component | A11y         | Modal focus trap, LanguageSwitcher keyboard                    | Dev   |
| Type      | Whole repo   | `tsc --noEmit`                                                 | CI    |
| Lint      | Whole repo   | ESLint                                                         | CI    |
| Build     | Whole app    | `next build` with DB                                           | CI    |
| Manual    | Rich results | Google Rich Results Test, Lighthouse                           | QA    |

### 9.2 Unit tests

| Test file                          | Focus             | Key cases                                      |
| ---------------------------------- | ----------------- | ---------------------------------------------- |
| `tests/pricing.test.ts` (existing) | pricing           | keep green                                     |
| `tests/format.test.ts`             | locale formatting | tr/en/de date + price separators               |
| `tests/structured-data.test.ts`    | JSON-LD           | NAP present, @id graph, no rating, locale URLs |
| `tests/validation.test.ts`         | zod               | booking/quote valid + invalid, honeypot        |
| `tests/whatsapp.test.ts`           | message           | localized text, no literal phone               |
| `tests/datetime.test.ts`           | timezone          | `isPast`, `addDays`, formatting                |

### 9.3 Component tests

| Test                        | Focus                                  |
| --------------------------- | -------------------------------------- |
| `Modal.test.tsx`            | focus trap, Escape, restore            |
| `LanguageSwitcher.test.tsx` | Arrow/Home/End/Escape, `aria-selected` |

### 9.4 Manual test cases

| ID        | Scenario                   | Expected                                    |
| --------- | -------------------------- | ------------------------------------------- |
| TC-SEO-1  | Rich Results Test on `/`   | Organization/LocalBusiness/Breadcrumb valid |
| TC-SEO-2  | `/transfer` and `/booking` | exactly one `h1`                            |
| TC-SEO-3  | `view-source:/en`          | `og:image`, `og:locale=en_US`, hreflang     |
| TC-PERF-1 | Lighthouse mobile `/`      | LCP/CLS/INP good                            |
| TC-A11Y-1 | Keyboard-only booking      | all controls reachable, modal trap          |
| TC-L10N-1 | `/de/legal/terms`          | German text + notice                        |
| TC-L10N-2 | `/en` price/date           | English/German formatting                   |
| TC-AN-1   | Open modal, submit quote   | events visible in Vercel Analytics          |

## 10. Operations

### 10.1 Configuration

All values come from `.env`; production must set `NEXT_PUBLIC_SITE_URL`, contact/NAP values, and WhatsApp. Documented in `.env.example`.

### 10.2 Monitoring

- Vercel Analytics: pageviews + funnel events.
- Speed Insights: p75 LCP/CLS/INP per route.
- Vercel build logs: Prisma/migration failures.

### 10.3 Logging

- Server: structured data omission warning (once).
- Client: no PII logging.

## 11. Change Management

### 11.1 Additions

| Type      | Name                                    | Description               |
| --------- | --------------------------------------- | ------------------------- |
| Module    | `src/lib/structured-data.ts`            | JSON-LD builders          |
| Component | `src/components/JsonLd.tsx`             | JSON-LD renderer          |
| Route     | `src/app/manifest.ts`                   | Web app manifest          |
| Module    | `src/lib/format.ts`                     | Locale formatters         |
| Module    | `src/lib/analytics.ts`                  | Funnel events             |
| Config    | `eslint.config.mjs`, `vitest.config.ts` | Tooling                   |
| CI        | `.github/workflows/ci.yml`              | typecheck/lint/test/build |
| Tests     | `tests/*`                               | Unit/component            |

### 11.2 Modifications

| Type       | Name                                   | Change                                 |
| ---------- | -------------------------------------- | -------------------------------------- |
| Module     | `src/lib/seo.ts`                       | OG/Twitter images + locale alternates  |
| Module     | `src/lib/config.ts`                    | NAP/geo/hours/maps                     |
| Module     | `src/lib/pricing.ts`, `datetime.ts`    | locale-aware formatting                |
| Module     | `src/lib/legal.ts`                     | de/ru docs + notice                    |
| Components | images, Modal, LanguageSwitcher, icons | next/image, focus trap, keyboard, aria |
| Pages      | all public pages                       | H1, JSON-LD, metadata                  |
| Config     | `next.config.mjs`                      | image formats, CSP verify              |
| Layout     | `src/app/[locale]/layout.tsx`          | Analytics + SpeedInsights              |

### 11.3 Removals

| Type | Name                             | Reason      | Replacement        |
| ---- | -------------------------------- | ----------- | ------------------ |
| Code | `template.tsx` Framer wrapper    | Bundle cost | CSS transition     |
| Code | `legal.ts` dead tr/non-tr branch | Duplication | Single `contact()` |

### 11.4 Compatibility

| Change                      | Compatible    | Migration                              |
| --------------------------- | ------------- | -------------------------------------- |
| Locale formatter signatures | Internal only | Update all call sites in the same task |
| Added `<h1>`                | Yes           | Visual/visually-hidden                 |
| ISR instead of dynamic      | Yes           | No URL change                          |
| Static OG image             | Yes           | No action                              |

## Appendix: Confidence Assessment

| Item                                | Confidence | Action                                                                     |
| ----------------------------------- | ---------- | -------------------------------------------------------------------------- |
| NAP address/geo/phone/hours         | High       | Implement as provided                                                      |
| WhatsApp number = `905528798199`    | High       | Confirmed; update `.env` + config                                          |
| Google Maps short URL stability     | Medium     | Use short link now, override with canonical GBP URL via env later          |
| `AggregateRating` eligibility       | Low        | Omit for now; revisit with verified GBP review data                        |
| `priceRange` value                  | Low        | Deferred; omit until owner provides a real value                           |
| Prisma `reference` field intent     | High       | Option A confirmed: regenerate client from checked-in schema; no migration |
| ISR + `revalidateTag` invalidation  | Medium     | Verify in Vercel preview                                                   |
| de/ru legal translation quality     | Low        | Native + legal review before launch                                        |
| `next/image` behavior for local SVG | Medium     | Keep SVGs inline/plain `<img>` with dimensions                             |
