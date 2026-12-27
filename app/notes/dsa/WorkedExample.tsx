import Link from "next/link";
import { dsaExamples } from "@/data/dsaExamples";
import s from "./dsa.module.css";
export default function WorkedExample({ id }: { id: string }) {
  const example=dsaExamples[id];
  if (!example) return null;
  return <section className={s.trace} id="worked-example">
    <h2>{example.title} worked example</h2>
    <p><strong>Input</strong> · {example.input}</p>
    <ol>{example.steps.map(step=><li key={step}>{step}</li>)}</ol>
    <p><strong>Result</strong> · {example.result}</p>
    <p><strong>Time complexity</strong> · {example.complexity}</p>
  </section>;
}
export function MoreDsaExamples({ current }: { current?: string }) {
  return <nav className={s.trace} aria-label="More DSA examples">
    <h2>More DSA visualizations and examples</h2>
    <ul>{Object.entries(dsaExamples).filter(([id])=>id!==current).map(([id,example])=><li key={id}>
      <Link href={"/notes/dsa/visualizer/"+id}>{example.title} visualizer and example</Link>
    </li>)}</ul>
    <p><Link href="/notes/sorting-visualizer">Sorting visualizer with code →</Link></p>
  </nav>;
}
