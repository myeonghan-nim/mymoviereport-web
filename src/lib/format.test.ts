import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDate, releaseLabel, scoreLabel } from "./format.ts";

test("formatDate writes a date as year.month.day", () => {
  assert.equal(formatDate("2019-12-18"), "2019.12.18");
});

test("formatDate uses the Korean day for a timestamp", () => {
  assert.equal(formatDate("2026-12-24T15:30:00Z"), "2026.12.25");
});

test("releaseLabel names a missing release date", () => {
  assert.equal(releaseLabel(null), "개봉일 미정");
  assert.equal(releaseLabel(undefined), "개봉일 미정");
  assert.equal(releaseLabel("2019-11-21"), "2019.11.21");
});

test("scoreLabel reads zero as no rating", () => {
  assert.equal(scoreLabel(0), "평점 없음");
  assert.equal(scoreLabel(8.07), "8.1");
  assert.equal(scoreLabel(10), "10.0");
});
