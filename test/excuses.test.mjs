import { test } from "node:test";
import assert from "node:assert/strict";
import { excuses, nextExcuse } from "../src/excuses.mjs";

test("there are at least two excuses", () => {
  assert.ok(excuses.length >= 2);
});

test("every pick is a valid index", () => {
  for (let i = 0; i < 1000; i++) {
    const n = nextExcuse(undefined);
    assert.ok(Number.isInteger(n) && n >= 0 && n < excuses.length);
  }
});

test("the same excuse never shows twice in a row", () => {
  // A random source that keeps landing on the same spot, as Math.random sometimes will.
  const stuck = () => 0.5;
  const first = nextExcuse(undefined, stuck);
  const second = nextExcuse(first, stuck);
  assert.notEqual(
    second,
    first,
    "pressing 'Another excuse' showed the same one again",
  );
});

test("works at the edges of the random range", () => {
  for (const r of [0, 0.999999]) {
    for (let previous = 0; previous < excuses.length; previous++) {
      const n = nextExcuse(previous, () => r);
      assert.ok(n >= 0 && n < excuses.length);
      assert.notEqual(n, previous);
    }
  }
});
