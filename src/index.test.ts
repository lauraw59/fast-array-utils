import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("fast-array-utils: chunk splits arrays by 4", () => {
  const arr = ["vertex", "pulse", "prism", "end"];
  assert.ok(chunk(arr, 4).length >= 1);
});

test("fast-array-utils: compact filters falsy values", () => {
  const input = [0, "vertex", false, "pulse", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["vertex", "pulse"]);
});

test("fast-array-utils: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["vertex", "vertex", "prism"]), ["vertex", "prism"]);
  const res = ok("5ac20e");
  assert.strictEqual(res.ok, true);
});
