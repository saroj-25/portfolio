import uploads from "./fwuExamUploads.json";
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
