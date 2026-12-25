import Link from "next/link";
import { notesMetadata } from "@/app/notes/metadata";
import { AI_NOTES_PATH } from "@/data/notes";
import { BCA_AI_PATH } from "@/data/bcaAi";

export const metadata = notesMetadata("Artificial Intelligence Notes for TU BCA and CSIT | Saroj Bhandari",
  "Choose TU BCA CACS410 or TU BSc CSIT CSC266 for unit-wise artificial intelligence lecture notes.", AI_NOTES_PATH);

export default function Page() {
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes">Notes</Link> / Artificial Intelligence</nav>
    <header className="detail-intro"><h1>Artificial Intelligence notes</h1><p>Choose your program to open its unit-wise notes.</p></header>
    <div className="notes-grid">
      <Link className="notes-card" href={BCA_AI_PATH}><span className="eyebrow">TU BCA · SEMESTER VII</span><h2>AI · CACS410</h2><span className="notes-card-footer">Open six units →</span></Link>
      <Link className="notes-card" href={AI_NOTES_PATH + "/tu-csit"}><span className="eyebrow">TU BSc CSIT · SEMESTER IV</span><h2>AI · CSC266</h2><span className="notes-card-footer">Open six units →</span></Link>
    </div>
  </>;
}
