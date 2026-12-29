import PdfViewer from "@/components/PdfViewer";
import syllabusText from "@/data/syllabusText.json";
import bcaStudy from "@/data/bcaStudy.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { syllabusFolders } from "@/data/studyFolders";
import { subjectQuestions } from "@/data/questionCatalog";
import { notesMetadata } from "../../../metadata";
type Props = { params: Promise<{ program: string; subject: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return syllabusFolders.flatMap((p) => p.subjects.map((c) => ({ program: p.id, subject: c.slug })));
}
async function get(params: Props["params"]) {
  const { program, subject } = await params;
  const p = syllabusFolders.find((x) => x.id === program) ?? notFound();
  const c = p.subjects.find((x) => x.slug === subject) ?? notFound();
  return { p, c };
}
export async function generateMetadata({ params }: Props) {
  const { p, c } = await get(params);
  return notesMetadata(p.name + " " + c.title + " Syllabus | Semester " + c.semester,
    "Read the " + p.name + " " + c.code + " " + c.title + " syllabus online.", c.path);
}
export default async function Page({ params }: Props) {
  const { p, c } = await get(params);
  const questions = subjectQuestions(p.id, c.code, c.title);
  const text = c.pdf ? (syllabusText as Record<string, string>)[c.pdf.split("#")[0]] : undefined;
  const study = p.id === "tu-bca" ? bcaStudy.find(x => x.code === c.code.replace(/^BCA /, "")) : undefined;
  return <>
    <Link href="/notes/syllabus">← All syllabuses</Link>
    <p className="eyebrow">{p.name} · Semester {c.semester}</p>
    <h1>{c.title} syllabus</h1>
    <p>{c.code}</p>
    {p.id === "tu-bca" && c.semester > 2 && <p>The 2025 document provides the course table for this semester.</p>}
    <section className="detail-intro">
      <h2>Course overview</h2>
      <p>{p.name} · Semester {c.semester} · {c.code}</p>
      {study && <><p>{study.note}</p><h3>Topics to study</h3>
        <ul>{study.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></>}
      {text && <><h3>Text from the syllabus PDF</h3>
        <div style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.65 }}>{text}</div></>}
      {study && !text && <p>For the complete official unit outline and assessment details, open the syllabus PDF below.</p>}
    </section>
    {c.pdf && <>
      <PdfViewer file={c.pdf} title={c.title + " syllabus"} />
      <div className="note-reader-actions">
        <a href={c.pdf} target="_blank" rel="noreferrer">Open PDF ↗</a>
        <a href={c.pdf.split("#")[0]} download>Download syllabus document ↓</a>
      </div>
    </>}
    {questions && <Link href={questions.path}>Old questions by year →</Link>}
  </>;
}
