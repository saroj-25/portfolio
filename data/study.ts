import { paperGroups } from "./paperGroups";
import bca from "./bcaStudy.json";
import { syllabi, syllabusPath, type University } from "./syllabi";

export const programs = [
  { id: "tu-bca", name: "TU BCA", exam: "BCA", path: "/notes/tu-bca-syllabus" },
  {
    id: "tu-csit",
    name: "TU BSc CSIT",
    exam: "CSIT",
    path: syllabusPath("tu"),
  },
  {
    id: "fwu-csit",
    name: "FWU BSc CSIT",
    exam: "FWU CSIT",
    path: syllabusPath("fwu"),
  },
];
export const courses: Record<string, string> = {
  "102": "c-programming",
  CSC115: "c-programming",
  "CSIT.115": "c-programming",
  "201": "data-structures-and-algorithms",
  CSC211: "data-structures-and-algorithms",
  "CSIT.121": "data-structures-and-algorithms",
  "202": "dbms",
  CSC265: "dbms",
  "CSIT.223": "dbms",
  "302": "artificial-intelligence",
  CSC266: "artificial-intelligence",
  "CSIT.312": "artificial-intelligence",
  "303": "advanced-java",
  CSC419: "advanced-java",
  "CSIT.412": "advanced-java",
  CSC325: "design-and-analysis-of-algorithms",
  "CSIT.311": "design-and-analysis-of-algorithms",
  CSC330: "multimedia",
};
export function semesterSubjects(
  program: (typeof programs)[number],
  n: number,
) {
  if (program.id === "tu-bca")
    return bca
      .filter((c) => c.semester === n)
      .map((c) => ({
        code: "BCA " + c.code,
        title: c.title,
        href: program.path + "#bca-" + c.code,
        slug: courses[c.code],
        note: c.note,
      }));
  const u = syllabi[program.id.split("-")[0] as University];
  return [
    ...u.semesters[n - 1],
    ...u.electives
      .filter((g) => g.semester === n)
      .flatMap((g) => g.options.map((x) => x + " (Elective " + g.label + ")")),
  ].map((line) => {
    const code = line.split(" ")[0];
    return {
      code,
      title: line.slice(code.length + 1),
      slug: courses[code],
      href: program.path + "#semester-" + n,
      note: "",
    };
  });
}
export const semesters = programs.flatMap((program) =>
  paperGroups
    .find((g) => g.program === program.exam)!
    .terms.map((term) => {
      const slug = program.id + "-" + term.semester;
      return {
        slug,
        program,
        term,
        path: "/notes/semester/" + slug,
        title: program.name + " Semester " + term.semester,
        subjects: semesterSubjects(program, term.semester),
      };
    }),
);
