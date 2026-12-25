import { syllabi } from "./syllabi";
import content from "./fwuNotes.json";
import { examYears } from "./examYears";

const pages = [
  9, 13, 19, 22, 27, 35, 39, 44, 46, 50, 56, 62, 67, 72, 77, 82, 90, 97, 103,
  109, 114, 121, 128, 133, 138, 143, 148, 153, 159, 164, 169, 174, 179, 184,
  188, 194, 199, 204, 207, 212, 217, 222, 227, 232, 236, 242, 248, 253, 256,
  261, 266, 271, 276, 281, 286, 292, 297, 301, 306, 311,
];
const aliases: Record<string, string> = {
  "CSIT.115": "c-programming",
  "CSIT.121": "data-structures-and-algorithms",
  "CSIT.215": "operating-systems",
  "CSIT.222": "data-communication-and-networks",
  "CSIT.223": "dbms",
  "CSIT.311": "design-and-analysis-of-algorithms",
  "CSIT.314": "system-simulation-and-modeling",
  "CSIT.412": "advanced-java",
  "CSIT.416.1": "data-mining-and-warehousing",
  "CSIT.425.2": "e-governance",
};
const shared = new Set([
  "c-programming",
  "data-structures-and-algorithms",
  "dbms",
  "design-and-analysis-of-algorithms",
  "artificial-intelligence",
  "advanced-java",
]);
export const fwuSubjectPdf = (code: string) =>
  "/notes/fwu-syllabus/" + code.toLowerCase().replaceAll(".", "-") + ".pdf";
export const fwuStudyPath = (code: string) =>
  "/notes/fwu-subjects/" + code.toLowerCase().replaceAll(".", "-");
export const fwuSubjects = syllabi.fwu.semesters
  .flatMap((core, index) => [
    ...core.map((line) => ({ line, elective: undefined, semester: index + 1 })),
    ...syllabi.fwu.electives
      .filter((group) => group.semester === index + 1)
      .flatMap((group) =>
        group.options.map((line) => ({
          line,
          elective: group.label,
          semester: index + 1,
        })),
      ),
  ])
  .map(({ line, elective, semester }, index) => {
    if (!pages[index]) throw new Error("Missing FWU syllabus page");
    const [code, ...rest] = line.split(" ");
    const name = rest.join(" ").replace(/ \(3 theory \+ 1 practical\)$/, "");
    const subject =
      aliases[code] ??
      name
        .toLowerCase()
        .replace(/\+\+/g, "pp")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "");
    return {
      code,
      name,
      elective,
      semester,
      subject,
      path: fwuStudyPath(code),
      slug: code.toLowerCase().replaceAll(".", "-"),
      source: fwuSubjectPdf(code),
      sharedPath: shared.has(subject) ? "/notes/" + subject : undefined,
      ...content[code as keyof typeof content],
      papers: examYears.filter(
        (p) => p.program === "FWU CSIT" && p.course === subject,
      ),
    };
  });
