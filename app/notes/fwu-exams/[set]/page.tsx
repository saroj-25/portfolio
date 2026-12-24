import { scanStatus, scanLabel } from "@/data/scanReview";
import texts from "@/data/scanText.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { scans } from "@/data/scans";
import { examYears } from "@/data/examYears";
import { notesMetadata } from "../../metadata";
import ExamReader from "../../ExamReader";
type Props = { params: Promise<{ set: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return scans.map((s) => ({ set: s.id }));
}
async function getSet(params: Props["params"]) {
  const { set } = await params;
  const paper = scans.find((s) => s.id === set) ?? notFound();
  return {
    ...paper,
    name: "FWU CSIT semester " + paper.semester + " · " + paper.title,
  };
}
export async function generateMetadata({ params }: Props) {
  const p = await getSet(params);
  return notesMetadata(
    p.name + " | Exam questions",
    "Read all " +
      p.pages +
      " scanned pages of " +
      p.name +
      " on this site. Select a page and zoom in to study diagrams.",
    p.path,
  );
}
export default async function Exam({ params }: Props) {
  const p = await getSet(params);
  const chapters = Object.entries(p.starts)
    .map(([course, page]) => {
      const e = examYears.find(
        (e) =>
          e.program === "FWU CSIT" &&
          e.course === course &&
          e.rows.some((r) => r.year === p.title.slice(0, 4)),
      )!;
      return { name: e.name, path: e.path, page: page! };
    })
    .sort((a, b) => a.page - b.page);
  return (
    <>
      <Link href={"/notes/tu-questions#semester-" + p.semester}>
        ← Semester {p.semester} questions
      </Link>
      <h1>{p.name}</h1>
      <Link href={"/notes/semester/fwu-csit-" + p.semester}>
        FWU semester {p.semester} study notes and syllabus →
      </Link>
      <ExamReader
        id={p.id}
        pages={p.pages}
        title={p.name}
        chapters={chapters}
        texts={texts[p.id as keyof typeof texts]}
      />
      <details className="notes-course-guide">
        <summary style={{ cursor: "pointer" }}>
          Read all {p.pages} pages as text
        </summary>
        <p>
          Text is automatically extracted unless marked checked. Low-confidence
          pages are marked for comparison with the original image. Check
          diagrams, equations and ambiguous words against the scans.
        </p>
        {texts[p.id as keyof typeof texts].map((text, i) => (
          <section key={i}>
            <h3>
              <a href={"#page-" + (i + 1)}>View scan · Page {i + 1} ↑</a>
            </h3>
            <small>{scanLabel(scanStatus(p.id, i + 1))}</small>
            <p style={{ whiteSpace: "pre-wrap" }}>{text}</p>
          </section>
        ))}
      </details>
      {chapters.length > 0 && (
        <>
          <h2>Worked examples</h2>
          <div className="note-reader-actions">
            {chapters.map((c) => (
              <Link key={c.path} href={c.path}>
                {c.name}
              </Link>
            ))}
          </div>
        </>
      )}
      <h2>More from semester {p.semester}</h2>
      <nav className="note-reader-actions">
        {scans
          .filter((s) => s.semester === p.semester && s.id !== p.id)
          .map((s) => (
            <Link key={s.path} href={s.path}>
              {s.title}
            </Link>
          ))}
      </nav>
    </>
  );
}
