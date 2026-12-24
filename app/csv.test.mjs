import assert from "node:assert/strict";
import { test } from "node:test";
import { csvRow } from "./csv.ts";

test("quotes commas and quotes", () => {
  assert.equal(csvRow(["Asha, K", 'the "one"']), '"Asha, K","the ""one"""\r\n');
});

test("neutralises spreadsheet formulas", () => {
  assert.equal(csvRow(["=1+1", "a=b"]), `"'=1+1","a=b"\r\n`);
});
