import { examYears } from "@/data/examYears";
import papers from "@/data/examQuestions.json";
import ExamFilter from "./ExamFilter";
export default function ExamBank({ subject }: { subject: string }) {
  return (
    <section
      id="questions"
      className="notes-course-guide"
      style={{ scrollMarginTop: "90px" }}
    >
      <p className="eyebrow">
        {subject === "dbms" ? "TU & FWU" : "TRIBHUVAN UNIVERSITY"} · EXAM
        PRACTICE
      </p>
      <h2>Past questions and solutions</h2>
      <p>
        Selected questions adapted for revision. Years follow the papers.
        Solutions are teaching examples by Saroj Bhandari.
      </p>
      <ExamFilter
        links={examYears
          .filter((e) => e.course === subject)
          .map(({ program, date, year, path }) => ({
            program,
            date,
            year,
            path,
          }))}
        rows={papers
          .filter((p) => p.subject === subject)
          .map(({ program, year, question, answer, example, image, alt }) => ({
            program,
            year,
            question,
            answer,
            example,
            image,
            alt,
          }))}
      />
    </section>
  );
}
