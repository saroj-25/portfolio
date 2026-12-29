export type ExamFile = {
  year: string;
  file: string;
  path: string;
  original?: string;
  pages?: number;
  note?: string;
  topics?: string;
  questions?: string[][];
  scanText?: string;
  scanSource?: string;
  caution?: string;
  term?: number;
  printedCode?: string;
};

export function paperLabel(year: string): string {
  if (year === "archive") return "Older paper collection";
  if (year === "repeated-questions") return "Repeated questions";
  if (year.endsWith("-word")) return paperLabel(year.slice(0, -5)) + " · Word copy";
  if (/^\d{4}-set-[a-z]$/.test(year)) return paperLabel(year.slice(0, 4)) + " · Set " + year.slice(-1).toUpperCase();
  if (year.endsWith("-set-a")) return year.slice(0, -6) + " · Set A";
  if (year.endsWith("-set-b")) return year.slice(0, -6) + " · Set B";
  if (year.startsWith("archive-")) return "Collection · " + year.slice(8).replace("-", "–");
  if (/^20[6-8][0-9]$/.test(year)) return year + " BS";
  if (year === "undated") return "Year unconfirmed";
  if (year === "2021-set-a") return "2021 · Set A";
  if (year === "2021-set-b") return "2021 · Set B";
  return year.replace("-objective", " · Objective");
}
