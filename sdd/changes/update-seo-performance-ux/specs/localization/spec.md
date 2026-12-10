## ADDED Requirements

### Requirement: Locale-Aware Date Formatting

Dates displayed to the user SHALL be formatted according to the active locale using `Intl.DateTimeFormat` while preserving the existing `YYYY-MM-DD` internal storage format and the `Europe/Istanbul` timezone assumptions.

#### Scenario: Turkish date

- **WHEN** the locale is `tr` and a booking date `2026-11-27` is displayed
- **THEN** it renders as `27.11.2026`

#### Scenario: English date

- **WHEN** the locale is `en` and a booking date `2026-11-27` is displayed
- **THEN** it renders in a readable English format (for example `27 Nov 2026`) rather than `27.11.2026`

### Requirement: Locale-Aware Price and Number Formatting

Prices and numbers SHALL be formatted according to the active locale using `Intl.NumberFormat`, always representing Turkish Lira (TRY), so that English, German and Russian visitors see their locale's grouping/decimal separators and currency display.

#### Scenario: Turkish price

- **WHEN** the locale is `tr` and the price is `1500`
- **THEN** it renders with Turkish grouping and a TL/₺ indicator

#### Scenario: German price

- **WHEN** the locale is `de` and the price is `1500`
- **THEN** it renders with German grouping (for example `1.500,00 ₺`) rather than Turkish formatting

### Requirement: Localized WhatsApp and Contact Content

All user-facing WhatsApp prefill text, help text and phone numbers SHALL be localized and sourced from configuration/dictionaries; no hardcoded Turkish message or literal phone number may remain in components or dictionaries.

#### Scenario: English WhatsApp prefill

- **WHEN** an English visitor starts a WhatsApp price request
- **THEN** the prefilled message is in English

#### Scenario: Phone from configuration

- **WHEN** any screen shows the contact phone number
- **THEN** the value comes from `siteConfig`/`fmt` interpolation, so changing `NEXT_PUBLIC_CONTACT_PHONE` updates every screen

### Requirement: German and Russian Legal Documents

The legal pages (KVKK, privacy, cookies, terms) SHALL be available in German and Russian, with a clearly localized notice that the Turkish (or English) text prevails in case of discrepancy. The translation MUST be marked for native-speaker legal review before it is treated as binding.

#### Scenario: German legal page

- **WHEN** a German visitor opens `/de/legal/terms`
- **THEN** the page content is in German and shows a localized "prevailing language" notice

#### Scenario: Russian legal page

- **WHEN** a Russian visitor opens `/ru/legal/privacy`
- **THEN** the page content is in Russian and shows a localized "prevailing language" notice

#### Scenario: Fallback is explicit

- **WHEN** a legal translation is unavailable for a locale
- **THEN** the page shows the fallback language with a localized notice instead of silently mixing languages

### Requirement: Consistent Business Contact Data (NAP)

The business name, phone, WhatsApp number, email, address and map link MUST be identical across `src/lib/config.ts`, `.env.example`, dictionaries, structured data and the admin-visible content. A single source of truth (configuration) SHALL be used.

#### Scenario: Phone consistency

- **WHEN** the phone is displayed or emitted in structured data
- **THEN** it resolves to `+90 552 879 81 99` / `+905528798199` everywhere

#### Scenario: Address consistency

- **WHEN** the address is displayed or emitted in structured data
- **THEN** it matches `Mustafa Kemal Mahallesi 697/14 Sokak A Blok No:5, İçkapı No:14, 35390 Buca/İzmir`

### Requirement: Localized Metadata

Each locale SHALL provide its own title, description and Open Graph locale for every indexable page; no locale may reuse Turkish metadata.

#### Scenario: Localized title

- **WHEN** `/ru` is rendered
- **THEN** the document title and description are Russian
