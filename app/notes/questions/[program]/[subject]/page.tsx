import Link from "next/link";
import { notFound } from "next/navigation";
import { questionCatalog } from "@/data/questionCatalog";
import { notesMetadata } from "../../../metadata";
import s from "../../../study.module.css";
type Props = { params: Promise<{ program: string; subject: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return questionCatalog.flatMap((p) => p.subjects.map((c) => ({ program: p.id, subject: c.course })));
}
async function get(params: Props["params"]) {
  const { program, subject } = await params;
  const p = questionCatalog.find((x) => x.id === program) ?? notFound();
  const c = p.subjects.find((x) => x.course === subject) ?? notFound();
  return { p, c };
}
export async function generateMetadata({ params }: Props) {
  const { p, c } = await get(params);
  return notesMetadata(p.name + " " + c.name + " Old Questions by Year", "Read " + p.name + " " + c.name + " past questions with hints and solutions by exam year.", c.path);
}
export default async function Page({ params }: Props) {
  const { p, c } = await get(params);
  return <>
    <Link href="/notes/tu-questions">← All programs and questions</Link>
    <header className="detail-intro">
      <p className="eyebrow">{p.name} {c.semester ? "· Semester " + c.semester : ""}</p>
      <h1>{c.name} old questions</h1>
      <p>Choose an exam year to read questions and hints.</p>
    </header>
    <section className={s.panel}>
      <h2>Questions by year</h2>
      <div className={s.row}>{c.years.map((y) =>
        <Link key={y.path} href={y.path}>{y.date} · {y.rows.length} questions →</Link>
      )}</div>
      {c.copies.length > 0 && <details>
        <summary>Scanned papers</summary>
        {c.copies.map((scan) => <p key={scan.path}><Link href={scan.path}>{scan.title} →</Link></p>)}
      </details>}
    </section>
    <section className={s.panel}>
      <h2>Other {p.name} subjects</h2>
      <div className={s.row}>{p.subjects.filter((x) => x.course !== c.course).map((x) =>
        <Link key={x.course} href={x.path}>{x.name}</Link>
      )}</div>
    </section>
  </>;
}
