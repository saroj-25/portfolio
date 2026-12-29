import { tuCsitPapers } from "@/data/tuCsitPapers";
import { fwuPapers } from "@/data/fwuPapers";
import ExamTranscript from "../../../ExamTranscript";
import Link from "next/link";
import { notFound } from "next/navigation";
import NoteReader from "@/components/NoteReader";
import { bcaPapers, paperLabel, type ExamFile } from "@/data/bcaPapers";
import { notesMetadata } from "@/app/notes/metadata";
import { SITE_URL } from "@/data/seo";
import examPdfText from "@/data/examPdfText.json";
import QuestionBackLink from "../../../QuestionBackLink";

type Props = { params: Promise<{ program: string; subject: string; paper: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return ([["tu-bca", bcaPapers], ["fwu-csit", fwuPapers], ["tu-csit", tuCsitPapers]] as const).flatMap(([program, courses]) =>
    courses.flatMap(course => course.papers.map(paper => ({ program, subject: course.course, paper: paper.year }))));
}

async function getPaper(params: Props["params"]) {
  const { program, subject, paper } = await params;
  const courses = program === "tu-bca" ? bcaPapers : program === "fwu-csit" ? fwuPapers : program === "tu-csit" ? tuCsitPapers : notFound();
  const course = courses.find(c => c.course === subject) ?? notFound();
  const file: ExamFile = course.papers.find(p => p.year === paper) ?? notFound();
  const label = paperLabel(file.year);
  const university = program === "fwu-csit" ? "FWU BSc CSIT" : program === "tu-csit" ? "TU BSc CSIT" : "TU BCA";
  const title = `${university} ${course.name} ${label} Question Paper`;
  const description = file.topics
    ? `TU BCA semester ${file.term ?? course.semester} · ${label} · ${course.name}. Practice ${file.topics}. Read Groups B and C or download the PDF.`
    : `Read or download the ${label} ${course.name} exam paper for ${university} semester ${course.semester} (${file.printedCode ?? course.code}).`;
  return { course, file, title, description, label, program, university };
}

export async function generateMetadata({ params }: Props) {
  const { title, description, file } = await getPaper(params);
  return notesMetadata(title, description, file.path);
}

export default async function Page({ params }: Props) {
  const { course, file, title, label, description, program, university } = await getPaper(params);
  const folder = "/notes/questions/" + program + "/" + course.course;
  const pdfText = (examPdfText as Record<string, string>)[file.file];
  const resource = {
    "@context": "https://schema.org", "@type": "LearningResource",
    name: title, description, url: SITE_URL + file.path,
    learningResourceType: "Exam paper", educationalLevel: "Undergraduate",
    about: course.name, inLanguage: "en",
    encoding: { "@type": "MediaObject", contentUrl: SITE_URL + file.file, encodingFormat: "application/pdf" },
  };
  return <>
    <QuestionBackLink href={folder}>Back to {course.name} papers</QuestionBackLink>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(resource).replace(/</g, "\\u003c") }} />
    <nav className="detail-breadcrumb">
      <Link href={"/notes/questions/" + program}>{university}</Link> / <Link href={folder}>{course.name}</Link> / {label}
    </nav>
    <header className="detail-intro">
      <p className="eyebrow">{file.printedCode ?? course.code} · SEMESTER {file.term ?? course.semester}</p>
      <h1>{title}</h1>
      <p>{description} {file.pages && (file.pages === 1 ? "This PDF contains one page." : `This PDF contains ${file.pages} pages.`)}</p>
      {file.note && <p>{file.note}</p>}
      <a href={file.file} download>Download PDF ↓</a>
      {file.original && <span> · <a href={file.original} download>Download original Word file ↓</a></span>}
    </header>
    {pdfText && !file.questions && !file.scanText && <section className="detail-intro">
      <h2>Searchable paper text</h2>
      <p>Extracted from the downloadable PDF. Refer to the PDF for diagrams and original formatting.</p>
      <div style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.65 }}>{pdfText}</div>
    </section>}
    {file.scanText && <section className="detail-intro">
      <h2>Searchable paper text</h2>
      <p>Automatically transcribed from the scanned paper. Check diagrams, formulas and unclear words against the PDF.</p>
      <div style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.65 }}>{file.scanText}</div>
      {file.scanSource && <p><Link href={file.scanSource}>View source collection →</Link></p>}
    </section>}
    {file.questions ? <>
      <ExamTranscript paper={file} />
      <details><summary>View printable PDF</summary><NoteReader file={file.file} title={title} /></details>
    </> : <NoteReader file={file.file} title={title} />}
    <p><Link href={folder}>All {course.name} papers →</Link></p>
    {["advanced-java", "artificial-intelligence", "multimedia"].includes(course.course) && (
      <p><Link href={course.course === "artificial-intelligence" ? "/notes/artificial-intelligence/bca" : "/notes/" + course.course}>{course.name} notes →</Link></p>
    )}
    {["dbms", "c-programming"].includes(course.course) && <p><Link href={"/notes/" + course.course}>{course.name} notes →</Link></p>}
  </>;
}
