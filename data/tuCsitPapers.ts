import uploads from "./tuCsitExamUploads.json";
import type { ExamFile } from "./paperLabel";

type CoursePapers = { course: string; name: string; semester: number; code: string; papers: ExamFile[] };
export const tuCsitPapers: CoursePapers[] = [];
for (const upload of uploads) {
  let course = tuCsitPapers.find(c => c.course === upload.course);
  if (!course) {
    course = { course: upload.course, name: upload.name, semester: upload.semester, code: upload.printedCode, papers: [] };
    tuCsitPapers.push(course);
  }
  course.papers.push({ ...upload, path: "/notes/questions/tu-csit/" + upload.course + "/" + upload.year });
}
for (const course of tuCsitPapers) course.papers.sort((a, b) => b.year.localeCompare(a.year));
