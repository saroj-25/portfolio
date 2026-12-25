import Link from "next/link";
import { aiNotes, AI_NOTES_PATH } from "@/data/notes";
import { notesMetadata } from "@/app/notes/metadata";
export const metadata = notesMetadata("TU BSc CSIT 4th Semester AI Notes CSC266 | Saroj Bhandari",
  "Read six units of TU CSIT CSC266 Artificial Intelligence lecture notes and PDFs.", AI_NOTES_PATH + "/tu-csit");
export default function Page() {
  return <>
    <nav className="detail-breadcrumb"><Link href={AI_NOTES_PATH}>Artificial Intelligence</Link> / TU CSIT</nav>
    <header className="detail-intro"><p className="eyebrow">TU BSc CSIT · SEMESTER IV · CSC266</p>
      <h1>Artificial Intelligence notes for CSIT</h1></header>
    <div className="notes-grid">{aiNotes.map(u => <Link className="notes-card" key={u.slug} href={AI_NOTES_PATH + "/" + u.slug}>
      <span className="eyebrow">UNIT {u.unit}</span><h2>{u.title}</h2><span className="notes-card-footer">Read notes and PDF →</span>
    </Link>)}</div>
  </>;
}
