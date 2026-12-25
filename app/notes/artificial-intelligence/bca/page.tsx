import Link from "next/link";
import { bcaAi, BCA_AI_PATH, BCA_AI_SYLLABUS } from "@/data/bcaAi";
import { notesMetadata } from "@/app/notes/metadata";
export const metadata = notesMetadata("TU BCA 7th Semester AI Notes CACS410 | Saroj Bhandari",
  "Read TU BCA CACS410 Artificial Intelligence notes in six syllabus-ordered units with examples and practice questions.", BCA_AI_PATH);
export default function Page() {
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/artificial-intelligence">Artificial Intelligence</Link> / TU BCA</nav>
    <header className="detail-intro"><p className="eyebrow">TU BCA · SEMESTER VII · CACS410</p>
      <h1>Artificial Intelligence notes for BCA</h1>
      <p>Six units organized by the published TU BCA syllabus. These are original study summaries.</p>
      <a href={BCA_AI_SYLLABUS}>Published TU BCA syllabus ↗</a>
    </header>
    <div className="notes-grid">{bcaAi.map(u => <Link className="notes-card" key={u.slug} href={u.path}>
      <span className="eyebrow">UNIT {u.unit}</span><h2>{u.title}</h2><p>{u.answer}</p><span className="notes-card-footer">Read unit →</span>
    </Link>)}</div>
  </>;
}
