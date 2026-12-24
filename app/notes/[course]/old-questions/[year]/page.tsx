import RelatedStudy from "@/app/notes/RelatedStudy";
import ExamReader from "@/app/notes/ExamReader";
import { scans } from "@/data/scans";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { examYears, subjects, practice } from "@/data/examYears";
import { notesMetadata } from "@/app/notes/metadata";
import { SITE_URL } from "@/data/seo";
import s from "./year.module.css";

import { semesterId, examSemester } from "@/data/paperGroups";
type Props = { params: Promise<{ course: string; year: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return examYears.map(({ course, slug }) => ({ course, year: slug }));
}

async function getPaper(params: Props["params"]) {
  const { course, year } = await params;
  const paper = examYears.find((p) => p.course === course && p.slug === year);
  if (!paper) notFound();
  const name = paper.name;
  const [topics, exercise, solution] = paper.legacy
    ? practice[course][year]
    : [paper.rows[0].question, "", ""];
  const title =
    (paper.program.startsWith("FWU") ? "" : "TU ") +
    paper.program +
    " " +
    name +
    " " +
    paper.date +
    (paper.coverage?.coverage === "all"
      ? " Full Paper Questions & Hints"
      : " Old Questions & Hints");
  const description =
    "Practice " +
    paper.program +
    " " +
    name +
    " from " +
    paper.date +
    ". " +
    (paper.coverage
      ? paper.rows.length + " numbered questions with original hints. "
      : "Selected revision questions. ") +
    "Hints by Saroj Bhandari. " +
    topics;
  return { ...paper, name, title, description, topics, exercise, solution };
}
export async function generateMetadata({ params }: Props) {
  const p = await getPaper(params);
  return notesMetadata(p.title, p.description, p.path);
}
export default async function YearPage({ params }: Props) {
  const p = await getPaper(params);
  const scan =
    p.program === "FWU CSIT"
      ? scans.find((s) => s.starts[p.course] && s.title.startsWith(p.year))
      : undefined;
  const base = subjects[p.course]
    ? "/notes/" + p.course
    : "/notes/tu-questions";
  const url = SITE_URL + p.path;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: p.title,
    description: p.description,
    url,
    educationalLevel: p.program,
    learningResourceType: "Exam practice",
    inLanguage: "en",
    isAccessibleForFree: true,
    teaches: p.topics,
    author: {
      "@type": "Person",
      name: "Saroj Bhandari",
      "@id": SITE_URL + "/#person",
    },
    isPartOf: {
      "@type": "LearningResource",
      name: p.name,
      url: SITE_URL + base,
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes/tu-questions">Past questions</Link> /{" "}
        <Link
          href={
            base +
            (subjects[p.course]
              ? "#questions"
              : "#" + semesterId(p.program, examSemester(p.program, p.course)!))
          }
        >
          {p.name}
        </Link>{" "}
        / {p.date}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {p.program.startsWith("FWU") ? "" : "TU · "}
          {p.program} · {p.date}
        </p>
        <h1>
          {p.name} old questions and hints · {p.date}
        </h1>
        {p.program === "BCA" && p.course === "c-programming" && (
          <p>
            Earlier exam for revision. Follow the{" "}
            <Link href="/notes/c-programming">
              2025 BCA-102 semester 1 course
            </Link>{" "}
            for current unit order.
          </p>
        )}
        {p.exercise && <p className="detail-description">{p.topics}</p>}
        {scan && (
          <div className="note-reader-actions">
            <a href="#exam">Read exam pages ↓</a>
            <a href="#question-1">Hints ↓</a>
          </div>
        )}
        <p className="detail-byline">
          {p.rows.length}{" "}
          {p.coverage ? "numbered questions" : "selected revision questions"} ·
          Hints by <Link href="/notes/author">Saroj Bhandari</Link>
        </p>
        {p.coverage && (
          <p className="notes-scope">
            {p.coverage.coverage === "written"
              ? "All available written questions (Groups B and C). The published MCQ section is missing; this is a partial paper."
              : p.coverage.scan
                ? "All numbered questions from the original scan, including optional questions and subparts."
                : "All numbered questions available from the published paper, paraphrased for revision while preserving the required tasks."}{" "}
            {p.coverage.notice}
          </p>
        )}
        {p.coverage && (
          <nav className="note-reader-actions" aria-label="Jump to questions">
            {p.rows.map((r, i) => (
              <a key={i} href={"#question-" + (i + 1)}>
                Q{r.label ?? i + 1}
              </a>
            ))}
          </nav>
        )}
      </header>
      {scan && (
        <section id="exam">
          <h2>Exam questions</h2>
          <p>
            Starts on the first page of this subject. Use Next to continue
            through the semester papers.
          </p>
          <ExamReader
            title={p.name + " " + p.date}
            pages={scan.pages}
            start={scan.starts[p.course]}
            id={scan.id}
          />
        </section>
      )}
      {p.rows.map((r, i) => (
        <article key={i} className={s.question} id={"question-" + (i + 1)}>
          <p className="eyebrow">
            {r.group ? "GROUP " + r.group + " · " : ""} QUESTION{" "}
            {r.label ?? i + 1}
          </p>
          <h2>{r.question}</h2>
          {r.image && (
            <Image
              unoptimized
              src={"/notes/questions/" + r.image}
              alt={r.alt}
              width={r.image === "dsa-2023.png" ? 634 : 583}
              height={r.image === "dsa-2023.png" ? 426 : 418}
            />
          )}
          <details className="lesson-check">
            <summary>Show hint</summary>
            <p>{r.answer}</p>
            {r.example && (
              <pre tabIndex={0}>
                <code>{r.example}</code>
              </pre>
            )}
          </details>
        </article>
      ))}
      {p.exercise && (
        <section className="note-practice">
          <p className="eyebrow">EXTRA PRACTICE</p>
          <h2>{p.exercise}</h2>
          <details>
            <summary>Check your answer</summary>
            <p>{p.solution}</p>
          </details>
        </section>
      )}
      <nav className="notes-course-guide" aria-label="Other exam years">
        <h2>Continue studying</h2>
        <div className="note-reader-actions">
          {examYears
            .filter((e) => e.course === p.course && e.path !== p.path)
            .map((e) => (
              <Link key={e.path} href={e.path}>
                {e.program} {e.date}
              </Link>
            ))}
        </div>
        <Link href={base}>
          {subjects[p.course]
            ? "Study " + p.name + " notes"
            : "Browse exam semesters"}{" "}
          →
        </Link>
      </nav>
      <RelatedStudy subject={p.course} current={p.path} program={p.program} />
    </>
  );
}
