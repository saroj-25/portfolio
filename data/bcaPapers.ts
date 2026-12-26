import type { ExamFile } from "./paperLabel";
import transcripts from "./bcaTranscripts.json";
import uploads from "./bcaUploads.json";
import { cProgrammingPdfs } from "./cProgrammingPdfs";
import { dbmsPapers } from "./dbmsPapers";

export { paperLabel, type ExamFile } from "./paperLabel";

type CoursePapers = {
  course: string;
  name: string;
  semester: number;
  code: string;
  papers: ExamFile[];
};

export const bcaPapers: CoursePapers[] = [
  { course: "c-programming", name: "C Programming", semester: 2, code: "CACS 151", papers: cProgrammingPdfs },
  { course: "dbms", name: "DBMS", semester: 4, code: "CACS 255", papers: dbmsPapers },
  ...[...uploads, ...transcripts].map(({ papers, ...info }) => ({
    ...info,
    papers: papers.map(({ year, pages, ...details }) => {
      const base = "/notes/exams/bca/" + info.course + "-" + year;
      return {
        year, pages, ...details, file: base + ".pdf",
        path: "/notes/questions/tu-bca/" + info.course + "/" + year,
        original: "word" in details && details.word ? base + ".docx" : undefined,
      };
    }),
  })),
];
