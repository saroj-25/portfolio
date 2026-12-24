import OpenSubject from "./OpenSubject";
import { bcaUnits } from "@/data/bcaC";
import Link from "next/link";
import courses from "@/data/bcaStudy.json";
import { examYears, subjects } from "@/data/examYears";
import { notesMetadata } from "../metadata";
import s from "../syllabus.module.css";
const current = "https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf",
  earlier =
    "https://portal.tu.edu.np/downloads/BCA_Syllabus-compressed_compre_2024_01_30_18_33_22.pdf";
export const metadata = notesMetadata(
  "TU BCA Syllabus 2025 | Semester 1–8 Notes & Old Questions",
  "Browse Tribhuvan University BCA subjects, syllabus PDF pages, revision notes and past questions for all eight semesters.",
  "/notes/tu-bca-syllabus",
);
const terms = Array.from({ length: 8 }, (_, i) => i + 1);
export default function Page() {
  return (
    <>
      <OpenSubject />
      <header className="detail-intro">
        <Link href="/notes">← Study library</Link>
        <p className="eyebrow">Tribhuvan University · 2025 curriculum</p>
        <h1>
          TU BCA <em>Syllabus</em>
        </h1>
        <p className="detail-description">
          Open a subject for revision notes, syllabus pages and related past
          questions. TU’s 2025 PDF includes detailed units for semesters 1–2 and
          subject tables for semesters 3–8. Earlier outlines are linked for
          comparison.
        </p>
        <div className="note-reader-actions">
          <a href={current}>2025 syllabus PDF ↗</a>
          <a href={earlier}>Earlier syllabus PDF ↗</a>
          <Link href="/notes/tu-questions#bca">
            Old questions by exam semester →
          </Link>
        </div>
      </header>
      <nav className={s.jump} aria-label="BCA semesters">
        {terms.map((n) => (
          <a key={n} href={"#semester-" + n}>
            Sem {n}
          </a>
        ))}
      </nav>
      <div className="notes-grid">
        {terms.map((n) => (
          <section
            key={n}
            className={"notes-card " + s.term}
            id={"semester-" + n}
          >
            <span className="eyebrow">TU BCA · 2025</span>
            <h2>Semester {n}</h2>
            <Link href={"/notes/semester/tu-bca-" + n}>
              Semester {n} notes and revision →
            </Link>
            {courses
              .filter((c) => c.semester === n)
              .map((c) => {
                const exams = examYears.filter(
                  (e) => e.program === "BCA" && e.course === c.slug,
                );
                return (
                  <details
                    key={c.code}
                    id={"bca-" + c.code}
                    className={s.subject}
                  >
                    <summary>
                      BCA {c.code} · {c.title}
                    </summary>
                    <strong>
                      {c.title.startsWith("Elective")
                        ? "Choose one"
                        : n <= 2
                          ? "Syllabus topics"
                          : "Suggested revision topics"}
                    </strong>
                    {c.code === "102" ? (
                      <ol>
                        {bcaUnits.map((u) => (
                          <li key={u.number}>
                            <Link href={"/notes/bca-102/unit-" + u.number}>
                              {u.title} · {u.hours} hours
                            </Link>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ol>
                        {c.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ol>
                    )}
                    <small>
                      {c.credits} {c.credits === 1 ? "credit" : "credits"} ·
                      Revision notes
                    </small>
                    <p>{c.note}</p>
                    <a href={current + "#page=" + c.page}>
                      {n <= 2 ? "Detailed syllabus" : "2025 course table"} · p.{" "}
                      {c.page} ↗
                    </a>
                    {c.code !== "102" && c.prior > 0 && (
                      <a href={earlier + "#page=" + c.prior}>
                        Earlier subject outline · p. {c.prior} ↗
                      </a>
                    )}
                    {subjects[c.slug] ? (
                      <Link href={"/notes/" + c.slug}>Full study notes →</Link>
                    ) : (
                      <small>Coming soon</small>
                    )}
                    {exams.length > 0 && (
                      <div className="note-reader-actions">
                        {c.code === "102"
                          ? "Older C papers for revision"
                          : "Past questions"}{" "}
                        {exams.map((e) => (
                          <Link key={e.path} href={e.path}>
                            {e.date}
                          </Link>
                        ))}
                      </div>
                    )}
                  </details>
                );
              })}
            {n === 8 && (
              <p>
                Earlier elective ·{" "}
                <Link href="/notes/multimedia">Multimedia System notes</Link> ·{" "}
                <a href={earlier + "#page=146"}>Syllabus ↗</a>
              </p>
            )}
            <Link
              className="notes-card-footer"
              href={"/notes/tu-questions#bca-semester-" + n}
            >
              Semester {n} old questions →
            </Link>
          </section>
        ))}
      </div>
    </>
  );
}
