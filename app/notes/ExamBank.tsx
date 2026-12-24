import { examYears } from "@/data/examYears";
import { questions as papers } from "@/data/examYears";
import ExamFilter from "./ExamFilter";
export default function ExamBank({ subject }: { subject: string }) {
  return (
    <section
      id="questions"
      className="notes-course-guide"
      style={{ scrollMarginTop: "90px" }}
    >
      <p className="eyebrow">
        {Array.from(
          new Set(
            papers
              .filter((p) => p.subject === subject)
              .map((p) => (p.program.startsWith("FWU") ? "FWU" : "TU")),
          ),
        ).join(" & ")}{" "}
        · EXAM PRACTICE
      </p>
      <h2>Past questions and hints</h2>
      <p>
        Browse numbered questions and hints by program and year. Full-paper and
        available-written-section coverage is identified on each year page.
        Hints by Saroj Bhandari.
      </p>
      <ExamFilter
        links={examYears
          .filter((e) => e.course === subject)
          .map(({ program, date, year, path, coverage, rows }) => ({
            program,
            date,
            year,
            path,
            coverage: coverage?.coverage,
            count: rows.length,
          }))}
        rows={papers
          .filter((p) => p.subject === subject)
          .map(
            ({
              program,
              year,
              question,
              answer,
              example,
              image,
              alt,
              label,
              group,
            }) => ({
              program,
              year,
              question,
              answer,
              example,
              image,
              alt,
              label,
              group,
            }),
          )}
      />
    </section>
  );
}
