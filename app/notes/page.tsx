import StudyNav from "./StudyNav";
import Library from "./Library";
import { library } from "./library";
import Link from "next/link";
import { notesMetadata } from "./metadata";
export const metadata = notesMetadata(
  "BCA & CSIT Notes — DBMS, Multimedia, C, DSA, Java, AI and DAA | Saroj Bhandari",
  "Read BCA and CSIT notes by Saroj Bhandari. Explore DBMS, multimedia, C programming, DSA, Advanced Java, AI and DAA lessons, worked examples and classroom exercises.",
  "/notes",
);

export default function Notes() {
  return (
    <>
      <header className="detail-intro">
        <p className="eyebrow">THE LEARNING LIBRARY</p>
        <h1>
          BCA and CSIT
          <br />
          <em>Study notes</em>
        </h1>
        <p className="detail-description">
          Open a subject folder or search across notes, labs, the syllabus and
          past papers.
        </p>
      </header>
      <div className="note-reader-actions">
        <Link href="/notes/guides">Which degree should I choose?</Link>
        <Link href="/notes/practice">MCQs, viva and coding</Link>
        <Link href="/notes/tu-bca-syllabus">TU BCA syllabus →</Link>
        <Link href="/notes/tu-questions">Exam papers →</Link>
        <Link href="/notes/fwu-bsccsit-syllabus">FWU BSc CSIT syllabus →</Link>
        <Link href="/notes/tu-bsccsit-syllabus">TU BSc CSIT syllabus →</Link>
      </div>
      <Library items={library()} />
      <StudyNav />
    </>
  );
}
