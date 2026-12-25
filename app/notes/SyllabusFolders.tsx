import Link from "next/link";
import { syllabusFolders } from "@/data/studyFolders";
import InlinePdf from "./InlinePdf";
export default function SyllabusFolders({ embedded = false }: { embedded?: boolean }) {
  return <section className="folder-browser" id="syllabus">
    {!embedded && <h2>Syllabus</h2>}
    <p>Choose a university and subject to read its syllabus here.</p>
    {syllabusFolders.map((p) => <details className="document-folder" key={p.id}>
      <summary>{p.name}</summary>
      <div className="document-content">
        {p.subjects.map((c) => <div key={c.slug}>
          {c.pdf ? <InlinePdf file={c.pdf} title={c.code + " · " + c.title + " · Sem " + c.semester} />
            : <p>{c.code} · {c.title} · Semester {c.semester}</p>}
          <Link className="folder-page-link" href={c.path} prefetch={false}>Subject syllabus page →</Link>
        </div>)}
      </div>
    </details>)}
  </section>;
}
