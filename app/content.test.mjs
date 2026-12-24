import assert from "node:assert/strict";
import { test } from "node:test";
import { resultFor, tenDigitPhone } from "./content.ts";

const answers = (steps) =>
  Array.from({ length: 10 }, (_, i) => (i < steps ? "a" : "b"));

test("result follows the number of step answers", () => {
  const names = [0, 3, 4, 6, 7, 10].map((n) => resultFor(answers(n)).name);
  assert.deepEqual(names, [
    "Right-learning",
    "Right-learning",
    "Balanced",
    "Balanced",
    "Left-learning",
    "Left-learning",
  ]);
});

test("phone keeps exactly 10 digits", () => {
  for (const p of [
    "9747922228",
    "97479 22228",
    "+91 97479-22228",
    "09747922228",
  ]) {
    assert.equal(tenDigitPhone(p), "9747922228");
  }
  assert.equal(tenDigitPhone("9147922228"), "9147922228");
  for (const p of ["", "974792222", "97479222281"])
    assert.equal(tenDigitPhone(p), null);
});
