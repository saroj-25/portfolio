import Link from "next/link";
import { Folder, FileText, FlaskConical } from "lucide-react";
import { bcaUnits } from "@/data/bcaC";
import type { courses } from "@/data/programmingCourses";

export default function CSyllabus({ lessons: _lessons }: { lessons: (typeof courses)[number]["units"] }) {
  return <>
    <section className="c-folder-library" aria-label="C Programming chapter folders">
      <h2>Chapter folders</h2>
      <p>Open a chapter folder to access its lecture notes, code examples and classroom view.</p>
      <div className="c-folder-list">
        {bcaUnits.map((u) => <details className="c-folder" key={u.number} id={"unit-" + u.number}>
          <summary><Folder size={23} aria-hidden="true" /><strong>Chapter {u.number} · {u.title}</strong></summary>
          <div className="c-folder-files">
            <Link href={"/notes/bca-102/unit-" + u.number}><FileText size={19} aria-hidden="true" /> Chapter {u.number} notes · {u.title}</Link>
          </div>
        </details>)}
        <Link className="c-folder-labs" href="/notes/questions/tu-bca/c-programming"><FileText size={22} aria-hidden="true" /> TU BCA C Programming past questions by year</Link>
        <Link className="c-folder-labs" href="/notes/labs/c-programming"><FlaskConical size={22} aria-hidden="true" /> C Programming lab solutions and outputs</Link>
      </div>
      <p><a href="https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14">Official TU BCA-102 syllabus · 2025 ↗</a></p>
    </section>
  </>;
}
