import Link from "next/link";
import SyllabusFolders from "./SyllabusFolders";
import QuestionFolders from "./QuestionFolders";
import { notesMetadata } from "./metadata";
export const metadata = notesMetadata(
  "C Programming, DSA, DBMS, Java, AI and DAA Notes | Saroj Bhandari",
  "Read computer science lecture notes, syllabuses and past questions for TU BCA, TU CSIT and FWU CSIT.",
  "/notes",
);
const subjects = [
  ["C Programming", "c-programming"],
  ["Data Structures and Algorithms (DSA)", "data-structures-and-algorithms"],
  ["Database Management Systems (DBMS)", "dbms"],
  ["Advanced Java", "advanced-java"],
  ["Artificial Intelligence (AI)", "artificial-intelligence"],
  ["Design and Analysis of Algorithms (DAA)", "design-and-analysis-of-algorithms"],
];
export default function Notes() {
  return <>
    <header className="detail-intro">
      <p className="eyebrow">THE LEARNING LIBRARY</p>
      <h1>Study notes</h1>
      <p className="detail-description">Open a subject to read the lecture notes.</p>
    </header>
    <section className="folder-browser" aria-label="Subject notes">
      {subjects.map(([name, slug], i) => <Link className="subject-note-link" key={slug} href={"/notes/" + slug}>
        <span>{String(i + 1).padStart(2, "0")}</span>{name} <b>→</b>
      </Link>)}
    </section>
    <details className="main-folder">
      <summary>Syllabus</summary>
      <SyllabusFolders embedded />
    </details>
    <details className="main-folder">
      <summary>Old questions</summary>
      <QuestionFolders embedded />
    </details>
  </>;
}
