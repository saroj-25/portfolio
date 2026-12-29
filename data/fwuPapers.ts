import uploads from "./fwuExamUploads.json";
import scanPapers from "./fwuScanPapers.json";
import { fwuSubjects } from "./fwuStudy";
import type { ExamFile } from "./paperLabel";

type CoursePapers = { course: string; name: string; semester: number; code: string; papers: ExamFile[] };
export const fwuPapers: CoursePapers[] = [];
for (const upload of uploads) {
  const subject = fwuSubjects.find(s => s.code === upload.code);
  const collection = upload.code.match(/^semester-(\d+)-collection$/);
  if (!subject && !collection) throw new Error("Unknown FWU subject: " + upload.code);
  const course = subject?.subject ?? "semester-" + collection![1] + "-collections";
  const semester = subject?.semester ?? Number(collection![1]);
  let entry = fwuPapers.find(p => p.course === course);
  if (!entry) {
    entry = { course, name: subject?.name ?? "Semester " + semester + " paper collections", semester, code: subject?.code ?? "", papers: [] };
    fwuPapers.push(entry);
  }
  entry.papers.push({ ...upload, path: "/notes/questions/fwu-csit/" + course + "/" + upload.year });
}
for (const course of fwuPapers) course.papers.sort((a,b) => b.year.localeCompare(a.year));

// Expose searchable HTML pages for the individually available scanned papers.
for (const scan of scanPapers) {
  const subject = fwuSubjects.find(s => s.subject === scan.course);
  if (!subject) continue;
  let entry = fwuPapers.find(p => p.course === scan.course);
  if (!entry) {
    entry = { course: scan.course, name: subject.name, semester: subject.semester, code: subject.code, papers: [] };
    fwuPapers.push(entry);
  }
  const existing = entry.papers.find(p => p.year === scan.year);
  if (existing) {
    existing.scanText = scan.text;
    existing.scanSource = scan.source;
  } else {
    entry.papers.push({ year: scan.year, file: scan.file,
      path: "/notes/questions/fwu-csit/" + scan.course + "/" + scan.year,
      scanText: scan.text, scanSource: scan.source });
  }
}
for (const entry of fwuPapers) entry.papers.sort((a,b) => b.year.localeCompare(a.year));
