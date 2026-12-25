import { programs, semesters } from "./study";
import { subjectSyllabus } from "./syllabusPages";
import { scans } from "./scans";
export const syllabusFolders = programs.map((p) => ({
  ...p,
  subjects: semesters.filter((t) => t.program.id === p.id).flatMap((t) =>
    t.subjects.map((c) => {
      const slug = (c.code + " " + c.title).toLowerCase()
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return { ...c, slug, semester: t.term.semester, pdf: subjectSyllabus(p.id, c.code),
        path: "/notes/syllabus/" + p.id + "/" + slug };
    })
  ),
}));
export function questionPdf(program: string, course: string, year: string) {
  if (program !== "FWU CSIT") return undefined;
  const scan = scans.find((s) => s.starts[course] !== undefined && s.title.startsWith(year));
  return scan ? "/notes/question-pdfs/" + scan.id + "/" + course + ".pdf" : undefined;
}
