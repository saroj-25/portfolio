import Link from "next/link";
import { fwuStudyPath, fwuSubjectPdf } from "@/data/fwuStudy";
import { syllabi, syllabusPath, type University } from "@/data/syllabi";
import { notesMetadata } from "./metadata";
import s from "./syllabus.module.css";

const startPages = {
  tu: [
    9, 11, 14, 16, 18, 20, 22, 24, 26, 28, 31, 33, 35, 38, 41, 44, 47, 50, 53,
    55, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 79, 81, 83, 85, 87, 89, 91,
    94, 96, 98, 100, 102, 105, 107, 109, 116, 118, 120, 122, 124, 126, 128, 130,
    135, 138, 140, 142, 144, 146, 148, 150, 153, 155, 158, 160,
  ],
  fwu: [
    9, 13, 19, 22, 27, 35, 39, 44, 46, 50, 56, 62, 67, 72, 77, 82, 90, 97, 103,
    109, 114, 121, 128, 133, 138, 143, 148, 153, 159, 164, 169, 174, 179, 184,
    188, 194, 199, 204, 207, 212, 217, 222, 227, 232, 236, 242, 248, 253, 256,
    261, 266, 271, 276, 281, 286, 292, 297, 301, 306, 311,
  ],
};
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
        {key.startsWith("CSIT.") ? (
          <Link href={fwuStudyPath(key)}>FWU subject notes →</Link>
        ) : notes[key] ? (
          <Link href={"/notes/" + notes[key]}>Notes ↗</Link>
        ) : (
          <small>Coming soon</small>
        )}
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
