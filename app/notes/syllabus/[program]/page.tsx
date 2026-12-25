import { notFound } from "next/navigation";
import { programs } from "@/data/study";
import ExplorerFolderPage from "../../ExplorerFolderPage";
import { notesMetadata } from "../../metadata";
type Props = { params: Promise<{ program: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return programs.map((p) => ({ program: p.id })); }
async function get(params: Props["params"]) {
  const { program } = await params;
  return programs.find((p) => p.id === program) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await get(params);
  return notesMetadata(p.name + " Syllabus by Semester | Saroj Bhandari",
    "Read the " + p.name + " syllabus by semester and subject with online PDF viewers.", "/notes/syllabus/" + p.id);
}
export default async function Page({ params }: Props) {
  const p = await get(params);
  return <ExplorerFolderPage folder={"syllabus/" + p.id} title={p.name + " syllabus"}
    description={"Explore all eight semesters of " + p.name + " and open each subject syllabus online."} />;
}
