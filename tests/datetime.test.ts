import test from "node:test";
import assert from "node:assert/strict";
import { addDays, formatDate, isPast } from "../src/lib/datetime.ts";

test("addDays moves forward and backward across boundaries", () => {
  assert.equal(addDays("2026-11-27", 3), "2026-11-30");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-01-01", -1), "2025-12-31");
  assert.equal(addDays("2026-11-27", 0), "2026-11-27");
});

test("isPast treats far-past dates as past and far-future dates as future", () => {
  assert.equal(isPast("2000-01-01", "00:00"), true);
  assert.equal(isPast("2999-12-31", "23:59"), false);
});

test("formatDate defaults to the Turkish layout", () => {
  assert.equal(formatDate("2026-11-27"), "27.11.2026");
  assert.equal(formatDate("2026-11-27", "tr"), "27.11.2026");
});
