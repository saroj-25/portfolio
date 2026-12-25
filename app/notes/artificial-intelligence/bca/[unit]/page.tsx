import Link from "next/link";
import { notFound } from "next/navigation";
import { bcaAi, bcaAiExamples, BCA_AI_PATH, BCA_AI_SYLLABUS } from "@/data/bcaAi";
import { notesMetadata } from "@/app/notes/metadata";
import { SITE_URL } from "@/data/seo";

type Props = { params: Promise<{ unit: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return bcaAi.map(u => ({ unit: "unit-" + u.unit })); }
async function get(params: Props["params"]) {
  const { unit } = await params;
  return bcaAi.find(u => "unit-" + u.unit === unit) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const u = await get(params);
  return notesMetadata(u.title + " | TU BCA AI CACS410 Unit " + u.unit, u.answer, u.path);
}
export default async function Page({ params }: Props) {
  const u = await get(params);
  const schema = { "@context": "https://schema.org", "@type": "LearningResource", name: u.title,
    url: SITE_URL + u.path, description: u.answer, inLanguage: "en", learningResourceType: "Lecture notes",
    educationalLevel: "Undergraduate", teaches: u.sections.map(s => s.title),
    author: { "@type": "Person", name: "Saroj Bhandari", url: SITE_URL + "/notes/author" } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <nav className="detail-breadcrumb"><Link href={BCA_AI_PATH}>TU BCA AI notes</Link> / Unit {u.unit}</nav>
    <article className="detail-intro">
      <p className="eyebrow">TU BCA · CACS410 · UNIT {u.unit}</p><h1>{u.title}</h1>
      <p className="detail-description">{u.answer}</p>
      {u.sections.map(s => <section key={s.title}><h2>{s.title}</h2><p>{s.text}</p></section>)}
      <section><h2>{bcaAiExamples[u.unit - 1].title}</h2><p>{bcaAiExamples[u.unit - 1].text}</p></section>
      <section className="note-practice"><h2>Practice question</h2><p>{u.question}</p>
        <details><summary>Show hint</summary><p>{u.hint}</p></details>
      </section>
      <p><a href={BCA_AI_SYLLABUS}>TU syllabus reference ↗</a></p>
    </article>
    <nav className="note-reader-actions" aria-label="Unit navigation">
      {u.unit > 1 && <Link href={bcaAi[u.unit - 2].path}>← Previous unit</Link>}
      <Link href={BCA_AI_PATH}>All units</Link>
      {u.unit < bcaAi.length && <Link href={bcaAi[u.unit].path}>Next unit →</Link>}
    </nav>
  </>;
}
