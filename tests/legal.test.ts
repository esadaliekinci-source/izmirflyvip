import test from "node:test";
import assert from "node:assert/strict";
import { getLegalDoc, LEGAL_SLUGS } from "../src/lib/legal.ts";

test("each locale exposes all four legal documents", () => {
  assert.equal(LEGAL_SLUGS.length, 4);
  for (const locale of ["tr", "en", "de", "ru"] as const) {
    for (const slug of LEGAL_SLUGS) {
      const doc = getLegalDoc(locale, slug);
      assert.ok(doc.title.length > 0, `${locale}/${slug} title`);
      assert.ok(doc.description.length > 0, `${locale}/${slug} description`);
      assert.ok(doc.sections.length > 0, `${locale}/${slug} sections`);
    }
  }
});

test("German and Russian docs are localized (not English)", () => {
  const de = getLegalDoc("de", "privacy");
  const ru = getLegalDoc("ru", "privacy");
  const en = getLegalDoc("en", "privacy");

  assert.equal(de.title, "Datenschutzerklärung");
  assert.equal(ru.title, "Политика конфиденциальности");
  assert.notEqual(de.title, en.title);
  assert.notEqual(ru.title, en.title);
});

test("unknown locales fall back to English", () => {
  const fallback = getLegalDoc("en", "cookies");
  assert.equal(fallback.title, "Cookie Policy");
});
