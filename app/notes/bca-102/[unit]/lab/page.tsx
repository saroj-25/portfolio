import Link from "next/link";
import { notFound } from "next/navigation";
import { bcaUnits, labs } from "@/data/bcaC";
import { bcaLabTraces } from "@/data/bcaLabTraces";
import { bcaLabDescriptions } from "@/data/bcaLabDescriptions";
import CPractice from "../../../[course]/CPractice";
import "../../../[course]/c-course.css";
import { notesMetadata } from "../../../metadata";

type Props = { params: Promise<{ unit: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return bcaUnits.map((u) => ({ unit: "unit-" + u.number }));
}
async function find(params: Props["params"]) {
  const { unit } = await params;
  return bcaUnits.find((u) => "unit-" + u.number === unit) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const u = await find(params);
  return notesMetadata("BCA-102 Chapter " + u.number + " Lab · " + u.title,
    u.lab, "/notes/bca-102/unit-" + u.number + "/lab");
}
export default async function Lab({ params }: Props) {
  const u = await find(params);
  const lab = labs[u.number - 1];
  const chapter = "/notes/bca-102/unit-" + u.number;
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/c-programming">C Programming</Link> / <Link href={chapter}>Chapter {u.number}</Link> / Lab</nav>
    <header className="detail-intro">
      <p className="eyebrow">TU BCA · BCA-102 · PRACTICAL</p>
      <h1>Chapter {u.number} lab · {u.title}</h1>
      <p>By <Link href="/notes/author">Saroj Bhandari</Link></p>
    </header>
    <section className="concept">
      <p className="eyebrow">Title</p>
      <h2>{bcaLabDescriptions[u.number - 1].title}</h2>
      <h3>Objective</h3><p>{bcaLabDescriptions[u.number - 1].objective}</p>
      <h3>Theory</h3><p>{bcaLabDescriptions[u.number - 1].theory}</p>
      <h3>Program</h3>
      <CPractice code={lab.code} input={"input" in lab ? lab.input : undefined} />
      {"input" in lab && <p>Sample input <code>{lab.input}</code></p>}
      {u.number === 6 && <p>Save <code>30 280</code> in <code>coords.txt</code>. Compile as <code>main</code>, then run <code>./main coords.txt &gt; ball.svg</code> and open ball.svg in a browser.</p>}
      <h3>Sample output</h3><pre className="c-result">{lab.output}</pre>
      <h3>Step-by-step trace</h3>
      <ol>{bcaLabTraces[u.number - 1].map((step, i) => <li key={i}>{step}</li>)}</ol>
    </section>
    <p><Link href={chapter}>← Chapter notes</Link></p>
  </>;
}
