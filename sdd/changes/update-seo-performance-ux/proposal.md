# Proposal: Update SEO, Performance, UX, Localization and Quality

- **Change ID:** `update-seo-performance-ux`
- **Date:** 2026-12-09
- **Status:** Proposed (awaiting approval)
- **Deployment target:** Vercel + Supabase

## Why

The site is functionally complete (multilingual booking funnel, admin panel, security headers) but leaves significant traffic and conversion value on the table:

- Search engines receive incomplete metadata and schema: no Organization/LocalBusiness NAP data, no breadcrumbs, missing per-page social images, and two key pages (`/transfer`, `/booking`) have no `<h1>`.
- Core Web Vitals are at risk: no `next/image` (raw JPEG hero, no `srcset`, CLS-prone images), Framer Motion is in the shared bundle of every route, and public pages are `force-dynamic`, disabling static delivery and edge caching.
- Accessibility and UX gaps exist: no dialog focus trap, the language switcher is mouse-only, several decorative icons are exposed to assistive tech, and some UI text is untranslated.
- Localization is incomplete: German/Russian visitors fall back to English for legal pages, prices/dates are always formatted in Turkish, and WhatsApp strings hardcode Turkish text and a phone number.
- There is no analytics or real-user Core Web Vitals monitoring, and code quality tooling (lint, tests, CI) is largely absent.

The business is a conversion-driven booking site; better search visibility, faster pages and localized content directly increase qualified booking requests.

## What Changes

- **SEO**
  - Add Organization + LocalBusiness JSON-LD with real NAP, geo, 24/7 hours, Google Maps and Instagram `sameAs`.
  - Add `BreadcrumbList` JSON-LD on inner pages and enrich the home `TaxiService`/service schema.
  - Fix per-page Open Graph/Twitter metadata (image, locale alternates) in `pageMetadata`.
  - Add exactly one `<h1>` per page (notably `/transfer` and `/booking`) and fix heading order.
  - Improve sitemap accuracy (per-route `lastModified`, legal update dates) and add `host` to robots.
  - Add a web app manifest (`manifest.ts`) with icons, theme and background colors.
- **Performance**
  - Migrate all raster images to `next/image` with explicit dimensions/fill + `sizes`, AVIF/WebP formats, prioritized LCP hero and lazy offscreen images.
  - Reduce initial JS: replace the global `template.tsx` Framer Motion wrapper with a CSS transition and lazy-load decorative motion components.
  - Deliver public content pages statically with ISR (`revalidate`) while keeping admin edits live via `revalidateTag`.
  - Reduce `SiteBackground` DOM/paint cost on mobile.
  - Publish Core Web Vitals targets (LCP < 2.5s, CLS < 0.1, INP < 200ms on p75 mobile).
- **Accessibility / UX**
  - Add focus trap, initial focus and focus restore to `Modal`; add keyboard navigation to `LanguageSwitcher`.
  - Hide decorative icons from assistive tech; localize error/not-found UI.
  - Raise low-contrast body text to WCAG AA; wire form errors with `aria-invalid` / `aria-describedby` / live regions.
- **Localization**
  - Locale-aware date and price/number formatting via `Intl`.
  - Move WhatsApp prefill strings and the contact number into configuration/dictionaries.
  - Provide German and Russian legal pages (with a clearly localized "prevailing language" notice) and mark them for native review.
  - Reconcile NAP across `config.ts`, `.env.example` and dictionaries (current real phone `+90 552 879 81 99`).
- **Analytics / monitoring**
  - Add Vercel Analytics + Speed Insights (privacy-friendly, cookieless) and funnel events (`quote_requested`, `booking_submitted`, `whatsapp_click`).
- **Code quality**
  - Add ESLint flat config + `lint` script and fix violations.
  - Add unit/component tests and run typecheck/lint/test/build in CI.
  - Share zod schemas between client and server to prevent validation drift.

**BREAKING:** None at the public URL level. `/transfer` and `/booking` markup gains an `<h1>` (visual or visually-hidden), and `formatDate`/`formatPrice` gain a locale-aware signature (internal callers updated). No database migration is required.

## Impact

- Affected specs (new capabilities, no existing `sdd/specs/`):
  - `seo`
  - `web-performance`
  - `accessibility`
  - `localization`
  - `analytics`
  - `code-quality`
- Affected code:
  - SEO: `src/lib/seo.ts`, `src/lib/config.ts`, `src/app/[locale]/*/page.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, new `src/lib/structured-data.ts`, new `src/app/manifest.ts`.
  - Performance: `next.config.mjs`, `src/components/{Logo,HeroCar,VehicleShowcase,VehicleOption,BookingFlow,ReservationBackdrop,SiteBackground,template}.tsx`, `src/app/[locale]/{page,transfer/page,vehicles/page}.tsx`.
  - Accessibility: `src/components/{Modal,LanguageSwitcher,Faq,RouteFields,fields,BookingFlow,ContactForm}.tsx`, `src/app/[locale]/error.tsx`, `src/app/globals.css`.
  - Localization: `src/lib/{datetime,pricing,whatsapp,legal,config}.ts`, `src/lib/i18n/dictionaries/*.ts`, `src/components/TransferWizard.tsx`, `src/lib/i18n/dictionaries` legal notices.
  - Analytics: `src/app/[locale]/layout.tsx`, `package.json`, funnel call sites.
  - Quality: `package.json`, new `eslint.config.mjs`, `tests/*`, new `.github/workflows/ci.yml`, `src/lib/validation.ts`, `src/components/BookingFlow.tsx`.
- Affected environment variables (new): `NEXT_PUBLIC_CONTACT_ADDRESS` (real value), `NEXT_PUBLIC_CONTACT_GEO_LAT`, `NEXT_PUBLIC_CONTACT_GEO_LNG`, `NEXT_PUBLIC_GOOGLE_MAPS_URL`, `NEXT_PUBLIC_OPENING_HOURS`, and a corrected `NEXT_PUBLIC_WHATSAPP_NUMBER`/`NEXT_PUBLIC_CONTACT_PHONE`.

## Rollout

Phased, each phase independently shippable:

1. **Phase 1 — SEO + NAP correctness** (highest organic impact, low risk).
2. **Phase 2 — Performance + caching**.
3. **Phase 3 — Accessibility + localization**.
4. **Phase 4 — Analytics + code quality/CI**.
