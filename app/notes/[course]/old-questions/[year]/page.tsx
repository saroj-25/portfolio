import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { examYears, subjects, practice } from "@/data/examYears";
import { notesMetadata } from "@/app/notes/metadata";
import { SITE_URL } from "@/data/seo";
import s from "./year.module.css";

type Props = { params: Promise<{ course: string; year: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return examYears.map(({ course, year }) => ({ course, year }));
}

async function getPaper(params: Props["params"]) {
  const { course, year } = await params;
  const paper = examYears.find((p) => p.course === course && p.year === year);
  if (!paper) notFound();
  const name = subjects[course];
  const [topics, exercise, solution] = practice[course][year];
  const title =
    (paper.program.startsWith("FWU") ? "" : "TU ") +
    paper.program +
    " " +
    name +
    " " +
    paper.date +
    " Old Questions & Solutions";
  const description =
    "Practice " +
    paper.program +
    " " +
    name +
    " from " +
    paper.date +
    ". " +
    topics +
    " with worked answers and a revision exercise by Saroj Bhandari.";
  return { ...paper, name, title, description, topics, exercise, solution };
}
export async function generateMetadata({ params }: Props) {
  const p = await getPaper(params);
  return notesMetadata(p.title, p.description, p.path);
}
export default async function YearPage({ params }: Props) {
  const p = await getPaper(params);
  const base = "/notes/" + p.course;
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
        <Link href={base + "#questions"}>{p.name}</Link> / {p.date}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          {p.program.startsWith("FWU") ? "" : "TU · "}
          {p.program} · {p.date}
        </p>
        <h1>
          {p.name} old questions and solutions · {p.date}
        </h1>
        <p className="detail-description">{p.topics}</p>
        <p className="detail-byline">
          {p.rows.length} adapted{" "}
          {p.rows.length === 1 ? "question" : "questions"} · Worked solutions by{" "}
          <Link href="/#about">Saroj Bhandari</Link>
        </p>
      </header>
      {p.rows.map((r, i) => (
        <article
          key={r.question}
          className={s.question}
          id={"question-" + (i + 1)}
        >
          <p className="eyebrow">
            QUESTION {i + 1} / {p.rows.length}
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
          <h3>Worked solution</h3>
          <p>{r.answer}</p>
          {r.example && (
            <pre tabIndex={0}>
              <code>{r.example}</code>
            </pre>
          )}
        </article>
      ))}
      <section className="note-practice">
        <p className="eyebrow">EXTRA PRACTICE</p>
        <h2>{p.exercise}</h2>
        <details>
          <summary>Check your answer</summary>
          <p>{p.solution}</p>
        </details>
      </section>
      <nav className="notes-course-guide" aria-label="Other exam years">
        <h2>More {p.name} practice</h2>
        <div className="note-reader-actions">
          {examYears
            .filter((e) => e.course === p.course && e.year !== p.year)
            .map((e) => (
              <Link key={e.path} href={e.path}>
                {e.program} {e.date}
              </Link>
            ))}
        </div>
        <Link href={base}>Study {p.name} notes →</Link>
      </nav>
    </>
  );
}
