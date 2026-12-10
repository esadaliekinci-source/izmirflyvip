import test from "node:test";
import assert from "node:assert/strict";
import { nextTrapIndex } from "../src/components/Modal.tsx";

test("Tab wraps from the last element back to the first", () => {
  assert.equal(nextTrapIndex(2, 3, false), 0);
  assert.equal(nextTrapIndex(1, 3, false), 2);
});

test("Shift+Tab wraps from the first element back to the last", () => {
  assert.equal(nextTrapIndex(0, 3, true), 2);
  assert.equal(nextTrapIndex(1, 3, true), 0);
});

test("a single focusable element stays focused", () => {
  assert.equal(nextTrapIndex(0, 1, false), 0);
  assert.equal(nextTrapIndex(0, 1, true), 0);
});

test("an empty focus set returns -1", () => {
  assert.equal(nextTrapIndex(0, 0, false), -1);
  assert.equal(nextTrapIndex(0, 0, true), -1);
});
