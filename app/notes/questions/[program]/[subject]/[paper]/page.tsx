import Link from "next/link";
import { notFound } from "next/navigation";
import NoteReader from "@/components/NoteReader";
import { cProgrammingPdfs } from "@/data/cProgrammingPdfs";
import { notesMetadata } from "@/app/notes/metadata";

type Props = { params: Promise<{ program: string; subject: string; paper: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return cProgrammingPdfs.map((p) => ({ program: "tu-bca", subject: "c-programming", paper: p.year }));
}
async function getPaper(params: Props["params"]) {
  const { program, subject, paper } = await params;
  if (program !== "tu-bca" || subject !== "c-programming") notFound();
  return cProgrammingPdfs.find((p) => p.year === paper) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const p = await getPaper(params);
  return notesMetadata("TU BCA C Programming Question Paper " + p.year, "View and download the TU BCA C Programming " + p.year + " CACS-151 question paper.", p.path);
}
export default async function Page({ params }: Props) {
  const p = await getPaper(params);
  const title = "TU BCA C Programming Question Paper " + p.year;
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/questions/tu-bca/c-programming">C Programming old questions</Link> / {p.year}</nav>
    <header className="detail-intro">
      <p className="eyebrow">TU BCA · CACS-151 · SEMESTER II</p>
      <h1>{title}</h1>
      <p>Read the supplied exam paper here or download the PDF. This paper follows the earlier syllabus.</p>
    </header>
    <NoteReader file={p.file} title={title} />
    <p><Link href="/notes/c-programming">C Programming notes →</Link></p>
  </>;
}
