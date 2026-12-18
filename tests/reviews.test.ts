import test from "node:test";
import assert from "node:assert/strict";
import {
  latestReviews,
  maskName,
  reviewDateLabel,
} from "../src/lib/reviews.ts";

test("maskName keeps only initials", () => {
  assert.equal(maskName("Nazife Çakmak"), "N. Ç.");
  assert.equal(maskName("Hakan Dagistan"), "H. D.");
  assert.equal(maskName("Miki.k"), "M.");
  assert.equal(maskName("  Ali   Çakmak "), "A. Ç.");
  assert.equal(maskName("ilker işık"), "İ. İ.");
});

test("latestReviews returns the newest reviews first", () => {
  const reviews = latestReviews(3);
  assert.equal(reviews.length, 3);
  for (let i = 1; i < reviews.length; i += 1) {
    assert.ok(reviews[i - 1].date >= reviews[i].date);
  }
});

test("reviewDateLabel shows a fixed month and year", () => {
  assert.match(reviewDateLabel("2026-12-05", "tr"), /Aralık 2026/);
  assert.match(reviewDateLabel("2026-12-05", "en"), /December 2026/);
  assert.match(reviewDateLabel("2026-10-11", "de"), /Oktober 2026/);
  assert.match(reviewDateLabel("2026-10-11", "ru"), /2026/);
});
