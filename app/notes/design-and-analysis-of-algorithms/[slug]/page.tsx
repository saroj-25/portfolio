import RelatedStudy from "@/app/notes/RelatedStudy";
import LectureBoard from "../../LectureBoard";
import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { daaNotes, DAA_NOTES_PATH } from "@/data/daaNotes";
import { SITE_URL } from "@/data/seo";
import NoteReader from "@/components/NoteReader";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return daaNotes.map(note => ({ slug: note.slug })); }
async function getNote(params: Props["params"]) { const { slug } = await params; const note = daaNotes.find(note => note.slug === slug); if (!note) notFound(); return note; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNote(params);
  const title = `${note.title} Notes — TU CSIT 5th Sem DAA Unit ${note.unit} | Saroj Bhandari`;
  const url = `${DAA_NOTES_PATH}/${note.slug}`;
  return { title, description: note.description, alternates: { canonical: url }, openGraph: { title, description: note.description, url, type: "article", images: [{ url: "/image/profile.webp", alt: "Saroj Bhandari" }] }, twitter: { card: "summary", title, description: note.description, images: ["/image/profile.webp"] } };
}
export default async function Note({ params }: Props) {
  const note = await getNote(params);
  const url = `${SITE_URL}${DAA_NOTES_PATH}/${note.slug}`;
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "LearningResource", "@id": `${url}#resource`, url, name: note.title, description: note.description, inLanguage: "en", learningResourceType: "Lecture notes", educationalLevel: "Undergraduate", teaches: note.topics, author: { "@type": "Person", name: "Saroj Bhandari", "@id": `${SITE_URL}/#person` }, encoding: { "@type": "MediaObject", contentUrl: `${SITE_URL}${note.file}`, encodingFormat: "application/pdf" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Notes", item: `${SITE_URL}/notes` }, { "@type": "ListItem", position: 2, name: "Design and Analysis of Algorithms", item: `${SITE_URL}${DAA_NOTES_PATH}` }, { "@type": "ListItem", position: 3, name: note.title, item: url }] }
  ] };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes">Notes</Link> / <Link href={DAA_NOTES_PATH}>DAA</Link> / <span aria-current="page">Unit {note.unit}</span></nav>
    <article><header className="detail-intro"><p className="eyebrow">TU CSIT 5TH SEM · CSC325 / CSC314 · UNIT {note.unit}</p><h1>{note.title}</h1><p className="detail-description">{note.description}</p><p className="detail-byline">Presented by <Link href="/notes/author">Saroj Bhandari</Link> · {note.pages} pages · PDF {note.size}</p><a href="#read-notes">Jump to PDF reader ↓</a></header>
    <section id="read-notes"><h2>Read the PDF notes</h2><p className="note-reader-help">These original PDFs restrict copying and editing. Read the webpage summary below or open the PDF to study the full notes.</p><NoteReader file={note.file} title={note.title} /></section>
    <LectureBoard note={note} />
    <nav className="detail-contents" aria-label="On this page"><strong>In this unit</strong>{note.sections.map((section, i) => <a href={`#topic-${i}`} key={section.title}>{section.title}</a>)}<a href="#practice">Practice prompt</a><a href="#read-notes">PDF notes</a></nav>
    <section><h2>Topics covered</h2><ul className="note-topics">{note.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></section>
    {note.sections.map((section, i) => <section key={section.title} id={`topic-${i}`}><h2>{section.title}</h2><p>{section.text}</p></section>)}
    <section id="practice" className="note-practice"><p className="eyebrow">TRY IT YOURSELF</p><h2>Check your understanding</h2><p>{note.exercise}</p><p className="note-reader-help">A supplementary practice prompt to use alongside the notes.</p></section>
    {note.unit === 7 && <section><h2>Supplement: number theory worked examples</h2><p>Additional explanations of extended Euclid and modular equations, supplied as a 19-page ChatGPT conversation export. Use it alongside the main unit and verify worked calculations.</p><NoteReader file="/notes/daa/number-theory-worked-examples.pdf" title="Number theory worked examples" /></section>}
    <section className="detail-links"><h2>Continue learning</h2>
      {["greedy-algorithms", "dynamic-programming", "backtracking"].includes(note.slug) && <p><Link href={detailPages.knapsackExample.path}>{detailPages.knapsackExample.title} →</Link></p>}
      <p><Link href={`${DAA_NOTES_PATH}#course-guide`}>Course guide: TU and Far Western CSIT 5th semester</Link></p><ul>{daaNotes.filter(other => other.slug !== note.slug).map(other => <li key={other.slug}><Link href={`${DAA_NOTES_PATH}/${other.slug}`}>Unit {other.unit}: {other.title}</Link></li>)}</ul></section></article><RelatedStudy subject="design-and-analysis-of-algorithms" current={DAA_NOTES_PATH + "/" + note.slug} /></>;
}
