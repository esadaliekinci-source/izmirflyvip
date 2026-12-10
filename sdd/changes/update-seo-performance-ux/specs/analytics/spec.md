## ADDED Requirements

### Requirement: Privacy-Friendly Traffic Analytics

The public site SHALL load Vercel Analytics on all public pages (all locales) and MUST NOT load it on `/admin`.

#### Scenario: Analytics on public page

- **WHEN** a visitor loads any localized public page
- **THEN** the analytics script is initialized exactly once

#### Scenario: No analytics in admin

- **WHEN** an admin loads `/admin`
- **THEN** no public analytics script is injected by the locale layout

### Requirement: Real-User Core Web Vitals Monitoring

The site SHALL include Vercel Speed Insights so real-user LCP, CLS and INP are collected per route and per locale.

#### Scenario: Speed Insights is active

- **WHEN** a visitor loads a page in production
- **THEN** Speed Insights reports Core Web Vitals for that route

### Requirement: Booking Funnel Events

The booking flow SHALL emit privacy-safe funnel events at key steps: quote requested, vehicle selected, booking submitted (success and failure), and WhatsApp/contact click.

#### Scenario: Quote event

- **WHEN** a visitor successfully receives a quote
- **THEN** a `quote_requested` event is tracked with non-PII properties (for example direction, vehicle count, locale)

#### Scenario: Booking event

- **WHEN** a booking request succeeds
- **THEN** a `booking_submitted` event is tracked with a result property and no personal data

### Requirement: No Personal Data in Analytics

Analytics events MUST NOT include names, phone numbers, email addresses, addresses, flight numbers, booking references or free-text notes.

#### Scenario: PII is excluded

- **WHEN** any analytics event is emitted
- **THEN** its properties contain no personal data fields
