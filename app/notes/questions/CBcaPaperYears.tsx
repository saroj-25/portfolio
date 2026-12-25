import Link from "next/link";
import { cProgrammingPdfs } from "@/data/cProgrammingPdfs";

const source = "https://www.tupapers.com/course/bca/first-semester/programming-in-c/";
const papers = [
  { label: "2026", path: "2026/", syllabus: "BCA-102 · current syllabus", question: "How can a recursive function calculate the sum of the first n positive integers?", hint: "Use n = 0 as the base case. Otherwise return n plus the sum for n − 1." },
  { label: "Model Question 2026", path: "programming-in-c-2026-modelquestion/", syllabus: "BCA-102 · model paper", question: "Trace the stages that turn a C source file into a running program.", hint: "Separate preprocessing, compilation, assembly and linking. The operating system then loads the executable." },
  { label: "2024", path: "programming-in-c-2024/", syllabus: "CACS-151 · 2022 batch", question: "How does the program development life cycle organize the work of writing a C program?", hint: "Start with the problem, then describe design, coding, testing and maintenance." },
  { label: "2024 Old", path: "programming-in-c-2024-b/", syllabus: "CACS-151 · 2023 batch", question: "Compare malloc and calloc when reserving memory for an integer array.", hint: "Both allocate storage. Calloc also initializes the allocated bytes to zero. Check for failure and free the memory." },
  { label: "2023", path: "programming-in-c-2023/", syllabus: "CACS-151", question: "Compare top-down and bottom-up program design using a small example.", hint: "Top-down decomposes a task into smaller functions. Bottom-up combines existing components into a larger solution." },
  { label: "2022", path: "programming-in-c-2022/", syllabus: "CACS-151", question: "How can a pointer change the value of an integer variable?", hint: "Store the variable's address with &, then assign through the pointer using *." },
  { label: "2021", path: "programming-in-c-2021/", syllabus: "CACS-151", question: "How do iteration and recursion differ in C?", hint: "A loop repeats a statement block. Recursion calls a function again and needs a base case." },
  { label: "2020", path: "programming-in-c-2020/", syllabus: "CACS-151", question: "What does sizeof measure, and how could two integers be swapped without a temporary variable?", hint: "Sizeof reports size in bytes. For the swap, consider the XOR technique on distinct integer variables." },
  { label: "2019", path: "programming-in-c-2019/", syllabus: "CACS-151", question: "What rules must a valid C identifier follow?", hint: "Use letters, digits or underscores, begin with a letter or underscore, and avoid keywords and reserved names." },
];

export default function CBcaPaperYears() {
  return <section className="detail-intro" aria-labelledby="c-bca-paper-years">
    <p className="eyebrow">TU BCA · C PROGRAMMING</p>
    <h2 id="c-bca-paper-years">Question papers by year</h2>
    <p>Expand a year for a paraphrased revision question and hint. Read the full paper on TU Papers. Check the course code before studying.</p>
    <h3>Available on-site PDFs</h3>
    <div className="c-paper-years">
      {cProgrammingPdfs.map((paper) => <div className="c-paper-year c-paper-content" key={paper.year}>
        <p><strong>{paper.year} · CACS-151</strong></p>
        <Link href={paper.path}>View paper here →</Link>
        <p><a href={paper.file} download>Download PDF ↓</a></p>
      </div>)}
    </div>
    <h3>Year-wise revision and reference papers</h3>
    <div className="c-paper-years">
      {papers.map((paper) => <details className="c-paper-year" key={paper.path}>
        <summary><strong>{paper.label}</strong><span>{paper.syllabus}</span></summary>
        <div className="c-paper-content">
          <p><strong>Revision question</strong> · {paper.question}</p>
          <details><summary>Show hint</summary><p>{paper.hint}</p></details>
          <p><a href={source + paper.path} target="_blank" rel="noopener noreferrer">View full paper on TU Papers ↗</a></p>
          {paper.path === "programming-in-c-2023/" && <Link href="/notes/c-programming/old-questions/2023">Read on-site 2023 revision questions →</Link>}
        </div>
      </details>)}
    </div>
    <style>{`
      .c-paper-years { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr)); gap:12px; align-items:start; margin:18px 0; }
      .c-paper-year { border:1px solid #c7d5e4; border-radius:12px; background:#f4f8fd; color:#163b64; }
      .c-paper-year > summary { cursor:pointer; padding:13px 16px; }
      .c-paper-year > summary span { display:block; font-size:.8rem; margin-top:4px; }
      .c-paper-year[open] { background:#fff; }
      .c-paper-content { padding:0 16px 16px; }
      .c-paper-content summary { cursor:pointer; }
      .c-paper-content a { color:#18549a; text-decoration:underline; }
    `}</style>
  </section>;
}
