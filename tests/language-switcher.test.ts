import test from "node:test";
import assert from "node:assert/strict";
import { nextOptionIndex } from "../src/components/LanguageSwitcher.tsx";

test("ArrowDown moves forward and wraps at the end", () => {
  assert.equal(nextOptionIndex(0, 4, "ArrowDown"), 1);
  assert.equal(nextOptionIndex(2, 4, "ArrowDown"), 3);
  assert.equal(nextOptionIndex(3, 4, "ArrowDown"), 0);
});

test("ArrowUp moves backward and wraps at the start", () => {
  assert.equal(nextOptionIndex(3, 4, "ArrowUp"), 2);
  assert.equal(nextOptionIndex(1, 4, "ArrowUp"), 0);
  assert.equal(nextOptionIndex(0, 4, "ArrowUp"), 3);
});

test("Home and End jump to the first and last option", () => {
  assert.equal(nextOptionIndex(2, 4, "Home"), 0);
  assert.equal(nextOptionIndex(0, 4, "End"), 3);
  assert.equal(nextOptionIndex(2, 4, "End"), 3);
});

test("a single option always resolves to index 0", () => {
  assert.equal(nextOptionIndex(0, 1, "ArrowDown"), 0);
  assert.equal(nextOptionIndex(0, 1, "ArrowUp"), 0);
  assert.equal(nextOptionIndex(0, 1, "Home"), 0);
  assert.equal(nextOptionIndex(0, 1, "End"), 0);
});

test("an empty list resolves safely", () => {
  assert.equal(nextOptionIndex(0, 0, "ArrowDown"), 0);
});
