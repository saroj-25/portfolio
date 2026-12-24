import { notFound } from "next/navigation";
import Link from "next/link";
import { fwuStudyPath } from "@/data/fwuStudy";
import { semesters } from "@/data/study";
import { notesMetadata } from "../../metadata";
import { SITE_URL } from "@/data/seo";
import s from "../../study.module.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return semesters.map(({ slug }) => ({ slug }));
}
async function find(params: Props["params"]) {
  const { slug } = await params;
  return semesters.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const x = await find(params);
  return notesMetadata(
    x.title + " | Syllabus, study notes and old questions",
    "Study " +
      x.title +
      " with " +
      x.subjects
        .slice(0, 3)
        .map((c) => c.title)
        .join(", ") +
      ", selected exam questions and revision hints.",
    x.path,
  );
}
export default async function Semester({ params }: Props) {
  const x = await find(params);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: x.title,
            url: SITE_URL + x.path,
            about: x.subjects.map((c) => c.title),
            inLanguage: "en",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/notes">← Study library</Link>
      <h1>{x.title}</h1>
      <div className={s.row}>
        <Link href={x.program.path}>Full {x.program.name} syllabus</Link>
        <Link href={"/notes/tu-questions#" + x.term.id}>
          All semester {x.term.semester} questions
        </Link>
      </div>
      <nav className={s.row} aria-label="Semester">
        {semesters
          .filter((t) => t.program.id === x.program.id)
          .map((t) => (
            <Link
              key={t.slug}
              aria-current={t.slug === x.slug ? "page" : undefined}
              href={t.path}
            >
              Sem {t.term.semester}
            </Link>
          ))}
      </nav>
      <section className={s.panel}>
        <h2>Subjects and study notes</h2>
        <p>
          {x.program.id === "tu-bca"
            ? "TU 2025 curriculum. Earlier exam papers may place a subject in a different semester."
            : "Check the semester syllabus for available elective choices."}
        </p>
        {x.subjects.map((c) => (
          <div key={c.code}>
            <div className={s.row}>
              <strong>
                {c.code} · {c.title}
              </strong>
              <Link href={c.href}>Syllabus</Link>
              {x.program.id === "fwu-csit" ? (
                <Link href={fwuStudyPath(c.code)}>FWU subject notes →</Link>
              ) : c.slug ? (
                <Link href={"/notes/" + c.slug}>Study notes</Link>
              ) : (
                <span className="notes-coming-soon">Coming soon</span>
              )}
            </div>
            {c.note && <p>{c.note}</p>}
          </div>
        ))}
      </section>
      <section className={s.panel}>
        <h2>Important questions for revision</h2>
        <p>
          Try answering aloud before opening each hint. These are selected past
          questions, not predictions.
        </p>
        {x.term.courses
          .flatMap((list) => list[0].rows.slice(0, 3))
          .map((q) => (
            <details key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
              {q.example && <pre>{q.example}</pre>}
            </details>
          ))}
      </section>
      <section className={s.panel}>
        <h2>Old questions by year</h2>
        {x.term.courses.map((list) => (
          <div className={s.row} key={list[0].course}>
            <strong>{list[0].name}</strong>
            {list.map((p) => (
              <Link key={p.path} href={p.path}>
                {p.date}
              </Link>
            ))}
          </div>
        ))}
        {x.term.scans.length > 0 && (
          <div className={s.row}>
            Exam collections{" "}
            {x.term.scans.map((p) => (
              <Link key={p.path} href={p.path}>
                {p.title}
              </Link>
            ))}
          </div>
        )}
      </section>
      <div className={s.row}>
        <Link href="/notes/practice">MCQs and viva practice</Link>
        <Link href="/notes/tu-questions">All exam papers</Link>
        <Link href="/notes/guides">Degree guides</Link>
      </div>
    </>
  );
}
