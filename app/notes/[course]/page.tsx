import CSyllabus from "./CSyllabus";
import "./c-course.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/programmingCourses";
import { notesMetadata } from "../metadata";
import NoteReader from "@/components/NoteReader";
import { References, Resource } from "./resources";

type Props = { params: Promise<{ course: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}
async function courseFor(params: Props["params"]) {
  const { course } = await params;
  return courses.find((c) => c.slug === course) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const c = await courseFor(params);
  return notesMetadata(
    c.title + " | Saroj Bhandari",
    c.description,
    "/notes/" + c.slug,
  );
}

export default async function CoursePage({ params }: Props) {
  const c = await courseFor(params);
  const isC = c.slug === "c-programming";
  const path = "/notes/" + c.slug;
  return (
    <>
      <Resource title={c.title} description={c.description} path={path} />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> / {c.name}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {isC ? (
            "TU BCA · 2025 SYLLABUS · 6 UNITS"
          ) : (
            <>
              {" "}
              BCA · {c.units.length} UNITS ·{" "}
              {c.units.reduce(
                (s, u) => s + ("pages" in u ? Number(u.pages) : 0),
                0,
              )}{" "}
              PAGES
            </>
          )}
        </p>
        <h1>{c.title}</h1>
        <p className="detail-description">{c.description}</p>
        <p className="detail-byline">
          Prepared by <Link href="/#about">Saroj Bhandari</Link> ·{" "}
          <a href="#guide">Course guide and references ↓</a>
        </p>
      </header>
      {isC ? (
        <CSyllabus lessons={c.units} />
      ) : (
        <div className="notes-grid">
          {c.units.map((u, i) => (
            <Link
              className="notes-card"
              key={u.slug}
              href={path + "/" + u.slug}
            >
              <span className="eyebrow">
                UNIT {i + 1} · {"pages" in u && Number(u.pages)} PAGES
              </span>
              <h2>{u.title}</h2>
              <p>{u.question}</p>
              <span className="notes-card-footer">Study unit and PDF ↗</span>
            </Link>
          ))}
        </div>
      )}
      <section className="notes-course-guide" id="guide">
        <h2>Course guide</h2>
        <p>{c.guide}</p>
        {!isC && (
          <p>
            Unit numbers follow these teaching materials. For other universities
            or syllabus revisions, compare the topics with your current course
            outline.
          </p>
        )}
        {c.slug === "advanced-java" && (
          <>
            <h3>BCA course outline · CACS354</h3>
            <NoteReader
              title="Advanced Java course outline"
              file="/notes/advanced-java/course-outline.pdf"
            />
          </>
        )}
        {c.slug === "data-structures-and-algorithms" && (
          <p>
            <Link href="/notes/ai-search-visualizer">
              Practise BFS and DFS on a graph
            </Link>{" "}
            ·{" "}
            <Link href="/notes/design-and-analysis-of-algorithms">
              Continue to DAA notes
            </Link>
          </p>
        )}
        <References course={c} />
      </section>
    </>
  );
}
