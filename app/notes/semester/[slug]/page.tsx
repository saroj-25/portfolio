import { notFound } from "next/navigation";
import Link from "next/link";
import { subjectSyllabus } from "@/data/syllabusPages";
import { SubjectQuestions } from "../../SubjectQuestions";
import InlinePdf from "../../InlinePdf";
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
        <Link href="/notes/tu-questions">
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
        <h2>Subjects</h2>
        {x.subjects.map((c) => {
          const pdf = subjectSyllabus(x.program.id, c.code);
          return <div key={c.code} className={s.panel}>
            <h3>{c.code} · {c.title}</h3>
            <div className={s.row}>
              {pdf && <InlinePdf file={pdf} title="View syllabus" />}
              <SubjectQuestions program={x.program.id} code={c.code} title={c.title} />
            </div>
          </div>;
        })}
      </section>
      <Link href="/notes/tu-questions">Browse all old questions →</Link>
    </>
  );
}
