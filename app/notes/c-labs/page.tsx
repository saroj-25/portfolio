import RelatedStudy from "@/app/notes/RelatedStudy";
import Link from "next/link";
import { cLabs, cLabPath, programCount } from "@/data/cLabs";
import { notesMetadata } from "../metadata";
import { Resource } from "../[course]/resources";

const title = "C Programming Labs with Code and Output";
const description =
  "Practise BCA-102 with " +
  programCount +
  " C programs across ten labs, from Hello World to pointers, graphics and a student record project.";
export const metadata = notesMetadata(
  title + " | Saroj Bhandari",
  description,
  cLabPath,
);
export default function Labs() {
  return (
    <>
      <Resource title={title} description={description} path={cLabPath} />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> /{" "}
        <Link href="/notes/c-programming">C Programming</Link> / Labs
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          TU BCA · SEMESTER 1 · BCA-102 · 2025 PRACTICALS
        </p>
        <h1>{title}</h1>
        <p className="detail-description">{description}</p>
        <p className="detail-byline">
          By <Link href="/notes/author">Saroj Bhandari</Link> · Choose a lab, copy a
          program and compare your result with the sample run.
        </p>
      </header>
      <div className="notes-grid">
        {[...cLabs]
          .sort((a, b) => a.unit - b.unit)
          .map((l) => (
            <Link className="notes-card" key={l.slug} href={l.path}>
              <span className="eyebrow">
                LAB {String(l.number).padStart(2, "0")} · UNIT {l.unit}
              </span>
              <h2>{l.title}</h2>
              <p>{l.summary}</p>
              <span className="notes-card-footer">
                {l.questions.length}{" "}
                {l.questions.length === 1 ? "program" : "programs"} →
              </span>
            </Link>
          ))}
      </div>
      <RelatedStudy subject="c-programming" current={cLabPath} />
    </>
  );
}
