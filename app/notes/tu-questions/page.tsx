import Link from "next/link";
import { notesMetadata } from "../metadata";
import { subjects, examYears } from "@/data/examYears";
export const metadata = notesMetadata(
  "TU and FWU BCA & CSIT exam practice by subject | Saroj Bhandari",
  "Choose a subject to study past questions by year with worked solutions, code and diagrams.",
  "/notes/tu-questions",
);
export default function Questions() {
  return (
    <>
      <header className="detail-intro">
        <Link href="/notes">← Study notes</Link>
        <h1>TU and FWU past questions</h1>
        <p className="detail-description">
          Choose a subject to filter questions by program and year.
        </p>
      </header>
      <div className="notes-grid">
        {Object.entries(subjects).map(([slug, title]) => {
          const years = examYears.filter((e) => e.course === slug);
          return (
            <section id={slug} key={slug} className="notes-card">
              <span className="eyebrow">{years.length} EXAM YEARS</span>
              <h2>{title}</h2>
              <div className="note-reader-actions">
                {years.map((e) => (
                  <Link key={e.path} href={e.path}>
                    {e.program} {e.date}
                  </Link>
                ))}
              </div>
              <Link
                className="notes-card-footer"
                href={"/notes/" + slug + "#questions"}
              >
                Filter by program and year →
              </Link>
            </section>
          );
        })}
      </div>
    </>
  );
}
