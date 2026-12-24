import RelatedStudy from "@/app/notes/RelatedStudy";
import ExamBank from "../ExamBank";
import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import { notesMetadata } from "@/app/notes/metadata";
import { aiNotes, AI_NOTES_PATH } from "@/data/notes";
export const metadata = notesMetadata(
  "AI Notes — TU CSIT 4th Semester (CSC266) | Saroj Bhandari",
  "Read six units of TU CSIT 4th semester AI notes (CSC266), with PDFs and shared-topic guidance for Far Western CSIT 5th semester and TU BCA 7th semester.",
  AI_NOTES_PATH,
);

export default function ArtificialIntelligence() {
  return <><nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes">Notes</Link> / <span aria-current="page">Artificial Intelligence</span></nav>
    <header className="detail-intro"><p className="eyebrow">TU CSIT · CSC266 · SIX UNITS</p><h1>Artificial Intelligence<br /><em>Study notes.</em></h1><p className="detail-description">AI notes for TU B.Sc. CSIT 4th semester (CSC266): foundations, agents, search, knowledge representation, machine learning, and applications.</p><p className="detail-byline">Presented by <Link href="/notes/author">Saroj Bhandari</Link></p></header>
<a className="text-link" href="#questions">Past questions by year ↓</a><br />
    <Link className="text-link" href="/notes/ai-search-visualizer">Try the AI search visualizer →</Link>
    <div className="notes-grid">{aiNotes.map(note => <Link key={note.slug} className="notes-card" href={`${AI_NOTES_PATH}/${note.slug}`}><span className="eyebrow">UNIT {note.unit} · {note.pages} PAGES</span><h2>{note.title}</h2><p>{note.description}</p><span className="notes-card-footer">Read notes &amp; PDF <span aria-hidden="true">↗</span></span></Link>)}</div>
    <ExamBank subject="artificial-intelligence"/><section className="detail-links"><h2>Worked example</h2><p><Link href={detailPages.searchExample.path}>{detailPages.searchExample.title} →</Link></p></section>
    <section className="notes-course-guide" aria-labelledby="course-guide"><h2 id="course-guide">AI notes by course and semester</h2>
      <p>These six slide sets follow CSIT CSC266 unit numbering. Use the guide below to find shared topics; the notes are teaching resources, not official university publications or a guarantee of complete exam coverage.</p>
      <h3>TU CSIT 4th semester AI notes</h3><p>Tribhuvan University’s CSC266 Artificial Intelligence course covers agents, search, knowledge representation, machine learning, and AI applications. Use the six units above for revision alongside the <a href="https://tuiost.edu.np/storage/download/csit-corrected167.pdf">official TU CSIT syllabus</a>.</p>
      <h3>Far Western University CSIT 5th semester AI notes</h3><p>The published FWU 2074 syllabus lists Artificial Intelligence (CSIT.312) in the fifth semester. Use these notes for overlapping concepts and compare the topics with the <a href="https://cdc.fwu.edu.np/assets/uploads/curriculum/syllabus-1665988864-gsms.pdf">official Far Western University syllabus</a>. FWU-specific unit-by-unit coverage has not been verified.</p>
      <h3>TU BCA 7th semester AI notes</h3><p>The published TU BCA syllabus lists Artificial Intelligence (CACS410) in semester VII. These notes can support shared topics such as search, logic, neural networks, NLP, and expert systems. BCA unit numbering differs: check the <a href="https://portal.tu.edu.np/downloads/BCA_Syllabus-compressed_compre_2024_01_30_18_33_22.pdf">published BCA syllabus</a> and the <a href="https://fohss.tu.edu.np/downloads?category=352">faculty’s syllabus updates</a> for your batch.</p>
      <h3>BIT and other AI courses</h3><p>Browse by topic and compare with your own syllabus. Course names, codes, semesters, and required depth can differ between universities and curriculum versions.</p>
    </section><RelatedStudy subject="artificial-intelligence" current={AI_NOTES_PATH} /></>;
}
