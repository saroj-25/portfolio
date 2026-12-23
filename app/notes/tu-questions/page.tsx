import additions from "@/data/pastPapers.json";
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
          Choose a subject and year for worked answers, or browse the{" "}
          <a href="#fwu">FWU CSIT semester papers ↓</a>.
        </p>
      </header>
      <div className="note-reader-actions">
        <Link href="/notes/fwu-bsccsit-syllabus">FWU BSc CSIT syllabus →</Link>
        <Link href="/notes/tu-bsccsit-syllabus">TU BSc CSIT syllabus →</Link>
      </div>
      <div className="notes-grid">
        {Object.entries(subjects).map(([slug, title]) => {
          const years = examYears.filter((e) => e.course === slug);
          return (
            <section id={slug} key={slug} className="notes-card">
              <span className="eyebrow">{years.length} PAPER SETS</span>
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
      <section
        id="fwu"
        className="notes-course-guide"
        style={{ scrollMarginTop: 100 }}
      >
        <p className="eyebrow">FAR WESTERN UNIVERSITY · CSIT</p>
        <h2>Past papers by semester</h2>
        <p>
          Choose a subject for selected questions and worked answers. Expand a
          semester’s paper list to read full scans on Google Drive. Additional
          scans are listed by their file labels.
        </p>
        <nav className="note-reader-actions" aria-label="FWU semesters">
          {additions.sets.map((_, i) => (
            <a key={i} href={"#semester-" + (i + 1)}>
              Sem {i + 1}
            </a>
          ))}
        </nav>
      </section>
      <div className="notes-grid">
        {additions.sets.map((sets, i) => {
          const solved = additions.rows.filter((r) => r.semester === i + 1);
          return (
            <section
              key={i}
              className="notes-card"
              style={{ scrollMarginTop: 100 }}
              id={"semester-" + (i + 1)}
            >
              <p className="eyebrow">FWU CSIT · {solved[0].year} BS</p>
              <h2>Semester {i + 1}</h2>
              <ul style={{ lineHeight: 1.9, paddingLeft: 18 }}>
                {solved.map((r) => (
                  <li key={r.subject}>
                    <Link
                      href={
                        examYears.find(
                          (e) =>
                            e.course === r.subject &&
                            e.program === r.program &&
                            e.year === r.year,
                        )!.path
                      }
                    >
                      {r.name} →
                    </Link>
                  </li>
                ))}
              </ul>
              <details style={{ marginTop: 18 }}>
                <summary style={{ cursor: "pointer" }}>
                  Full papers on Drive ({sets.length})
                </summary>
                {sets.map((f) => (
                  <p key={f.url}>
                    <a href={f.url}>{f.title} ↗</a>
                  </p>
                ))}
              </details>
            </section>
          );
        })}
      </div>
    </>
  );
}
