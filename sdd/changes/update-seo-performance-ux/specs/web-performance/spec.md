## ADDED Requirements

### Requirement: Optimized Image Delivery

All raster images rendered in the UI SHALL use Next.js image optimization (`next/image` or an equivalent component) with explicit intrinsic dimensions or `fill` plus `sizes`, so the browser receives responsive `srcset` candidates and no layout shift occurs.

Next.js SHALL be configured to serve modern formats (AVIF/WebP) with a long `minimumCacheTTL`.

#### Scenario: Hero image is prioritized

- **WHEN** the home page loads
- **THEN** the hero vehicle image is requested with `priority`/`fetchpriority=high` and is not lazy-loaded

#### Scenario: Below-the-fold images are lazy

- **WHEN** a vehicle card is below the fold
- **THEN** its image is lazy-loaded and reserves space so CLS does not increase

#### Scenario: Responsive sources

- **WHEN** the viewport is narrow
- **THEN** the browser requests a smaller image candidate rather than the full-size asset

#### Scenario: No raw raster `<img>`

- **WHEN** the codebase is searched for raster image rendering
- **THEN** logo, hero, vehicle, backdrop and booking summary images are all served through the optimized image component (decorative SVGs may remain inline)

### Requirement: Reduced Initial JavaScript

Animation and decorative code SHALL NOT be required to hydrate every page. The global page-transition wrapper MUST be implemented without adding Framer Motion to the shared bundle, and heavy decorative animation components MUST be loaded lazily or rendered on the server.

#### Scenario: Home page does not ship the full animation runtime

- **WHEN** the home page is built
- **THEN** the first-load JS for the route is measured before and after, and the page transition no longer pulls Framer Motion into every route

#### Scenario: Decorative animation is deferred

- **WHEN** a page that does not need client animation is loaded
- **THEN** the animation library is not in its initial bundle

### Requirement: Static Delivery with Incremental Revalidation

Public content pages (`/`, `/transfer`, `/vehicles`, and content pages) SHALL be statically generated per locale and revalidated on an interval (for example 300 seconds) instead of being forced dynamic on every request, while admin edits still invalidate the cache immediately.

#### Scenario: Cached page is served

- **WHEN** two visitors request the same locale page within the revalidation window
- **THEN** the second request is served from the static/ISR cache, not re-rendered from the database

#### Scenario: Admin edit invalidates content

- **WHEN** an admin changes a vehicle or destination
- **THEN** `revalidateTag` invalidates the relevant cached data and the next page render reflects the change

### Requirement: Background Decoration Cost

The animated site background SHALL be bounded in DOM node count and paint cost, especially on small screens, and MUST NOT cause layout shift or block first paint.

#### Scenario: Mobile background is lightweight

- **WHEN** the site loads on a small viewport
- **THEN** the number of rendered background tiles is reduced and no background image triggers layout shift

### Requirement: Font Loading

Fonts SHALL continue to be self-hosted through `next/font` with `display: swap`; no render-blocking third-party font requests may be introduced.

#### Scenario: No external font request

- **WHEN** the page loads
- **THEN** no request is made to fonts.googleapis.com and text renders with a swap fallback

### Requirement: Core Web Vitals Targets

The change SHALL publish measurable targets and instrumentation so the team can verify them on p75 mobile field data: LCP < 2.5s, CLS < 0.1, INP < 200ms.

#### Scenario: Targets are recorded

- **WHEN** the change is implemented
- **THEN** `design.md` and the analytics setup record the targets and where real-user metrics are visible
