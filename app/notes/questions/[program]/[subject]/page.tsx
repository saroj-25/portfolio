
import BcaQuestionFolder from "../../BcaQuestionFolder";
import PaperFolder from "../../PaperFolder";
import { cProgrammingPdfs } from "@/data/cProgrammingPdfs";
import { dbmsPapers } from "@/data/dbmsPapers";
import { notFound } from "next/navigation";
import { questionCatalog } from "@/data/questionCatalog";
import { notesMetadata } from "../../../metadata";

import ExplorerFolderPage from "../../../ExplorerFolderPage";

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
    return c.subjects.some(s => s.years.length) ? meta : { ...meta, robots: { index: false, follow: true } };
  }
  if (!c.years.length) return { ...notesMetadata(p.name + " " + c.name + " questions", "Question papers coming soon.", c.path), robots: { index: false, follow: true } };
  return notesMetadata(p.name + " " + c.name + " Question Papers", "Read " + p.name + " " + c.name + " question papers by exam year.", c.path);
}
export default async function Page({ params }: Props) {
  const { p, c } = await get(params);
  if ("subjects" in c) return <ExplorerFolderPage folder={"questions/" + p.id + "/" + c.slug}
    title={p.name + " · " + c.name} description="Choose a subject to browse exam years." />;
  if (p.id === "tu-bca" && c.course === "c-programming")
    return <PaperFolder subject="C Programming" papers={cProgrammingPdfs} />;
  if (p.id === "tu-bca" && c.course === "dbms")
    return <PaperFolder subject="DBMS" papers={dbmsPapers} />;
  if (p.id === "tu-bca") return <BcaQuestionFolder subject={c.name} papers={c.years.map(y => ({
    slug: y.slug, date: y.date, path: y.path, rows: y.rows, complete: y.coverage?.coverage === "all",
  }))} />;
  return <ExplorerFolderPage folder={"questions/" + p.id + "/" + c.course}
    title={p.name + " " + c.name + " old questions"}
    description="Select an exam year to read the questions in the preview." />;
}
