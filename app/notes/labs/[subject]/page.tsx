import { notFound } from "next/navigation";
import { labSubjects } from "@/data/labFolders";
import ExplorerFolderPage from "../../ExplorerFolderPage";
import { notesMetadata } from "../../metadata";

type Props = { params: Promise<{ subject: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return labSubjects.map((subject) => ({ subject: subject.slug }));
}
async function getSubject(params: Props["params"]) {
  const { subject } = await params;
  return labSubjects.find((s) => s.slug === subject) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const subject = await getSubject(params);
  return notesMetadata(subject.name + " Labs | Saroj Bhandari", subject.description,
    "/notes/labs/" + subject.slug);
}
export default async function SubjectLabs({ params }: Props) {
  const subject = await getSubject(params);
  return <ExplorerFolderPage folder={"labs/" + subject.slug}
    title={subject.name + " labs"} description={subject.description} />;
}
