import RelatedStudy from "@/app/notes/RelatedStudy";
import { JavaTopicTypes } from "@/app/notes/AdvancedJavaTopics";
import { javaTopics } from "@/data/javaTopics";
import { SqlLesson } from "../SemesterGuide";
import TeachingBoard from "./TeachingBoard";
import LectureBoard from "../../LectureBoard";
import board from "@/data/javaBoard.json";
import transcripts from "@/data/javaText.json";
import dsa from "@/data/dsa.json";
import Dsa from "./Dsa";
import java from "@/data/javaLessons.json";
import JavaDemo from "./JavaDemo";
import Lessons from "./Lessons";
import content from "@/data/cLessons.json";
import CPractice from "../CPractice";
import "../c-course.css";
import { bcaUnits, practiceCode } from "@/data/bcaC";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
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
  const { title, u, path, c } = await lesson(params);
  if (c.slug === "multimedia" || c.slug === "dbms")
    return notesMetadata(
      title +
        " | " +
        (c.slug === "dbms"
          ? "BCA & CSIT 4th Semester"
          : "BCA 8th & CSIT 5th Semester"),
      u.summary,
      path,
    );
  if (c.slug === "data-structures-and-algorithms") {
    const names = dsa
      .filter((t) => t.unit === u.slug)
      .map((t) => t.title)
      .join(", ");
    return notesMetadata(
      (u.slug === "graphs" ? "Graphs, MST and Dijkstra" : u.title) +
        " | DSA Notes for BCA & CSIT",
      "Study " +
        names +
        " with step-by-step visuals, worked complexity, lecture PDFs and code in C, Java and Python.",
      path,
    );
  }
  if (c.slug === "advanced-java") {
    const unit = java[u.slug as keyof typeof java];
    const topic = javaTopics[u.slug];
    return notesMetadata(
      (topic?.title ?? unit.searchTitle) + " | Saroj Bhandari",
      topic?.description ?? unit.description,
      path,
    );
  }
  return notesMetadata(title + " | Saroj Bhandari", u.summary, path);
}
export default async function UnitPage({ params }: Props) {
  const { c, u, base, path, title, prev, next, isC, group, label } =
    await lesson(params);
  if (c.slug === "data-structures-and-algorithms") {
    const order = ["introduction","stacks","queues","lists","linked-lists","recursion","trees","sorting","searching","graphs","algorithms"];
    const slug = u.slug === "introduction" ? "introduction" : u.slug;
    permanentRedirect("/notes/dsa/tu/bca/unit-" + (order.indexOf(slug) + 1 || 1));
  }
  if (isC) permanentRedirect(group ? "/notes/bca-102/unit-" + group.number : "/notes/c-programming");
  const demos =
    c.slug === "data-structures-and-algorithms"
      ? dsa.filter((t) => t.unit === u.slug)
      : undefined;
  const slug = u.slug as keyof typeof board;
  const j =
    c.slug === "advanced-java" ? java[u.slug as keyof typeof java] : undefined;
  const items = isC ? content[u.slug as keyof typeof content] : j?.items;
  const practice = isC ? practiceCode[u.slug] : undefined;
  return (
    <>
      <Resource
        title={title}
        description={j?.description ?? u.summary}
        topics={
          demos?.map((t) => t.title) ?? j?.items.map((item) => item.title)
        }
        path={path}
        file={"file" in u ? u.file : undefined}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> / <Link href={base}>{c.name}</Link> /
        {label}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {j && "BCA 6TH SEMESTER · CACS354 · "}
          {c.name.toUpperCase()} · {label.toUpperCase()}{" "}
          {(!isC || group) && "OF " + (isC ? bcaUnits.length : c.units.length)}
        </p>
        <h1>{j ? "Advanced Java · " + u.title + " Notes" : u.title}</h1>
        <p className="detail-description">{u.summary}</p>
        <p className="detail-byline">
          By <Link href="/notes/author">Saroj Bhandari</Link> ·{" "}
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
        {(j || demos || c.slug === "dbms" || c.slug === "multimedia") && (
          <h2>Lecture notes</h2>
        )}
        {"file" in u && <NoteReader file={u.file} title={u.title} />}
      </header>
      {j && <JavaTopicTypes unit={u.slug}/>}
      {!j && "file" in u && (
        <LectureBoard
          note={u}
          examples={demos?.flatMap((t) =>
            Object.entries(t.codes).map(([language, code]) => ({
              title: t.title + " · " + language,
              question: t.task,
              code,
              output: t.out,
              why: t.extra,
            })),
          )}
        />
      )}
      {isC && items && (
        <>
        <h2>Lecture notes</h2>
        <Lessons key={u.slug} items={items} graphics={u.slug === "graphics"} />
        <details className="c-classroom-board">
          <summary>Open classroom teaching board</summary>
        <TeachingBoard
          key={u.slug}
          cards={content[u.slug as keyof typeof content]}
          items={items}
          unit={{
            name: u.title,
            pages: items.length,
            chapters: Object.fromEntries(items.map((e, i) => [i + 1, e.title])),
            prompts: Object.fromEntries(
              items.map((e, i) => [i + 1, e.question]),
            ),
            explain: [],
          }}
        />
        </details>
        </>
      )}
      {c.slug === "dbms" &&
        (u.slug === "creating-tables" || u.slug === "querying-data") && (
          <section className="notes-course-guide">
            <h2>SQL practice · Units 5 and 6</h2>
            <p>
              Work through the Sailors, Boats and Reserves tables. Predict which
              sailors remain after a left join, then compare your query with the
              worksheet.
            </p>
            <NoteReader
              file="/notes/dbms/sql-practice.pdf"
              title="SQL practice for Units 5 and 6"
            />
          </section>
        )}
      {c.slug === "dbms" && u.slug === "querying-data" && <SqlLesson />}
      {demos && (
        <>
          <nav className="note-topics" aria-label="Visual lessons">
            {demos.map((t, i) => (
              <a key={t.title} href={"#concept-" + (i + 1)}>
                {t.lab ? "Lab " + t.lab + " · " : ""}
                {t.title} ↓{" "}
              </a>
            ))}
          </nav>
          {demos.map((t, i) => (
            <Dsa key={t.title} topic={t} number={i + 1} />
          ))}
          <Link className="text-link" href={base + "#labs"}>
            All eight DSA labs →
          </Link>
        </>
      )}
      {j && (
        <>
          <TeachingBoard
            key={slug}
            unit={board[slug]}
            slug={slug}
            items={j.items}
            text={transcripts[slug]}
          />
          <p>
            <Link href={base + "#questions"}>
              Advanced Java past questions by year →
            </Link>
          </p>
          <JavaDemo key={u.slug} steps={j.steps} title={j.demo} />
          <div className="c-lab">
            <b>Run the examples</b>
            <p>{j.setup}</p>
          </div>
        </>
      )}
      {!isC && items && (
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
      {j && (
        <div className="c-lab" id="lab-assignment">
          <h3>Lab assignment</h3>
          <p>{j.lab}</p>
        </div>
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
      {isC && group && (
        <Link href={"/notes/bca-102/unit-" + group.number}>
          BCA-102 Unit {group.number} practice and viva →
        </Link>
      )}
      <RelatedStudy subject={c.slug} current={path} />
    </>
  );
}
