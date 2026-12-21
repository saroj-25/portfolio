import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/programmingCourses";
import { notesMetadata } from "../../metadata";
import NoteReader from "@/components/NoteReader";
import { References, Resource } from "../resources";
import ArrayTrace from "./ArrayTrace";

type Props = { params: Promise<{ course: string; unit: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.flatMap((c) =>
    c.units.map((u) => ({ course: c.slug, unit: u.slug })),
  );
}
async function lesson(params: Props["params"]) {
  const { course, unit } = await params;
  const c = courses.find((c) => c.slug === course);
  if (!c) notFound();
  const i = c.units.findIndex((u) => u.slug === unit);
  if (i < 0) notFound();
  const u = c.units[i];
  const base = "/notes/" + course;
  return {
    c,
    u,
    i,
    base,
    path: base + "/" + unit,
    title:
      u.title +
      " — " +
      (course === "data-structures-and-algorithms" ? "DSA" : c.name) +
      " Unit " +
      (i + 1) +
      " Notes",
  };
}
export async function generateMetadata({ params }: Props) {
  const { title, u, path } = await lesson(params);
  return notesMetadata(title + " | Saroj Bhandari", u.summary, path);
}
export default async function UnitPage({ params }: Props) {
  const { c, u, i, base, path, title } = await lesson(params);
  const prev = c.units[i - 1],
    next = c.units[i + 1];
  return (
    <>
      <Resource
        title={title}
        description={u.summary}
        path={path}
        file={u.file}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> / <Link href={base}>{c.name}</Link> /
        Unit {i + 1}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {c.name.toUpperCase()} · UNIT {i + 1} OF {c.units.length}
        </p>
        <h1>{u.title}</h1>
        <p className="detail-description">{u.summary}</p>
        <p className="detail-byline">
          By <Link href="/#about">Saroj Bhandari</Link> · {u.pages} pages ·{" "}
          <a href="#practice">Practice question ↓</a>
        </p>
        {(u.slug === "lists" || u.slug === "searching") && (
          <p className="note-reader-help">
            The original PDF cover says Unit {u.slug === "lists" ? 3 : 2}. This
            collection follows the lecture file order, placing {u.title} in Unit{" "}
            {i + 1}.
          </p>
        )}
        <NoteReader file={u.file} title={u.title} />
      </header>
      {u.slug === "arrays" && <ArrayTrace />}
      <section className="note-practice lesson-check" id="practice">
        <p className="eyebrow">TRY IT YOURSELF</p>
        <h2>{u.question}</h2>
        <details>
          <summary>Show answer</summary>
          <p>{u.answer}</p>
        </details>
      </section>
      {u.slug === "graphs" && (
        <Link className="text-link" href="/notes/ai-search-visualizer">
          Run BFS and DFS step by step →
        </Link>
      )}
      {u.slug === "algorithms" && (
        <Link
          className="text-link"
          href="/notes/design-and-analysis-of-algorithms"
        >
          Explore algorithm analysis →
        </Link>
      )}
      <nav aria-label="Unit navigation" className="detail-footer">
        {prev && <Link href={base + "/" + prev.slug}>← {prev.title}</Link>}
        <Link href={base}>All units</Link>
        {next && <Link href={base + "/" + next.slug}>{next.title} →</Link>}
      </nav>
      <section className="notes-course-guide">
        <References course={c} />
      </section>
    </>
  );
}
