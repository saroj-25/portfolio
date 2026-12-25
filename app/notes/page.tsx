import Library from "./Library";
import { library } from "./library";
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
          Open a subject folder or search for a topic, lecture note or lab.
        </p>
      </header>
      <Library items={library()} />
    </>
  );
}
