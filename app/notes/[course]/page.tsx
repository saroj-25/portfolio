import RelatedStudy from "@/app/notes/RelatedStudy";
import ExamBank from "../ExamBank";
import dsa from "@/data/dsa.json";
import SemesterGuide from "./SemesterGuide";
import java from "@/data/javaLessons.json";
import CSyllabus from "./CSyllabus";
import { UniversityFolders } from "../dsa/DsaFolders";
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
  const isDsa = c.slug === "data-structures-and-algorithms";
  const isC = c.slug === "c-programming";
  const path = "/notes/" + c.slug;
  if (isDsa) return <>
    <Resource title={c.title} description={c.description} path={path} />
    <nav className="detail-breadcrumb"><Link href="/notes">Notes</Link> / DSA</nav>
    <header className="detail-intro"><p className="eyebrow">DATA STRUCTURES AND ALGORITHMS</p>
      <h1>DSA notes for TU and Far Western</h1>
      <p>Choose your university for chapter-wise lecture slides, diagrams and step-by-step algorithm traces.</p>
      <p>By <Link href="/notes/author">Saroj Bhandari</Link></p>
    </header>
    <UniversityFolders />
  </>;
  if (isC) return <>
    <Resource title={c.title} description={c.description} path={path} />
    <nav className="detail-breadcrumb"><Link href="/notes">Notes</Link> / C Programming</nav>
    <header className="detail-intro">
      <p className="eyebrow">TU BCA · BCA-102 · 2025 SYLLABUS</p>
      <h1>{c.title}</h1>
      <p>{c.description}</p>
      <p>By <Link href="/notes/author">Saroj Bhandari</Link></p>
    </header>
    <CSyllabus lessons={c.units} />
  </>;
  return (
    <>
      <Resource title={c.title} description={c.description} path={path} />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> / {c.name}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {c.slug === "advanced-java" ? (
            "CACS354 · 5 UNITS · 30 CONCEPTS"
          ) : isC ? (
            "TU BCA · 2025 SYLLABUS · 6 UNITS"
          ) : (
            <>
              {" "}
              BCA · {["multimedia", "dbms"].includes(c.slug) && "CSIT · "}
              {c.units.length} UNITS ·{" "}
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
          Prepared by <Link href="/notes/author">Saroj Bhandari</Link> ·{" "}
          <a href="#guide">Course guide and references ↓</a>
        </p>
        {c.slug === "advanced-java" && (
          <NoteReader file="/notes/advanced-java/advanced-java-complete.pdf" title="Complete Advanced Java notes" />
        )}
      </header>
      <a className="text-link" href="#questions">
        Past questions by year ↓
      </a>
      <SemesterGuide course={c.slug} />
      {isDsa && (
        <section className="notes-course-guide" id="labs">
          <h2>DSA labs</h2>
          <p>
            Choose C, Java or Python in each lab. Predict the output, step
            through the diagram and check your result.
          </p>
          <div className="notes-grid">
            {dsa
              .filter((t) => t.lab)
              .sort((a, b) => a.lab - b.lab)
              .map((t) => (
                <Link
                  key={t.lab}
                  className="notes-card"
                  href={
                    path +
                    "/" +
                    t.unit +
                    "#concept-" +
                    (1 + dsa.filter((x) => x.unit === t.unit).indexOf(t))
                  }
                >
                  <span className="eyebrow">LAB {t.lab}</span>
                  <h3>{t.title}</h3>
                </Link>
              ))}
          </div>
          <h2>Lecture notes by unit</h2>
        </section>
      )}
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
                UNIT {i + 1} ·{" "}
                {c.slug === "advanced-java"
                  ? "6 CONCEPTS"
                  : "pages" in u && u.pages + " PAGES"}
              </span>
              <h2>{u.title}</h2>
              {c.slug === "advanced-java" ? (
                <>
                  <strong>{java[u.slug as keyof typeof java].demo}</strong>
                  <p>
                    {java[u.slug as keyof typeof java].items
                      .map((e) => e.title)
                      .join(" · ")}
                  </p>
                </>
              ) : (
                <p>{u.question}</p>
              )}
              <span className="notes-card-footer">
                {isDsa
                  ? "Lecture notes and visuals →"
                  : c.slug === "advanced-java"
                    ? "Explore lessons →"
                    : "Study unit and PDF ↗"}
              </span>
            </Link>
          ))}
        </div>
      )}
      <ExamBank subject={c.slug} />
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
      <RelatedStudy subject={c.slug} current={path} />
    </>
  );
}
