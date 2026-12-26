import OpenSubject from "./OpenSubject";
import { SubjectQuestions } from "../SubjectQuestions";
import InlinePdf from "../InlinePdf";
import { subjectSyllabus } from "@/data/syllabusPages";
import { bcaUnits } from "@/data/bcaC";
import Link from "next/link";
import courses from "@/data/bcaStudy.json";

import { notesMetadata } from "../metadata";
import s from "../syllabus.module.css";
const current = "/notes/syllabus/tu-bca.pdf",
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
          <Link href="/notes/projects/tu-bca">BCA project guidance →</Link>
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
                    <InlinePdf file={subjectSyllabus("tu-bca", c.code)!}
                      title={n <= 2 ? "View detailed syllabus" : "View course table"} />
                    {c.code !== "102" && c.prior > 0 && (
                      <a href={earlier + "#page=" + c.prior}>
                        Earlier subject outline · p. {c.prior} ↗
                      </a>
                    )}
                    <SubjectQuestions program="tu-bca" code={c.code} title={c.title} />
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
