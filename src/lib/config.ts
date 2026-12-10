/**
 * Central site settings. Edit the values here or (preferably) in your .env file.
 * Prices are NOT here: route prices live in the database and are edited in /admin.
 */
/** Uses the .env value unless it is empty or still the old example placeholder. */
function fromEnv(
  value: string | undefined,
  fallback: string,
  placeholders: string[] = [],
): string {
  const v = value?.trim();
  return v && !placeholders.includes(v) ? v : fallback;
}

export const siteConfig = {
  brand: "İzmir Fly VIP Transfer",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, ""),
  /** WhatsApp number, digits only, with country code. */
  whatsappNumber: fromEnv(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    "905528798199",
    ["905550000000"],
  ).replace(/\D/g, ""),
  phone: fromEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE, "+90 552 879 81 99", [
    "+90 555 000 00 00",
  ]),
  email: fromEnv(
    process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    "izmirflyvip@gmail.com",
    ["info@example.com"],
  ),
  instagramUrl: fromEnv(
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    "https://www.instagram.com/izmirflyviptransfer/",
  ),
  instagramHandle: "@izmirflyviptransfer",
  /** Tam görünen adres (yapılandırılmış alanlarla tutarlı). */
  address: fromEnv(
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS,
    "Mustafa Kemal Mahallesi 697/14 Sokak A Blok No:5, İçkapı No:14, 35390 Buca/İzmir",
  ),
  /** Yapılandırılmış NAP alanları (schema / harita / admin için). */
  streetAddress: fromEnv(
    process.env.NEXT_PUBLIC_CONTACT_STREET_ADDRESS,
    "Mustafa Kemal Mahallesi 697/14 Sokak A Blok No:5, İçkapı No:14",
  ),
  locality: fromEnv(process.env.NEXT_PUBLIC_CONTACT_LOCALITY, "Buca"),
  region: fromEnv(process.env.NEXT_PUBLIC_CONTACT_REGION, "İzmir"),
  postalCode: fromEnv(process.env.NEXT_PUBLIC_CONTACT_POSTAL_CODE, "35390"),
  country: process.env.NEXT_PUBLIC_CONTACT_COUNTRY?.trim() || "TR",
  /** Harita / schema için koordinatlar. */
  geo: {
    lat: Number(
      process.env.NEXT_PUBLIC_CONTACT_GEO_LAT?.trim() || "38.36234436177994",
    ),
    lng: Number(
      process.env.NEXT_PUBLIC_CONTACT_GEO_LNG?.trim() || "27.14851680879122",
    ),
  },
  mapsUrl: fromEnv(
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
    "https://maps.app.goo.gl/Yh8Gm8QgtfFDQJ1YA",
  ),
  /** Google Business Profile canonical URL (opsiyonel). */
  gbpUrl: process.env.NEXT_PUBLIC_GBP_URL?.trim() || "",
  /** Opening hours, schema.org formatı. */
  openingHours: fromEnv(
    process.env.NEXT_PUBLIC_OPENING_HOURS,
    "Mo-Su 00:00-23:59",
  ),
  /** Legal entity details shown in the KVKK / terms pages. Fill them in .env once the company details are known. */
  companyName: fromEnv(
    process.env.NEXT_PUBLIC_COMPANY_NAME,
    "İzmir Fly VIP Transfer",
  ),
  companyTaxInfo: process.env.NEXT_PUBLIC_COMPANY_TAX_INFO?.trim() ?? "",
  /** All transfers start or end here. */
  airportName: "İzmir Adnan Menderes Havalimanı",
  /** How long a calculated quote stays valid. */
  quoteTtlMinutes: 30,
} as const;

export const phoneHref = () => `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;
export const mailHref = () => `mailto:${siteConfig.email}`;
