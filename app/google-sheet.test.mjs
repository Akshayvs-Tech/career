import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

test("sheet script writes the header once and keeps text as text", () => {
  const rows = [];
  const sheet = {
    getLastRow: () => rows.length,
    appendRow: (r) => rows.push([...r]),
  };
  const context = vm.createContext({
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({ getSheetById: () => sheet }),
      flush() {},
    },
    ContentService: { createTextOutput: (text) => text },
  });
  vm.runInContext(readFileSync("google-sheet.gs", "utf8"), context);
  const post = (row) =>
    context.doPost({
      postData: {
        contents: JSON.stringify({ header: ["Name", "Steps"], row }),
      },
    });

  assert.equal(post(["=1+1", 3]), "saved");
  post(["Asha", 7]);
  assert.deepEqual(rows, [
    ["Name", "Steps"],
    ["'=1+1", 3],
    ["'Asha", 7],
  ]);
});
