import Link from "next/link";
import { notesMetadata } from "../metadata";
import { questionCatalog } from "@/data/questionCatalog";
import PaperSearch from "../PaperSearch";
import QuestionBrowser from "./QuestionBrowser";
export const metadata = notesMetadata("Old Questions by Subject and Year | TU BCA, TU CSIT, FWU CSIT", "Browse subject-wise past questions and hints for TU BCA, TU BSc CSIT and FWU BSc CSIT.", "/notes/tu-questions");
export default function Page() {
  return <>
    <header className="detail-intro">
      <p className="eyebrow">EXAM PREPARATION</p>
      <h1>Old questions</h1>
      <p>Choose a program, open a semester and select a subject to find its exam years.</p>
    </header>
    <QuestionBrowser programs={questionCatalog.map((p) => ({
      id: p.id, name: p.name, exam: p.exam, path: p.path,
      subjects: p.subjects.map((c) => ({
        course: c.course, name: c.name, semester: c.semester, path: c.path, yearCount: c.years.length,
      })),
    }))} />
    <PaperSearch />
  </>;
}
