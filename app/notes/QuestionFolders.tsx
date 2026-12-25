import Link from "next/link";
import { questionCatalog } from "@/data/questionCatalog";
import { questionPdf } from "@/data/studyFolders";
import QuestionYear from "./QuestionYear";
export default function QuestionFolders({ embedded = false }: { embedded?: boolean }) {
  return <section className="folder-browser" id="old-questions">
    {!embedded && <h2>Old questions</h2>}
    <p>Open a program, subject and exam year to read the questions.</p>
    {questionCatalog.map((p) => <details className="document-folder" key={p.id}>
      <summary>{p.name}</summary>
      <div className="document-content">
        {p.subjects.map((c) => <details className="document-folder" key={c.course}>
          <summary>{c.name}</summary>
          <div className="document-content">
            {c.years.map((y) => <QuestionYear key={y.path} title={y.date}
              file={questionPdf(p.exam, c.course, y.year)} path={y.path}
              endpoint={"/notes/question-content/" + p.id + "/" + c.course + "/" + y.slug}
              coverage={y.coverage ? "Available paper questions" : "Selected revision questions"} />)}
            <Link className="folder-page-link" href={c.path} prefetch={false}>Subject questions page →</Link>
          </div>
        </details>)}
      </div>
    </details>)}
  </section>;
}
