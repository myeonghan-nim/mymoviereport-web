import assert from "node:assert/strict";
import { test } from "node:test";
import { arcs } from "./donut.ts";

test("arcs of nothing is empty", () => {
  assert.deepEqual(arcs([]), []);
  assert.deepEqual(arcs([0, 0]), []);
});

test("a single slice is the whole circle", () => {
  assert.deepEqual(arcs([5]), [{ start: 0, end: 1 }]);
});

test("slices follow one another in proportion", () => {
  assert.deepEqual(arcs([1, 1, 2]), [
    { start: 0, end: 0.25 },
    { start: 0.25, end: 0.5 },
    { start: 0.5, end: 1 },
  ]);
});
