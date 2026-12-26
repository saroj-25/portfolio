import Link from "next/link";
import { notesMetadata } from "../metadata";
import { Quiz, SortDemo, Playground } from "./Tools";
import { activities } from "./activities";
import s from "../study.module.css";
export const metadata = notesMetadata(
  "BCA and CSIT MCQs, free viva questions and coding practice",
  "Study in English and Nepali, practise C, Java and Python, trace sorting algorithms and take a scored exam with explanations.",
  "/notes/practice",
);
export default function Practice() {
  return (
    <>
      <Link href="/notes">← Study library</Link>
      <h1>Exam practice and viva</h1>
      <nav className={s.row}>
        <a href="#viva">Bilingual lessons</a>
        <a href="#quiz">Take an MCQ exam</a>
        <Link href="/notes/sorting-visualizer">Sorting visualizer</Link>
        <Link href="/notes/ai-search-visualizer">AI search</Link>
        <Link href="/notes/dsa/visualizer">DSA visualizer</Link>
        <a href="#code">Run code</a>
      </nav>
      <section id="viva" className={s.panel}>
        <h2>Free viva preparation</h2>
        <p>
          Open a lesson, trace the example, then explain the result aloud before
          checking the hint.
        </p>
        {activities.map((a) => (
          <details key={a.topic}>
            <summary>
              {a.subject} · {a.topic}
            </summary>
            <p>{a.lesson}</p>
            <p lang="ne">{a.ne}</p>
            <pre>{a.example}</pre>
            <strong>{a.viva}</strong>
            <details>
              <summary>Show hint</summary>
              <p>{a.hint}</p>
            </details>
          </details>
        ))}
      </section>
      <SortDemo />
      <Playground />
      <Quiz />
    </>
  );
}
