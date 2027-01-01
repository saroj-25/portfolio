import RelatedStudy from "@/app/notes/RelatedStudy";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cLabs } from "@/data/cLabs";
import { cLabIntroductions } from "@/data/cLabIntroductions";
import { notesMetadata } from "../../metadata";
import CPractice from "../../[course]/CPractice";
import { Resource } from "../../[course]/resources";
import Graphics from "./Graphics";
import LabNavigator from "./LabNavigator";
import "../../[course]/c-course.css";
import "./lab.css";

type Props = { params: Promise<{ lab: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return cLabs.map(({ slug }) => ({ lab: slug }));
}
async function current(params: Props["params"]) {
  const { lab } = await params;
  return cLabs.find((l) => l.slug === lab) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const l = await current(params);
  return notesMetadata(
    "C Programming Lab " + l.number + " · " + l.title + " with Solutions and Output | Saroj Bhandari",
    l.summary,
    l.path,
  );
}
export default async function Lab({ params }: Props) {
  const l = await current(params);
  const prev = cLabs[l.number - 2],
    next = cLabs[l.number];
  return (
    <>
      <Resource
        title={"C Lab " + l.number + " · " + l.title}
        description={l.summary}
        path={l.path}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes/c-programming">C Programming</Link> /{" "}
        <Link href="/notes/labs/c-programming">Labs</Link> / Lab {l.number}
      </nav>
      <header className="detail-intro" id="questions">
        <p className="eyebrow">BCA-102 · LAB {l.number} OF {cLabs.length}</p>
        <h1>{l.title}</h1>
        <p className="detail-description">{l.summary}</p>
        <p className="detail-byline">
          By <Link href="/notes/author">Saroj Bhandari</Link> ·{" "}
          <Link href={"/notes/c-programming#unit-" + l.unit}>
            Review Unit {l.unit} →
          </Link>
        </p>

      </header>
      <section className="lab-introduction" aria-label="Lab objectives and theory">
        <h2>Objectives</h2>
        <ol>{cLabIntroductions[l.number - 1].objectives.map((item) => <li key={item}>{item}</li>)}</ol>
        <h2>Theory</h2>
        <p>Dear students, write about the following topics in your lab notebook.</p>
        <ol>{cLabIntroductions[l.number - 1].theoryTopics.map((item) => <li key={item}>{item}</li>)}</ol>
      </section>
      {l.number !== 9 && (
        <p className="note-reader-help">
          Save one program at a time as main.c. Compile standard examples with{" "}
          <code>gcc -std=c11 main.c -o main</code>. Sample input is listed
          separately from program output. Sizes and addresses may vary.
        </p>
      )}
      <LabNavigator titles={l.questions.map((q) => q.title)}>
      {l.questions.map((q, i) => {
        const legacy = l.slug === "input-output" && i === 12;
        return (
          <section className="lab-program" key={i} id={"q" + (i + 1)}>
            <div>
              <span className="eyebrow">
                QUESTION {i + 1} / {l.questions.length}
              </span>
              {l.questions.length > 1 && (
                <a href="#questions">All questions ↑</a>
              )}
            </div>
            {q.category && <p className="eyebrow">{q.category}</p>}
            <p className="eyebrow">Title</p>
            <h2>{q.title}</h2>
            {q.setup && <p>{q.setup}</p>}
            {legacy && (
              <p>
                This keyboard example requires getch and getche from conio.h.
                Press the sample keys one at a time.
              </p>
            )}
            <CPractice code={q.code} input={q.input} />
            <h3>
              {l.number === 9 || legacy ? "Expected output" : "Sample output"}
            </h3>
            {l.number === 9 ? (
              <Graphics n={i + 1} title={q.title} />
            ) : (
              <pre className="c-result">{q.output}</pre>
            )}
          </section>
        );
      })}
      </LabNavigator>
      <nav className="detail-footer" aria-label="Lab navigation">
        {prev && <Link href={prev.path}>← Lab {prev.number}</Link>}
        <Link href="/notes/labs/c-programming">All labs</Link>
        {next && <Link href={next.path}>Lab {next.number} →</Link>}
      </nav>
      <RelatedStudy subject="c-programming" current={l.path} />
    </>
  );
}
