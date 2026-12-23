import { cLabPath } from "@/data/cLabs";
import { courses } from "@/data/programmingCourses";
import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import { notesMetadata } from "@/app/notes/metadata";
import { DAA_NOTES_PATH } from "@/data/daaNotes";
import { AI_NOTES_PATH } from "@/data/notes";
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
          Lecture slides, topic explanations, and practice prompts from my
          classroom.
        </p>
      </header>
      <div className="note-reader-actions">
        <Link href="/notes/fwu-bsccsit-syllabus">FWU BSc CSIT syllabus →</Link>
        <Link href="/notes/tu-bsccsit-syllabus">TU BSc CSIT syllabus →</Link>
      </div>
      <Link className="text-link" href="/notes/tu-questions">
        TU and FWU exam questions and worked solutions →
      </Link>
      <br />
      <Link className="text-link" href="/notes/ai-search-visualizer">
        Try the AI search visualizer →
      </Link>
      <div>
        <Link href={cLabPath}>C programming labs with code and output →</Link>
      </div>
      <div className="notes-grid">
        {courses.map((c) => (
          <Link className="notes-card" key={c.slug} href={"/notes/" + c.slug}>
            <span className="eyebrow">
              {c.slug === "c-programming"
                ? "BCA-102 · 6 UNITS"
                : (["multimedia", "dbms"].includes(c.slug)
                    ? "BCA · CSIT · "
                    : "BCA · ") +
                  c.units.length +
                  " UNITS"}
            </span>
            <h2>{c.name}</h2>
            <p>{c.description}</p>
            <span className="notes-card-footer">Explore units →</span>
          </Link>
        ))}
        <Link className="notes-card" href={AI_NOTES_PATH}>
          <span className="eyebrow">CSIT · CSC266</span>
          <h2>Artificial Intelligence</h2>
          <p>
            Intelligent agents, search, knowledge representation, machine
            learning, and AI applications.
          </p>
          <span className="notes-card-footer">Explore 6 units →</span>
        </Link>
        <Link className="notes-card" href={DAA_NOTES_PATH}>
          <span className="eyebrow">CSIT 5TH SEM · TU &amp; FAR WESTERN</span>
          <h2>Design and Analysis of Algorithms</h2>
          <p>
            Complexity, divide and conquer, greedy methods, dynamic programming,
            backtracking, and NP-completeness.
          </p>
          <span className="notes-card-footer">
            Explore 8 units + number theory supplement →
          </span>
        </Link>
      </div>
      <section className="notes-course-guide">
        <h2>Worked examples</h2>
        <p>
          <Link href={detailPages.searchExample.path}>
            {detailPages.searchExample.title} →
          </Link>
        </p>
        <p>
          <Link href={detailPages.knapsackExample.path}>
            {detailPages.knapsackExample.title} →
          </Link>
        </p>
      </section>
      <p className="notes-scope">
        AI notes are organised for TU CSIT 4th semester (CSC266), with
        shared-topic guidance for Far Western CSIT 5th semester, TU BCA 7th
        semester, and other AI courses. Check the course guide against your
        current syllabus.
      </p>
    </>
  );
}
