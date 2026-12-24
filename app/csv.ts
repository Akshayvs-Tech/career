// Quotes every cell; a leading = + - @ gets an apostrophe so Excel never runs it as a formula.
export function csvRow(cells: string[]) {
  return (
    cells
      .map((c) => `"${c.replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""')}"`)
      .join(",") + "\r\n"
  );
}
