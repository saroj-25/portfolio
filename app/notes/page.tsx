import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import { notesMetadata } from "@/app/notes/metadata";
import { DAA_NOTES_PATH } from "@/data/daaNotes";
import { AI_NOTES_PATH } from "@/data/notes";
export const metadata = notesMetadata(
  "CSIT Notes — AI and DAA | Saroj Bhandari",
  "Explore Saroj Bhandari’s teaching notes, covering Artificial Intelligence and Design and Analysis of Algorithms for CSIT. Read unit summaries and PDF slides online.",
  "/notes",
);

export default function Notes() {
  return <><header className="detail-intro"><p className="eyebrow">THE LEARNING LIBRARY</p><h1>CSIT study notes<br /><em>AI and DAA</em></h1><p className="detail-description">Lecture slides, topic explanations, and practice prompts from my classroom.</p></header>
    <Link className="notes-subject" href={AI_NOTES_PATH}><span className="eyebrow">CSIT · CSC266</span><h2>Artificial Intelligence</h2><p>Intelligent agents, search, knowledge representation, machine learning, and AI applications.</p><strong>Explore 6 units →</strong></Link>
    <Link className="notes-subject" href={DAA_NOTES_PATH}><span className="eyebrow">CSIT 5TH SEM · TU &amp; FAR WESTERN</span><h2>Design and Analysis of Algorithms</h2><p>Complexity, divide and conquer, greedy methods, dynamic programming, backtracking, and NP-completeness.</p><strong>Explore 8 units + number theory supplement →</strong></Link>
    <section className="notes-course-guide">
      <h2>Worked examples</h2>
      <p><Link href={detailPages.searchExample.path}>{detailPages.searchExample.title} →</Link></p>
      <p><Link href={detailPages.knapsackExample.path}>{detailPages.knapsackExample.title} →</Link></p>
    </section>
    <p className="notes-scope">AI notes are organised for TU CSIT 4th semester (CSC266), with shared-topic guidance for Far Western CSIT 5th semester, TU BCA 7th semester, and other AI courses. Check the course guide against your current syllabus.</p></>;
}
