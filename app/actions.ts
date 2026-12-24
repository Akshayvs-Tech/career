"use server";

import { appendFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import {
  classes,
  questions,
  resultFor,
  stepCount,
  tenDigitPhone,
  type Side,
} from "./content";
import { csvRow } from "./csv";

const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "responses.csv");

async function addToGoogleSheet(url: string, header: string[], row: unknown[]) {
  const response = await fetch(url, {
    method: "POST",
    body: JSON.stringify({ header, row }),
    signal: AbortSignal.timeout(25_000),
  });
  // Apps Script reports its own errors as a normal web page, so check for our reply.
  if ((await response.text()) !== "saved") {
    throw new Error(`Google Sheet did not save (status ${response.status})`);
  }
}

export async function submitAnswers(
  { name, klass, phone }: { name: string; klass: string; phone: string },
  answers: Side[],
) {
  // Callers can send anything here, so check at runtime.
  const cleanName =
    typeof name === "string" ? name.replace(/\s+/g, " ").trim() : "";
  if (!cleanName || cleanName.length > 100) throw new Error("Invalid name");
  const cleanPhone = typeof phone === "string" ? tenDigitPhone(phone) : null;
  if (!cleanPhone) throw new Error("Invalid phone");
  // Class is optional.
  if (klass !== "" && !classes.includes(klass)) {
    throw new Error("Invalid class");
  }
  if (
    !Array.isArray(answers) ||
    answers.length !== questions.length ||
    !answers.every((a) => a === "a" || a === "b")
  ) {
    throw new Error("Invalid answers");
  }

  const submittedAt = new Date().toLocaleString("sv-SE", {
    timeZone: "Asia/Kolkata",
  });
  const header = [
    "Submitted at",
    "Name",
    "Class",
    "Phone",
    ...questions.map((q, i) => `${i + 1}. ${q.text}`),
    "Step answers (out of 10)",
    "Result",
  ];
  const row = [
    submittedAt,
    cleanName,
    // Excel would turn a bare "+1" into the number 1.
    klass.replace("+", "Plus "),
    cleanPhone,
    ...questions.map((q, i) => q[answers[i]]),
    stepCount(answers),
    resultFor(answers).name,
  ];

  const sheetUrl = process.env.SHEET_WEBHOOK_URL;
  if (sheetUrl) return addToGoogleSheet(sheetUrl, header, row);

  // No sheet connected: save to a file on this machine instead.
  console.warn("SHEET_WEBHOOK_URL is not set, saving to data/responses.csv");
  // Sync on purpose: two people submitting together cannot interleave or both write the header.
  mkdirSync(DIR, { recursive: true });
  // The BOM makes Excel read names in Malayalam and other scripts correctly.
  appendFileSync(
    FILE,
    (existsSync(FILE) ? "" : "\uFEFF" + csvRow(header)) +
      csvRow(row.map(String)),
  );
}
