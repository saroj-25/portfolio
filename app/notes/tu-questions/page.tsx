import Link from "next/link";
import { notesMetadata } from "../metadata";
import exams from "@/data/examQuestions.json";
export const metadata = notesMetadata(
  "TU BCA and CSIT exam practice by subject | Saroj Bhandari",
  "Choose a subject to study past questions by year with worked solutions, code and diagrams.",
  "/notes/tu-questions",
);
const subjects = {
  "advanced-java": "Advanced Java",
  "c-programming": "C programming",
  "data-structures-and-algorithms": "Data structures and algorithms",
  "artificial-intelligence": "Artificial intelligence",
  "design-and-analysis-of-algorithms": "Design and analysis of algorithms",
};
export default function Questions() {
  return (
    <>
      <header className="detail-intro">
        <Link href="/notes">← Study notes</Link>
        <h1>TU past questions</h1>
        <p className="detail-description">
          Choose a subject to filter questions by program and year.
        </p>
      </header>
      <div className="notes-grid">
        {Object.entries(subjects).map(([slug, title]) => {
          const rows = exams.filter((r) => r.subject === slug);
          return (
            <Link
              id={slug}
              key={slug}
              className="notes-card"
              href={"/notes/" + slug + "#questions"}
            >
              <span className="eyebrow">{rows.length} QUESTIONS</span>
              <h2>{title}</h2>
              <p>
                {Array.from(
                  new Set(rows.map((r) => r.program + " " + r.year)),
                ).join(" · ")}
              </p>
              <span className="notes-card-footer">Practice by year →</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
