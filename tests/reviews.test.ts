import test from "node:test";
import assert from "node:assert/strict";
import {
  latestReviews,
  maskName,
  relativeReviewDate,
} from "../src/lib/reviews.ts";

test("maskName keeps only initials", () => {
  assert.equal(maskName("Nazife Çakmak"), "N. Ç.");
  assert.equal(maskName("Hakan Dagistan"), "H. D.");
  assert.equal(maskName("Miki.k"), "M.");
  assert.equal(maskName("  Ali   Çakmak "), "A. Ç.");
});

test("latestReviews returns the newest reviews first", () => {
  const reviews = latestReviews(3);
  assert.equal(reviews.length, 3);
  for (let i = 1; i < reviews.length; i += 1) {
    assert.ok(reviews[i - 1].daysAgo <= reviews[i].daysAgo);
  }
});

test("relativeReviewDate is locale-aware", () => {
  assert.match(relativeReviewDate(5, "tr"), /5/);
  assert.match(relativeReviewDate(5, "en"), /5/);
  assert.match(relativeReviewDate(60, "de"), /2/);
  assert.match(relativeReviewDate(60, "ru"), /2/);
});
