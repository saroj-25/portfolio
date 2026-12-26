import { notFound } from "next/navigation";
import { programs } from "@/data/study";
import ExplorerFolderPage from "../../ExplorerFolderPage";
import { notesMetadata } from "../../metadata";
import QuestionBackLink from "../QuestionBackLink";
type Props = { params: Promise<{ program: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return programs.map((p) => ({ program: p.id })); }
async function get(params: Props["params"]) {
  const { program } = await params;
  return programs.find((p) => p.id === program) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await get(params);
  return notesMetadata(p.name + " Old Questions by Semester", "Read " + p.name + " past questions organized by semester, subject and year.", "/notes/questions/" + p.id);
}
export default async function Page({ params }: Props) {
  const p = await get(params);
  return <>
    <QuestionBackLink href="/notes/questions">Back to all old questions</QuestionBackLink>
    <ExplorerFolderPage folder={"questions/" + p.id} title={p.name + " old questions"}
      description="Choose a semester, then open a subject to find its exam papers." />
  </>;
}
