import RelatedStudy from "@/app/notes/RelatedStudy";
import LectureBoard from "../../LectureBoard";
import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { aiNotes, AI_NOTES_PATH } from "@/data/notes";
import { SITE_URL } from "@/data/seo";
import NoteReader from "@/components/NoteReader";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return aiNotes.map(note => ({ slug: note.slug })); }
async function getNote(params: Props["params"]) { const { slug } = await params; const note = aiNotes.find(note => note.slug === slug); if (!note) notFound(); return note; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNote(params);
  const title = `${note.title} Notes — TU CSIT 4th Sem AI Unit ${note.unit} | Saroj Bhandari`;
  const url = `${AI_NOTES_PATH}/${note.slug}`;
  return { title, description: note.description, alternates: { canonical: url }, openGraph: { title, description: note.description, url, type: "article", images: [{ url: "/image/profile.webp", alt: "Saroj Bhandari" }] }, twitter: { card: "summary", title, description: note.description, images: ["/image/profile.webp"] } };
}
export default async function Note({ params }: Props) {
  const note = await getNote(params);
  const url = `${SITE_URL}${AI_NOTES_PATH}/${note.slug}`;
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "LearningResource", "@id": `${url}#resource`, url, name: note.title, description: note.description, inLanguage: "en", learningResourceType: "Lecture notes", educationalLevel: "Undergraduate", teaches: note.topics, author: { "@type": "Person", name: "Saroj Bhandari", "@id": `${SITE_URL}/#person` }, encoding: { "@type": "MediaObject", contentUrl: `${SITE_URL}${note.file}`, encodingFormat: "application/pdf" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Notes", item: `${SITE_URL}/notes` }, { "@type": "ListItem", position: 2, name: "Artificial Intelligence", item: `${SITE_URL}${AI_NOTES_PATH}` }, { "@type": "ListItem", position: 3, name: note.title, item: url }] }
  ] };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes">Notes</Link> / <Link href={AI_NOTES_PATH}>AI</Link> / <span aria-current="page">Unit {note.unit}</span></nav>
    <article><header className="detail-intro"><p className="eyebrow">TU CSIT 4TH SEM · CSC266 · UNIT {note.unit}</p><h1>{note.title}</h1><p className="detail-description">{note.description}</p><p className="detail-byline">Presented by <Link href="/notes/author">Saroj Bhandari</Link> · {note.pages} pages · PDF {note.size}</p><a href="#read-notes">Jump to PDF reader ↓</a></header>
    <section id="read-notes"><h2>Read the lecture slides</h2><NoteReader file={note.file} title={note.title} /></section>
    <LectureBoard note={note} />
    {note.slug === "search-algorithms" && <Link className="text-link" href="/notes/ai-search-visualizer">Try the AI search visualizer →</Link>}
    <nav className="detail-contents" aria-label="On this page"><strong>In this unit</strong>{note.sections.map((section, i) => <a href={`#topic-${i}`} key={section.title}>{section.title}</a>)}<a href="#practice">Practice prompt</a><a href="#read-notes">PDF slides</a></nav>
    <section><h2>Topics covered</h2><ul className="note-topics">{note.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></section>
    {note.sections.map((section, i) => <section key={section.title} id={`topic-${i}`}><h2>{section.title}</h2><p>{section.text}</p></section>)}
    <section id="practice" className="note-practice"><p className="eyebrow">TRY IT YOURSELF</p><h2>Check your understanding</h2><p>{note.exercise}</p><p className="note-reader-help">A supplementary practice prompt to use alongside the lecture slides.</p></section>
    <section className="detail-links"><h2>Continue learning</h2>
      {note.slug === "search-algorithms" && <p><Link href={detailPages.searchExample.path}>{detailPages.searchExample.title} →</Link></p>}
      <p><Link href={`${AI_NOTES_PATH}#course-guide`}>Course guide: TU CSIT, Far Western CSIT, and BCA AI notes</Link></p><ul>{aiNotes.filter(other => other.slug !== note.slug).map(other => <li key={other.slug}><Link href={`${AI_NOTES_PATH}/${other.slug}`}>Unit {other.unit}: {other.title}</Link></li>)}</ul></section></article><RelatedStudy subject="artificial-intelligence" current={AI_NOTES_PATH + "/" + note.slug} /></>;
}
