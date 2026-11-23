import type { LegalFrontMatter } from "./markdown";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12-08" -> "December 8, 2026" (no time zones involved, same on server and client). */
export function formatLegalDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

/** "Version 2.0 · Effective December 8, 2026 · Last updated November 23, 2026" */
export function legalMetaParts(doc: LegalFrontMatter): string[] {
  return [
    `Version ${doc.version}`,
    `Effective ${formatLegalDate(doc.effective)}`,
    `Last updated ${formatLegalDate(doc.updated)}`,
  ];
}
