import Lessons from "./Lessons";
import content from "@/data/cLessons.json";
import CPractice from "../CPractice";
import "../c-course.css";
import { bcaUnits, practiceCode } from "@/data/bcaC";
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
  const isC = course === "c-programming";
  const group = isC ? bcaUnits.find((g) => g.topics.includes(unit)) : undefined;
  const label = isC
    ? group
      ? "BCA-102 Unit " + group.number
      : "BCA-102 Supplement"
    : "Unit " + (i + 1);
  const ordered = isC
    ? bcaUnits
        .flatMap((g) => g.topics)
        .map((slug) => c.units.find((t) => t.slug === slug)!)
    : c.units;
  const position = ordered.indexOf(u);
  return {
    c,
    u,
    base,
    path: base + "/" + unit,
    group,
    label,
    isC,
    prev: ordered[position - 1],
    next: position < 0 ? undefined : ordered[position + 1],
    title:
      u.title +
      " — " +
      (course === "data-structures-and-algorithms" ? "DSA" : c.name) +
      " " +
      label +
      " Notes",
  };
}
export async function generateMetadata({ params }: Props) {
  const { title, u, path } = await lesson(params);
  return notesMetadata(title + " | Saroj Bhandari", u.summary, path);
}
export default async function UnitPage({ params }: Props) {
  const { c, u, base, path, title, prev, next, isC, group, label } =
    await lesson(params);
  const items = isC ? content[u.slug as keyof typeof content] : undefined;
  const practice = isC ? practiceCode[u.slug] : undefined;
  return (
    <>
      <Resource
        title={title}
        description={u.summary}
        path={path}
        file={"file" in u ? u.file : undefined}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> / <Link href={base}>{c.name}</Link> /
        {label}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {c.name.toUpperCase()} · {label.toUpperCase()}{" "}
          {(!isC || group) && "OF " + (isC ? bcaUnits.length : c.units.length)}
        </p>
        <h1>{u.title}</h1>
        <p className="detail-description">{u.summary}</p>
        <p className="detail-byline">
          By <Link href="/#about">Saroj Bhandari</Link> ·{" "}
          {items
            ? items.length + " concepts"
            : "pages" in u
              ? u.pages + " pages"
              : ""}{" "}
          · <a href="#practice">Practice question ↓</a>
        </p>
        {(u.slug === "lists" || u.slug === "searching") && (
          <p className="note-reader-help">
            The original PDF cover says Unit {u.slug === "lists" ? 3 : 2}. This
            collection follows the lecture file order, placing {u.title} in{" "}
            {label}.
          </p>
        )}
        {group && (
          <Link href={base + "#unit-" + group.number}>
            {label} lessons and labs →
          </Link>
        )}
        {"file" in u && <NoteReader file={u.file} title={u.title} />}
      </header>
      {items && (
        <Lessons key={u.slug} items={items} graphics={u.slug === "graphics"} />
      )}
      {u.slug === "arrays" && <ArrayTrace />}
      <section className="note-practice lesson-check" id="practice">
        <p className="eyebrow">TRY IT YOURSELF</p>
        <h2>{u.question}</h2>
        {practice && <CPractice code={practice.code} input={practice.input} />}
        <details>
          <summary>
            {practice ? "Reveal result and explanation" : "Show answer"}
          </summary>
          {practice && <pre className="c-result">{practice.output}</pre>}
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
        <Link href={group ? base + "#unit-" + group.number : base}>
          All units
        </Link>
        {next && <Link href={base + "/" + next.slug}>{next.title} →</Link>}
      </nav>
      <section className="notes-course-guide">
        <References course={c} />
      </section>
    </>
  );
}
