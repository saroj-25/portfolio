import { tuCsitPapers } from "./tuCsitPapers";
import { fwuPapers } from "./fwuPapers";
import { bcaPapers } from "@/data/bcaPapers";
import { examYears } from "./examYears";
import { examSemester } from "./paperGroups";
import { programs, courses } from "./study";
import { fwuSubjects } from "./fwuStudy";
import { scans } from "./scans";
import { bcaRevision } from "./bcaRevision";
import bca from "./bcaStudy.json";

export const normalizeSubject = (s: string) =>
  s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const questionCatalog = programs.map((program) => {
  const papers = examYears.filter((p) => p.program === program.exam);
  const subjects = Array.from(new Set(papers.map((p) => p.course))).map((course) => {
    const years = papers.filter((p) => p.course === course);
    const name = years[0].name;
    const semester = examSemester(program.exam, course) ?? 0;
    const path = "/notes/questions/" + program.id + "/" + course;
    const copies = program.id === "fwu-csit"
      ? scans.filter((scan) => scan.starts[course] !== undefined).map((scan) => ({
          path: scan.path + "#page-" + scan.starts[course], title: scan.title,
        }))
      : [];
    return { course, name, semester, path, years, copies };
  });
  if (program.id === "tu-bca") {
    for (const upload of bcaPapers) {
      if (subjects.some(s => s.course === upload.course)) continue;
      const { course, name, semester } = upload;
      subjects.push({ course, name, semester, path: "/notes/questions/tu-bca/" + course, years: [], copies: [] });
    }
    for (const course of bca) {
      const courseSlug = course.slug || normalizeSubject(course.title);
      if (subjects.some((s) => s.course === courseSlug || normalizeSubject(s.name) === normalizeSubject(course.title))) continue;
      subjects.push({
        course: courseSlug, name: course.title, semester: course.semester,
        path: "/notes/questions/tu-bca/" + courseSlug, years: [], copies: [],
      });
    }
  }
  if (program.id === "tu-csit") {
    for (const upload of tuCsitPapers) {
      if (subjects.some(s => s.course === upload.course)) continue;
      const { course, name, semester } = upload;
      subjects.push({ course, name, semester, path: "/notes/questions/tu-csit/" + course, years: [], copies: [] });
    }
  }
  if (program.id === "fwu-csit") {
    for (const upload of fwuPapers) {
      if (subjects.some(s => s.course === upload.course)) continue;
      const { course, name, semester } = upload;
      subjects.push({ course, name, semester, path: "/notes/questions/fwu-csit/" + course, years: [], copies: [] });
    }
  }
  const catalog = subjects.map(subject => {
    const upload = (program.id === "tu-bca" ? bcaPapers : program.id === "fwu-csit" ? fwuPapers : program.id === "tu-csit" ? tuCsitPapers : [])
      .find(p => p.course === subject.course);
    const files = upload?.papers;
    const semester = upload && subject.course !== "c-programming" ? upload.semester : subject.semester;
    const hasPractice = program.id === "tu-bca" && !!bcaRevision[subject.course];
    return { ...subject, semester, files, hasPractice, available: !!files?.length || subject.years.length > 0 || hasPractice };
  });
  catalog.sort((a, b) => a.semester - b.semester || a.name.localeCompare(b.name));
  const semesters = Array.from(new Set(catalog.map((subject) => subject.semester))).map((number) => ({
    number,
    slug: "semester-" + number,
    name: number ? "Semester " + number : "Other papers",
    path: "/notes/questions/" + program.id + "/semester-" + number,
    subjects: catalog.filter((subject) => subject.semester === number),
  }));
  return { ...program, subjects: catalog, semesters };
});

export function subjectQuestions(program: string, code: string, title: string) {
  const group = questionCatalog.find((p) => p.id === program);
  if (!group) return undefined;
  const bare = code.replace(/^BCA /, "");
  const slug = courses[bare] ??
    (program === "tu-bca" ? bca.find((c) => c.code === bare)?.slug : undefined) ??
    (program === "fwu-csit" ? fwuSubjects.find((c) => c.code === bare)?.subject : undefined);
  return group.subjects.find((s) => s.course === slug) ??
    group.subjects.find((s) => normalizeSubject(s.name) === normalizeSubject(title));
}
