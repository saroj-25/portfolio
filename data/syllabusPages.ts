import { syllabi, type University } from "./syllabi";
import bca from "./bcaStudy.json";
import { fwuSubjectPdf } from "./fwuStudy";
export const startPages = {
  tu: [
    9, 11, 14, 16, 18, 20, 22, 24, 26, 28, 31, 33, 35, 38, 41, 44, 47, 50, 53,
    55, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 79, 81, 83, 85, 87, 89, 91,
    94, 96, 98, 100, 102, 105, 107, 109, 116, 118, 120, 122, 124, 126, 128, 130,
    135, 138, 140, 142, 144, 146, 148, 150, 153, 155, 158, 160,
  ],
  fwu: [
    9, 13, 19, 22, 27, 35, 39, 44, 46, 50, 56, 62, 67, 72, 77, 82, 90, 97, 103,
    109, 114, 121, 128, 133, 138, 143, 148, 153, 159, 164, 169, 174, 179, 184,
    188, 194, 199, 204, 207, 212, 217, 222, 227, 232, 236, 242, 248, 253, 256,
    261, 266, 271, 276, 281, 286, 292, 297, 301, 306, 311,
  ],
};
export function subjectSyllabus(program: string, code: string): string | undefined {
  if (program === "tu-bca") {
    const c = bca.find((x) => x.code === code.replace(/^BCA /, ""));
    if (!c) return undefined;
    return c.semester <= 2 ? "/notes/syllabus/tu-bca-" + c.code + ".pdf"
      : "/notes/syllabus/tu-bca.pdf#page=" + c.page;
  }
  const id: University = program === "fwu-csit" ? "fwu" : "tu";
  if (id === "fwu") return fwuSubjectPdf(code);
  const u = syllabi[id];
  const lines = u.semesters.flatMap((courses, i) => [
    ...courses,
    ...u.electives.filter((g) => g.semester === i + 1).flatMap((g) => g.options),
  ]);
  const index = lines.findIndex((line) => line.split(" ")[0] === code);
  return index < 0 ? undefined : "/notes/syllabus/tu-csit-p" + startPages[id][index] + ".pdf";
}
