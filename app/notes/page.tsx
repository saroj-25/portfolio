import StudyExplorer from "./StudyExplorer";
import { explorerTree } from "@/data/explorer";
import { notesMetadata } from "./metadata";
export const metadata = notesMetadata(
  "C Programming, DSA, DBMS, Java, AI and DAA Notes | Saroj Bhandari",
  "Read computer science lecture notes, syllabuses and past questions for TU BCA, TU CSIT and FWU CSIT.",
  "/notes",
);
export default function Notes() {
  return <>
    <header className="detail-intro">
      <p className="eyebrow">THE LEARNING LIBRARY</p>
      <h1>Study notes</h1>
      <p className="detail-description">Open a subject to read the lecture notes.</p>
    </header>
    <StudyExplorer root={explorerTree()} />
  </>;
}
