// Paste into the Google Sheet: Extensions > Apps Script. Setup steps are in README.md.
// The web app URL is the only key to this script, so keep it private.
function doPost(e) {
  const { header, row } = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetById(0);
    if (sheet.getLastRow() === 0) sheet.appendRow(header);
    // A leading apostrophe keeps text as typed, so a name like "=1+1" never runs as a formula.
    sheet.appendRow(row.map((v) => (typeof v === "string" ? "'" + v : v)));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("saved");
}
