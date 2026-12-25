import Link from "next/link";
import { notFound } from "next/navigation";
import NoteReader from "@/components/NoteReader";
import { dbmsPapers } from "@/data/dbmsPapers";
import { cProgrammingPdfs } from "@/data/cProgrammingPdfs";
import { notesMetadata } from "@/app/notes/metadata";

type Props = { params: Promise<{ program: string; subject: string; paper: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...cProgrammingPdfs.map((p) => ({ program: "tu-bca", subject: "c-programming", paper: p.year })),
    ...dbmsPapers.map((p) => ({ program: "tu-bca", subject: "dbms", paper: p.year })),
  ];
}
async function getPaper(params: Props["params"]) {
  const { program, subject, paper } = await params;
  if (program === "tu-bca" && subject === "dbms") {
    const p = dbmsPapers.find((p) => p.year === paper) ?? notFound();
    return { ...p, dbms: true };
  }
  if (program !== "tu-bca" || subject !== "c-programming") notFound();
  return { ...(cProgrammingPdfs.find((p) => p.year === paper) ?? notFound()), dbms: false };
}
export async function generateMetadata({ params }: Props) {
  const p = await getPaper(params);
  return notesMetadata("TU BCA " + (p.dbms ? "DBMS" : "C Programming") + " Question Paper " + p.year, "View and download the TU BCA " + (p.dbms ? "DBMS" : "C Programming") + " " + p.year + " question paper.", p.path);
}
export default async function Page({ params }: Props) {
  const p = await getPaper(params);
  const subject = p.dbms ? "DBMS" : "C Programming";
  const title = "TU BCA " + subject + " Question Paper " + p.year;
  return <>
    <nav className="detail-breadcrumb"><Link href={"/notes/questions/tu-bca/" + (p.dbms ? "dbms" : "c-programming")}>{subject} old questions</Link> / {p.year}</nav>
    <header className="detail-intro">
      <p className="eyebrow">{p.dbms ? "TU BCA · SEMESTER IV" : "TU BCA · CACS-151 · SEMESTER II"}</p>
      <h1>{title}</h1>
      <p>Read the supplied exam paper here or download the original file.</p>
    </header>
    <NoteReader file={p.file} title={title} />
    {"original" in p && p.original && <p><a href={p.original} download>Download original Word file ↓</a></p>}
    <p><Link href={p.dbms ? "/notes/dbms" : "/notes/c-programming"}>{subject} notes →</Link></p>
  </>;
}
