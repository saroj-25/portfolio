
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
  return notesMetadata(p.name + " " + c.name + " Question Papers", "Read " + p.name + " " + c.name + " question papers by exam year.", c.path);
}
export default async function Page({ params }: Props) {
  const { p, c } = await get(params);
  if (p.id === "tu-bca" && c.course === "c-programming")
    return <PaperFolder subject="C Programming" papers={cProgrammingPdfs} />;
  if (p.id === "tu-bca" && c.course === "dbms")
    return <PaperFolder subject="DBMS" papers={dbmsPapers} />;
  return <ExplorerFolderPage folder={"questions/" + p.id + "/" + c.course}
    title={p.name + " " + c.name + " old questions"}
    description="Select an exam year to read the questions in the preview." />;
}
