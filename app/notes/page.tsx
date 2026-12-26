import Link from "next/link";
import StudyExplorer from "./StudyExplorer";
import { explorerTree } from "@/data/explorer";
import { notesMetadata } from "./metadata";
export const metadata = notesMetadata(
  "C Programming, DSA, DBMS, Java, AI and DAA Notes | Saroj Bhandari",
  "Read computer science lecture notes and labs for C, DSA, DBMS, Java, AI and DAA.",
  "/notes",
);
export default function Notes() {
  return <>
    <header className="detail-intro">
      <p className="eyebrow">THE LEARNING LIBRARY</p>
      <h1>Study notes</h1>
      <p className="detail-description">Open a subject to read the lecture notes.</p>
    </header>
    <nav className="study-resource-links" aria-label="Study resources">
      <Link href="/notes" aria-current="page">Study notes</Link>
      <Link href="/notes/syllabus">Syllabus ↗</Link>
      <Link href="/notes/questions">Old questions ↗</Link>
      <Link href="/notes/projects">Projects ↗</Link>
      <Link href="/notes/labs">Labs ↗</Link>
    </nav>
    <StudyExplorer root={explorerTree()} folderOnly />
  </>;
}
