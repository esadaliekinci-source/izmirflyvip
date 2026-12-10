## ADDED Requirements

### Requirement: Organization and LocalBusiness Structured Data

The site SHALL emit valid schema.org JSON-LD describing the business on every public page.

The business node MUST include, at minimum: `name`, `url`, `telephone`, `email`, `image`/`logo`, `address` (street, locality, region, postal code, country), `geo` (latitude/longitude), a 24/7 `openingHoursSpecification`, `areaServed`, and `sameAs` links (Google Maps listing and Instagram). Values MUST come from configuration, not hardcoded literals scattered across pages.

#### Scenario: Business schema on the home page

- **WHEN** a crawler requests any locale of the home page
- **THEN** the HTML contains a `LocalBusiness`/`Organization` JSON-LD block with the real name, phone, postal address, geo coordinates and 24/7 opening hours

#### Scenario: Schema is localized and canonical

- **WHEN** a crawler requests `/en`
- **THEN** the `url` in the structured data points to the localized canonical URL and `inLanguage` matches `en`

#### Scenario: Placeholder data is never published

- **WHEN** required NAP configuration (address, geo, maps URL) is missing
- **THEN** the business JSON-LD is omitted rather than emitting placeholder or fake values

### Requirement: Service Structured Data

The home page SHALL emit a service node describing the airport VIP transfer, referencing the business as `provider`, with `areaServed` = İzmir and a `serviceType`/`description` from the localized dictionary.

#### Scenario: Service schema references the provider

- **WHEN** the home page is rendered
- **THEN** the JSON-LD includes a service/`TaxiService` node whose `provider` references the business node (by `@id`) and whose `areaServed` is İzmir

### Requirement: Breadcrumb Structured Data

Every indexable inner page (for example `/transfer`, `/vehicles`, `/about`, `/faq`, `/contact`, `/legal/*`) SHALL emit a valid `BreadcrumbList` JSON-LD that matches the visible navigation path and localized URLs.

#### Scenario: Breadcrumb on an inner page

- **WHEN** a crawler requests `/en/vehicles`
- **THEN** the page contains a `BreadcrumbList` with an ordered `Home` → `Vehicles` trail using `/en` and `/en/vehicles` URLs

### Requirement: Complete Social Metadata Per Page

Every indexable page SHALL provide a complete Open Graph and Twitter Card payload: `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale`, and an image. Page-level metadata MUST preserve the default social image when it does not define its own, and MUST NOT inherit the wrong locale.

#### Scenario: Inner page keeps a social image

- **WHEN** a page other than the home page is rendered
- **THEN** its metadata includes an `og:image` (default or page-specific) and a matching `twitter:image`

#### Scenario: Non-indexable booking page

- **WHEN** `/booking` is rendered
- **THEN** it is marked `noindex, nofollow` and does not require social metadata

#### Scenario: Localized locale tag

- **WHEN** the German home page is rendered
- **THEN** `og:locale` is `de_DE` and the alternate locales are advertised

### Requirement: Single H1 and Logical Heading Order

Every page SHALL contain exactly one `<h1>` that describes the page, and heading levels MUST descend logically without skipping (no `<h3>` directly under `<h1>`).

#### Scenario: Transfer page has a heading

- **WHEN** `/transfer` is rendered
- **THEN** the page contains exactly one `<h1>` describing the transfer/pricing step

#### Scenario: Booking page has a heading

- **WHEN** `/booking` is rendered
- **THEN** the page contains exactly one `<h1>`, visually hidden if necessary, so the flow has a document title

#### Scenario: FAQ heading order

- **WHEN** the FAQ page is rendered
- **THEN** individual questions are `<h2>` (not `<h3>`), so the order is `h1` → `h2`

### Requirement: Accurate Sitemap

The sitemap SHALL contain every indexable localized route, each with `lastModified` derived from real content/legal update dates, `changeFrequency`, `priority`, and `alternates.languages` for all four locales. Routes marked `noindex` (for example `/booking`) MUST be excluded.

#### Scenario: All locales present

- **WHEN** `/sitemap.xml` is requested
- **THEN** each public path appears once per locale with `hreflang` alternates

#### Scenario: Legal pages use their update date

- **WHEN** `/sitemap.xml` is requested
- **THEN** legal pages use the `LEGAL_UPDATED` value instead of the request time

#### Scenario: Booking excluded

- **WHEN** `/sitemap.xml` is requested
- **THEN** no `/booking` URL appears

### Requirement: Robots and Host

`robots.txt` SHALL allow crawling of public pages, disallow `/admin` and `/api/`, declare the sitemap URL, and include the canonical `Host` when the production site URL is configured.

#### Scenario: Production robots

- **WHEN** `/robots.txt` is requested in production
- **THEN** it contains `Allow: /`, `Disallow: /admin`, `Disallow: /api/`, `Sitemap: <siteUrl>/sitemap.xml` and `Host: <siteUrl>`

### Requirement: Web App Manifest

The site SHALL expose a web app manifest with the brand name, short name, `start_url`, `display`, `theme_color`, `background_color`, and icons referencing the existing `icon.png`/`apple-icon.png` assets.

#### Scenario: Manifest is discoverable

- **WHEN** a browser or crawler requests `/manifest.webmanifest`
- **THEN** the response is valid JSON with the brand name, colors and icons

### Requirement: Canonical and Hreflang Preservation

The existing canonical URL and `hreflang` generation MUST be preserved and MUST remain consistent between page metadata, structured data and the sitemap.

#### Scenario: Canonical matches hreflang

- **WHEN** a localized page is rendered
- **THEN** the canonical points at that locale URL and the alternate language set contains all four locales plus `x-default`
