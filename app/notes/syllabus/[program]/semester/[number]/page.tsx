import { notFound } from "next/navigation";
import { programs } from "@/data/study";
import ExplorerFolderPage from "../../../../ExplorerFolderPage";
import { notesMetadata } from "../../../../metadata";
type Props = { params: Promise<{ program: string; number: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return programs.flatMap((p) => Array.from({ length: 8 }, (_, i) => ({ program: p.id, number: String(i + 1) })));
}
async function get(params: Props["params"]) {
  const { program, number } = await params;
  const p = programs.find((p) => p.id === program) ?? notFound();
  const n = Number(number);
  if (!Number.isInteger(n) || n < 1 || n > 8) notFound();
  return { p, n };
}
export async function generateMetadata({ params }: Props) {
  const { p, n } = await get(params);
  return notesMetadata(p.name + " Semester " + n + " Syllabus", "Read subject syllabuses for " + p.name + " semester " + n + ".", "/notes/syllabus/" + p.id + "/semester/" + n);
}
export default async function Page({ params }: Props) {
  const { p, n } = await get(params);
  return <ExplorerFolderPage folder={"syllabus/" + p.id + "/semester-" + n}
    title={p.name + " semester " + n + " syllabus"} description="Select a subject to preview its syllabus PDF." />;
}
