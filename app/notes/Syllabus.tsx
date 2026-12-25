import Link from "next/link";
import { fwuSubjectPdf } from "@/data/fwuStudy";
import { syllabi, syllabusPath, type University } from "@/data/syllabi";
import { notesMetadata } from "./metadata";
import s from "./syllabus.module.css";
import { startPages } from "@/data/syllabusPages";
import { SubjectQuestions } from "./SubjectQuestions";


const hours: Record<string, number> = {
  "CSIT.114": 4,
  "CSIT.124": 4,
  "CSIT.326": 2,
  "CSIT.422": 4,
  CSC476: 6,
};

const code = (line: string) => line.split(" ")[0];
const credits = (line: string) => hours[code(line)] ?? 3;
export function syllabusMeta(id: University) {
  const u = syllabi[id];
  return notesMetadata(
    id.toUpperCase() + " BSc CSIT Syllabus | All 8 Semesters & PDF",
    u.name +
      " B.Sc. CSIT syllabus (" +
      u.edition +
      " BS). Find semester-wise subjects, course codes, credit hours, electives, study notes and the full syllabus PDF.",
    syllabusPath(id),
  );
}
function Course({
  line,
  pdf,
  page,
}: {
  line: string;
  pdf: string;
  page: number;
}) {
  const key = code(line);
  return (
    <li>
      <span>
        <small>{key}</small>
        <a href={key.startsWith("CSIT.") ? fwuSubjectPdf(key) : pdf + "#page=" + page}>{line.slice(key.length + 1)} ↗</a>
        {key.startsWith("CSIT.") && (
          <small>
            <a href={fwuSubjectPdf(key)} target="_blank" rel="noreferrer">View PDF ↗</a>
            {" · "}
            <a href={fwuSubjectPdf(key)} download={key.toLowerCase().replaceAll(".", "-") + "-syllabus.pdf"}>Download PDF ↓</a>
          </small>
        )}
        <small>
          Detailed syllabus · p. {page}
          {key === "CSIT.423.3"
            ? " · Listed as Network Security in the detailed outline."
            : ""}
        </small>{" "}
        <SubjectQuestions program={key.startsWith("CSIT.") ? "fwu-csit" : "tu-csit"} code={key} title={line.slice(key.length + 1)} />
      </span>
      <strong>{credits(line)} cr</strong>
    </li>
  );
}
export default function Syllabus({ id }: { id: University }) {
  const u = syllabi[id],
    other = id === "tu" ? "fwu" : "tu";
  const terms = u.semesters.map((courses, i) => {
    const groups = u.electives.filter((g) => g.semester === i + 1);
    const total =
      courses.reduce((sum, line) => sum + credits(line), 0) +
      groups.reduce((sum, g) => sum + (g.label === "IV & V" ? 6 : 3), 0);
    return { courses, groups, total };
  });
  const lines = terms.flatMap((t) => [
    ...t.courses,
    ...t.groups.flatMap((g) => g.options),
  ]);
  if (lines.length !== startPages[id].length)
    throw new Error("Check syllabus PDF pages for " + id);
  return (
    <>
      <header className="detail-intro">
        <Link href="/notes">← Study notes</Link>
        <p className="eyebrow">
          {u.name} · {u.edition} BS ·{" "}
          {terms.reduce((sum, t) => sum + t.total, 0)} credits
        </p>
        <h1>
          {id.toUpperCase()} BSc CSIT <em>Syllabus</em>
        </h1>
        <p className="detail-description">
          {u.summary} Select a subject to open its detailed syllabus in the
          university PDF.
        </p>
        <div className="note-reader-actions">
          <a href={id === "fwu" ? "/notes/fwu-syllabus/bsccsit-2074.pdf" : u.pdf}>Full syllabus PDF ↗</a>
          <Link href={syllabusPath(other)}>
            {other.toUpperCase()} syllabus →
          </Link>
          <Link
            href={"/notes/tu-questions" + (id === "fwu" ? "#fwu" : "#csit")}
          >
            Past questions →
          </Link>
        </div>
        <p className="detail-byline">
          Based on the {u.edition} BS edition{" "}
          {id === "fwu"
            ? "published by FWU"
            : "published by TU’s Institute of Science and Technology"}
          . Check your batch and elective availability with your college.
        </p>
      </header>
      <nav className={s.jump} aria-label="Jump to semester">
        {terms.map((_, i) => (
          <a key={i} href={"#semester-" + (i + 1)}>
            Sem {i + 1}
          </a>
        ))}
      </nav>
      <div className="notes-grid">
        {terms.map(({ courses, groups, total }, i) => (
          <section
            className={"notes-card " + s.term}
            key={i}
            id={"semester-" + (i + 1)}
          >
            <p className="eyebrow">{total} CREDIT HOURS</p>
            <h2>Semester {i + 1}</h2>
            <Link href={"/notes/semester/" + id + "-csit-" + (i + 1)}>
              Semester {i + 1} notes and revision →
            </Link>
            <ul>
              {courses.map((line) => (
                <Course
                  key={line}
                  line={line}
                  pdf={u.pdf}
                  page={startPages[id][lines.indexOf(line)]}
                />
              ))}
            </ul>
            {groups.map((g) => (
              <details key={g.label}>
                <summary>
                  Elective {g.label} · choose{" "}
                  {g.label === "IV & V" ? "two" : "one"}
                </summary>
                <ul>
                  {g.options.map((line) => (
                    <Course
                      key={line}
                      line={line}
                      pdf={u.pdf}
                      page={startPages[id][lines.indexOf(line)]}
                    />
                  ))}
                </ul>
              </details>
            ))}
            {
              <Link
                className="notes-card-footer"
                href={
                  "/notes/tu-questions#" +
                  (id === "fwu" ? "" : "csit-") +
                  "semester-" +
                  (i + 1)
                }
              >
                Semester {i + 1} questions →
              </Link>
            }
          </section>
        ))}
      </div>
    </>
  );
}
