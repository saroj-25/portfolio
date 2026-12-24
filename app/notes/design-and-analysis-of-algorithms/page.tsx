import RelatedStudy from "@/app/notes/RelatedStudy";
import ExamBank from "../ExamBank";
import { detailPages } from "@/data/caseStudies";
import Link from "next/link";
import { notesMetadata } from "@/app/notes/metadata";
import { daaNotes, DAA_NOTES_PATH } from "@/data/daaNotes";
export const metadata = notesMetadata(
  "DAA Notes — TU & Far Western CSIT 5th Semester | Saroj Bhandari",
  "Study Design and Analysis of Algorithms with eight units of DAA notes for TU CSIT 5th semester (CSC325 in the 2079 curriculum; CSC314 in the earlier curriculum), PDFs, and a Far Western CSIT syllabus guide.",
  DAA_NOTES_PATH,
);

export default function DAANotes() {
 return <><nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes">Notes</Link> / <span aria-current="page">Design and Analysis of Algorithms</span></nav>
 <header className="detail-intro"><p className="eyebrow">CSIT 5TH SEMESTER · EIGHT UNITS</p><h1>Design and Analysis<br /><em>of Algorithms.</em></h1><p className="detail-description">DAA notes for TU CSIT 5th semester (CSC325 in the 2079 curriculum; CSC314 in the earlier curriculum), with shared-topic guidance for Far Western University CSIT 5th semester (CSIT.311). Read explanations, practise algorithm analysis, and view or download the PDFs.</p><p className="detail-byline">Notes by <Link href="/notes/author">Saroj Bhandari</Link></p><a href="#course-guide">View the syllabus guide ↓</a></header>
<a className="text-link" href="#questions">Past questions by year ↓</a><br />
 <div className="notes-grid">{daaNotes.map(note => <Link key={note.slug} className="notes-card" href={`${DAA_NOTES_PATH}/${note.slug}`}><span className="eyebrow">UNIT {note.unit} · {note.pages} PAGES</span><h2>{note.title}</h2><p>{note.description}</p><span className="notes-card-footer">Read notes &amp; PDF <span aria-hidden="true">↗</span></span></Link>)}</div>
 <ExamBank subject="design-and-analysis-of-algorithms"/><section className="detail-links"><h2>Worked example</h2><p><Link href={detailPages.knapsackExample.path}>{detailPages.knapsackExample.title} →</Link></p></section>
    <section className="notes-course-guide" id="course-guide"><h2>DAA syllabus and course guide</h2><h3>TU CSIT 5th semester DAA notes — CSC325 / CSC314</h3><p>The <a href="https://portal.tu.edu.np/downloads/B.Sc_.-CSIT-Syllabus-Grading_2_2023_08_18_09_52_27.pdf#page=58">TU 2079 curriculum</a> lists DAA as CSC325. Compare the current unit list with the earlier lecture materials below.</p><p>The eight unit headings follow the <a href="https://cdcsit.edu.np/wp-content/uploads/2020/02/CSC314-Design-and-Analysis-of-Algorithms.pdf">TU department’s published CSC314 teaching outline</a>: foundations, iterative algorithms, divide and conquer, greedy algorithms, dynamic programming, backtracking, number-theoretic algorithms, and NP-completeness. Use the practice prompts for revision alongside the official lab requirements.</p>
 <h3>Far Western University CSIT 5th semester DAA notes — CSIT.311</h3><p>The <a href="https://cdc.fwu.edu.np/assets/uploads/curriculum/syllabus-1665988864-gsms.pdf#page=128">published FWU 2074 syllabus</a> places Design and Analysis of Algorithms in semester five. These notes support shared topics such as complexity analysis, divide and conquer, greedy methods, dynamic programming, and NP-completeness. Unit numbering follows TU; this is not a verified complete mapping of the FWU syllabus.</p>
 <h3>What is included?</h3><p>Eight unit PDFs and a number-theory worked-example supplement, available on the Unit 7 page. The original files are preserved, including their copy and edit restrictions. Webpage summaries and practice prompts provide an additional way to study.</p><p>These are independent teaching resources, not official university publications. Check your current syllabus and instructor’s requirements for coverage and exam preparation.</p><Link href="/notes/artificial-intelligence">Also explore Artificial Intelligence notes →</Link></section><RelatedStudy subject="design-and-analysis-of-algorithms" current={DAA_NOTES_PATH} /></>;
}
