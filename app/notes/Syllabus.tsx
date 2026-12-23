import Link from "next/link";
import { syllabi, syllabusPath, type University } from "@/data/syllabi";
import { notesMetadata } from "./metadata";
import s from "./syllabus.module.css";

const hours: Record<string, number> = {
  "CSIT.114": 4,
  "CSIT.124": 4,
  "CSIT.326": 2,
  "CSIT.422": 4,
  CSC476: 6,
};
const notes: Record<string, string> = {
  CSC115: "c-programming",
  "CSIT.115": "c-programming",
  CSC211: "data-structures-and-algorithms",
  "CSIT.121": "data-structures-and-algorithms",
  CSC265: "dbms",
  "CSIT.223": "dbms",
  CSC266: "artificial-intelligence",
  "CSIT.312": "artificial-intelligence",
  CSC325: "design-and-analysis-of-algorithms",
  "CSIT.311": "design-and-analysis-of-algorithms",
  CSC330: "multimedia",
  CSC419: "advanced-java",
  "CSIT.412": "advanced-java",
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
function Course({ line }: { line: string }) {
  const key = code(line);
  return (
    <li>
      <span>
        <small>{key}</small>
        {line.slice(key.length + 1)}{" "}
        {notes[key] && <Link href={"/notes/" + notes[key]}>Notes ↗</Link>}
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
        <p className="detail-description">{u.summary}</p>
        <div className="note-reader-actions">
          <a href={u.pdf}>Full syllabus PDF ↗</a>
          <Link href={syllabusPath(other)}>
            {other.toUpperCase()} syllabus →
          </Link>
          <Link href={"/notes/tu-questions" + (id === "fwu" ? "#fwu" : "")}>
            Past questions →
          </Link>
        </div>
        <p className="detail-byline">
          Based on the {u.edition} BS edition{" "}
          {id === "fwu"
            ? "shared on Google Drive"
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
            <ul>
              {courses.map((line) => (
                <Course key={line} line={line} />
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
                    <Course key={line} line={line} />
                  ))}
                </ul>
              </details>
            ))}
            {id === "fwu" && (
              <Link
                className="notes-card-footer"
                href={"/notes/tu-questions#semester-" + (i + 1)}
              >
                Semester {i + 1} questions →
              </Link>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
