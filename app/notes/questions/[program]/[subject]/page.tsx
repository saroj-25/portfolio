
import BcaQuestionFolder from "../../BcaQuestionFolder";
import PaperFolder from "../../PaperFolder";
import { notFound } from "next/navigation";
import { questionCatalog } from "@/data/questionCatalog";
import { notesMetadata } from "../../../metadata";

import ExplorerFolderPage from "../../../ExplorerFolderPage";
import QuestionBackLink from "../../QuestionBackLink";

type Props = { params: Promise<{ program: string; subject: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return questionCatalog.flatMap((p) => [
    ...p.semesters.map((term) => ({ program: p.id, subject: term.slug })),
    ...p.subjects.map((c) => ({ program: p.id, subject: c.course })),
  ]);
}
async function get(params: Props["params"]) {
  const { program, subject } = await params;
  const p = questionCatalog.find((x) => x.id === program) ?? notFound();
  const term = p.semesters.find((t) => t.slug === subject);
  const c = term ?? p.subjects.find((x) => x.course === subject) ?? notFound();
  return { p, c };
}
export async function generateMetadata({ params }: Props) {
  const { p, c } = await get(params);
  if ("subjects" in c) {
    const title = p.name + " " + c.name + " Old Questions";
    const meta = notesMetadata(title, "Browse " + title + " by subject and exam year.", c.path);
    return c.subjects.some(s => s.available) ? meta : { ...meta, robots: { index: false, follow: true } };
  }
  if (!c.available) return { ...notesMetadata(p.name + " " + c.name + " questions", "Question papers coming soon.", c.path), robots: { index: false, follow: true } };
  return notesMetadata(p.name + " " + c.name + " Question Papers", "Read " + p.name + " " + c.name + " question papers by exam year.", c.path);
}
export default async function Page({ params }: Props) {
  const { p, c } = await get(params);
  const programPath = "/notes/questions/" + p.id;
  if ("subjects" in c) return <>
    <QuestionBackLink href={programPath}>Back to {p.name} questions</QuestionBackLink>
    <ExplorerFolderPage folder={"questions/" + p.id + "/" + c.slug}
      title={p.name + " · " + c.name} description="Choose a subject to browse exam years." />
  </>;
  const term = p.semesters.find(t => t.number === c.semester);
  const back = <QuestionBackLink href={term?.path ?? programPath}>
    Back to {term ? p.name + " " + term.name : p.name + " questions"}
  </QuestionBackLink>;
  if (c.files?.length) {
    return <>{back}<PaperFolder program={p.name} subject={c.name} papers={c.files.map(({ year, file, path, original, note, caution }) => ({
      year, file, path, original, note, caution,
    }))} revision={c.years.map(y => ({ date: y.date, path: y.path }))} /></>;
  }
  if (p.id === "tu-bca") return <>{back}<BcaQuestionFolder subject={c.name} papers={c.years.map(y => ({
    slug: y.slug, date: y.date, path: y.path, rows: y.rows, complete: y.coverage?.coverage === "all",
  }))} /></>;
  return <>{back}<ExplorerFolderPage folder={"questions/" + p.id + "/" + c.course}
    title={p.name + " " + c.name + " old questions"}
    description="Select an exam year to read the questions in the preview." /></>;
}
