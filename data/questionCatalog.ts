import { examYears } from "./examYears";
import { examSemester } from "./paperGroups";
import { programs, courses } from "./study";
import { fwuSubjects } from "./fwuStudy";
import { scans } from "./scans";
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
    for (const course of bca) {
      const courseSlug = course.slug || normalizeSubject(course.title);
      if (subjects.some((s) => s.course === courseSlug || normalizeSubject(s.name) === normalizeSubject(course.title))) continue;
      subjects.push({
        course: courseSlug, name: course.title, semester: course.semester,
        path: "/notes/questions/tu-bca/" + courseSlug, years: [], copies: [],
      });
    }
  }
  subjects.sort((a, b) => a.semester - b.semester || a.name.localeCompare(b.name));
  const semesters = Array.from(new Set(subjects.map((subject) => subject.semester))).map((number) => ({
    number,
    slug: "semester-" + number,
    name: number ? "Semester " + number : "Other papers",
    path: "/notes/questions/" + program.id + "/semester-" + number,
    subjects: subjects.filter((subject) => subject.semester === number),
  }));
  return { ...program, subjects, semesters };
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
