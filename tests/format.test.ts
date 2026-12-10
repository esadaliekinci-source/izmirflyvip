import test from "node:test";
import assert from "node:assert/strict";
import { formatDate, formatNumber, formatPrice } from "../src/lib/format.ts";

test("Turkish dates use dd.mm.yyyy", () => {
  assert.equal(formatDate("2026-11-27", "tr"), "27.11.2026");
});

test("English dates are readable and differ from the Turkish format", () => {
  const en = formatDate("2026-11-27", "en");
  assert.match(en, /2026/);
  assert.notEqual(en, "27.11.2026");
  assert.notEqual(en, formatDate("2026-11-27", "tr"));
});

test("invalid dates are returned unchanged", () => {
  assert.equal(formatDate("not-a-date", "tr"), "not-a-date");
});

test("prices use locale grouping and the TRY currency", () => {
  const tr = formatPrice(4000, "tr");
  assert.match(tr, /4\.000/);
  assert.match(tr, /(₺|TRY)/);

  const en = formatPrice(4000, "en");
  assert.match(en, /4,000/);
  assert.match(en, /TRY/);

  const de = formatPrice(4000, "de");
  assert.match(de, /4\.000/);
  assert.match(de, /TRY/);
});

test("formatNumber groups thousands per locale", () => {
  assert.equal(formatNumber(1234567, "tr"), "1.234.567");
  assert.equal(formatNumber(1234567, "en"), "1,234,567");
  assert.equal(formatNumber(1234567, "de"), "1.234.567");
});
