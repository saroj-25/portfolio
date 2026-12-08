import Link from "next/link";
import type { Metadata } from "next";
import { DAA_NOTES_PATH } from "@/data/daaNotes";
import { AI_NOTES_PATH } from "@/data/notes";
export const metadata: Metadata = { title: "Teaching Notes | Saroj Bhandari", description: "Explore Saroj Bhandari’s teaching notes, covering Artificial Intelligence and Design and Analysis of Algorithms for CSIT. Read unit summaries and PDF slides online.", alternates: { canonical: "/notes" } };
export default function Notes() {
  return <><header className="detail-intro"><p className="eyebrow">THE LEARNING LIBRARY</p><h1>Notes to learn from.<br /><em>Ideas to build on.</em></h1><p className="detail-description">Lecture slides, topic explanations, and practice prompts from my classroom.</p></header>
    <Link className="notes-subject" href={AI_NOTES_PATH}><span className="eyebrow">CSIT · CSC266</span><h2>Artificial Intelligence</h2><p>Intelligent agents, search, knowledge representation, machine learning, and AI applications.</p><strong>Explore 6 units →</strong></Link>
    <Link className="notes-subject" href={DAA_NOTES_PATH}><span className="eyebrow">CSIT 5TH SEM · TU &amp; FAR WESTERN</span><h2>Design and Analysis of Algorithms</h2><p>Complexity, divide and conquer, greedy methods, dynamic programming, backtracking, and NP-completeness.</p><strong>Explore 8 units + number theory supplement →</strong></Link>
    <p className="notes-scope">AI notes are organised for TU CSIT 4th semester (CSC266), with shared-topic guidance for Far Western CSIT 5th semester, TU BCA 7th semester, and other AI courses. Check the course guide against your current syllabus.</p></>;
}
