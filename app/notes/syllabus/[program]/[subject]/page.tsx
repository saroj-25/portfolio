import PdfViewer from "@/components/PdfViewer";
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
  return <>
    <Link href="/notes/syllabus">← All syllabuses</Link>
    <p className="eyebrow">{p.name} · Semester {c.semester}</p>
    <h1>{c.title} syllabus</h1>
    <p>{c.code}</p>
    {p.id === "tu-bca" && c.semester > 2 && <p>The 2025 document provides the course table for this semester.</p>}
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
