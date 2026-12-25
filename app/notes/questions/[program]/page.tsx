import TuPaperDirectory from "../TuPaperDirectory";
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
  return notesMetadata(p.name + " Old Questions by Subject and Year", "Read " + p.name + " past questions organized by subject and year.", "/notes/questions/" + p.id);
}
export default async function Page({ params }: Props) {
  const p = await get(params);
  return <>
    <ExplorerFolderPage folder={"questions/" + p.id} title={p.name + " old questions"} description="Select a subject and exam year to read the available questions." />
    {p.id === "tu-bca" && <TuPaperDirectory program="bca" />}
    {p.id === "tu-csit" && <TuPaperDirectory program="csit" />}
  </>;
}
