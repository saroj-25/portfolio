import { scans } from "./scans";
import { examYears } from "./examYears";
import additions from "./pastPapers.json";
import other from "./semesterPapers.json";

export const programs = {
  BCA: "TU BCA",
  CSIT: "TU BSc CSIT",
  "FWU CSIT": "FWU BSc CSIT",
};
export type Program = keyof typeof programs;
export const semesterId = (program: string, n: number) =>
  (program === "FWU CSIT" ? "" : program.toLowerCase() + "-") + "semester-" + n;
const semesterByCourse: Record<string, Record<string, number>> = {
  BCA: {
    "c-programming": 2,
    "data-structures-and-algorithms": 3,
    dbms: 4,
    "advanced-java": 6,
    "artificial-intelligence": 7,
    multimedia: 8,
  },
  CSIT: {
    "c-programming": 1,
    "data-structures-and-algorithms": 3,
    dbms: 4,
    "artificial-intelligence": 4,
    "design-and-analysis-of-algorithms": 5,
    multimedia: 5,
    "advanced-java": 7,
  },
};
export function examSemester(program: string, course: string) {
  return (
    semesterByCourse[program]?.[course] ??
    [...other, ...additions.rows].find(
      (r) => r.program === program && r.subject === course,
    )?.semester
  );
}
export const paperGroups = Object.entries(programs).map(([program, name]) => ({
  program,
  name,
  terms: Array.from({ length: 8 }, (_, index) => {
    const semester = index + 1;
    const papers = examYears.filter(
      (p) =>
        p.program === program && examSemester(program, p.course) === semester,
    );
    const courses = Array.from(new Set(papers.map((p) => p.course))).map(
      (course) => papers.filter((p) => p.course === course),
    );
    return {
      semester,
      courses,
      id: semesterId(program, semester),
      scans:
        program === "FWU CSIT"
          ? scans.filter((s) => s.semester === semester)
          : [],
    };
  }),
}));
