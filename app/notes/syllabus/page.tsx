import Link from "next/link";
import StudyNav from "../StudyNav";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata("BCA and CSIT Syllabus by Semester | TU and FWU", "Choose TU BCA, TU BSc CSIT or FWU BSc CSIT to view subjects and syllabuses by semester.", "/notes/syllabus");
export default function Page() {
  return <>
    <header className="detail-intro">
      <p className="eyebrow">CURRICULUM</p>
      <h1>Syllabus and semesters</h1>
      <p>Choose a program and semester to view its subjects and syllabus.</p>
    </header>
    <StudyNav />
    <Link href="/notes/tu-questions">Browse old questions by subject and year →</Link>
  </>;
}
