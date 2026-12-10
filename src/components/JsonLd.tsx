/**
 * Renders a schema.org JSON-LD block. Intended for server components; the `<`
 * character is escaped so the payload can never break out of the script tag.
 */
export default function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
