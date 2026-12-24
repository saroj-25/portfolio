import PaperSearch from "../PaperSearch";
import Link from "next/link";
import { notesMetadata } from "../metadata";
import { programs } from "@/data/study";
import { paperGroups } from "@/data/paperGroups";
import s from "../syllabus.module.css";
export const metadata = notesMetadata(
  "TU BCA, TU CSIT and FWU CSIT old questions by semester",
  "Browse past papers by program, semester, subject and year. Open hints or full FWU exam scans.",
  "/notes/tu-questions",
);
export default function Questions() {
  return (
    <>
      <header className="detail-intro">
        <Link href="/notes">← Study library</Link>
        <h1>Old questions by semester</h1>
        <p className="detail-description">
          Choose your program, then select a year under a subject to read hints.
        </p>
        <nav className={s.jump} aria-label="Programs">
          {paperGroups.map((g) => (
            <a
              key={g.program}
              href={"#" + g.program.split(" ")[0].toLowerCase()}
            >
              {g.name}
            </a>
          ))}
        </nav>
      </header>
      <PaperSearch />
      {paperGroups.map((g) => (
        <section
          key={g.program}
          className="notes-course-guide"
          id={g.program.split(" ")[0].toLowerCase()}
        >
          <h2>{g.name}</h2>
          {g.program === "BCA" && (
            <p>
              C Programming is grouped under semester 1 for BCA-102. Older C
              papers are revision material from the previous curriculum. Other
              earlier papers follow the previous course sequence. For example,
              DBMS appears in semester 4 here and semester 3 in the{" "}
              <Link href="/notes/tu-bca-syllabus">2025 BCA syllabus</Link>.
            </p>
          )}
          <nav className={s.jump} aria-label={g.name + " semesters"}>
            {g.terms.map((t) => (
              <a key={t.id} href={"#" + t.id}>
                Sem {t.semester}
              </a>
            ))}
          </nav>
          <div className="notes-grid">
            {g.terms.map((t) => (
              <section key={t.id} id={t.id} className={"notes-card " + s.term}>
                <span className="eyebrow">{g.name}</span>
                <h3>Semester {t.semester}</h3>
                <Link href={"/notes/semester/" + programs.find(p => p.exam === g.program)!.id + "-" + t.semester}>Study notes and syllabus for semester {t.semester} →</Link>
                {t.courses.map((rows) => (
                  <div key={rows[0].course} style={{ marginBlock: 10 }}>
                    <strong>
                      {rows[0].name}
                      {g.program === "BCA" && rows[0].course === "c-programming"
                        ? " · BCA-102 revision (older papers)"
                        : ""}
                    </strong>
                    <div className="note-reader-actions">
                      {rows.map((p) => (
                        <Link key={p.path} href={p.path}>
                          {p.date} →
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                {t.scans.length > 0 && (
                  <details>
                    <summary>Read exam papers here ({t.scans.length})</summary>
                    {t.scans.map((f) => (
                      <p key={f.path}>
                        <Link href={f.path} prefetch={false}>
                          {f.title} · {f.pages} pages →
                        </Link>
                      </p>
                    ))}
                  </details>
                )}
              </section>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
