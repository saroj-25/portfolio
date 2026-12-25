import Link from "next/link";
import { bcaUnits } from "@/data/bcaC";
import type { courses } from "@/data/programmingCourses";

export default function CSyllabus({ lessons: _lessons }: { lessons: (typeof courses)[number]["units"] }) {
  return <>
    <p className="notes-scope">Six chapters from the new TU BCA-102 syllabus. Each chapter contains one notes page. Practical solutions are in the separate lab library.</p>
    <p><a href="https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14">Official 2025 syllabus ↗</a></p>
    <p><Link href="/notes/labs/c-programming">C Programming labs and solutions →</Link></p>
    {bcaUnits.map((u) => <details className="c-unit" key={u.number} id={"unit-" + u.number}>
      <summary><strong>Chapter {u.number} · {u.title}</strong></summary>
      <div className="c-topics">
        <Link href={"/notes/bca-102/unit-" + u.number}>Chapter notes →</Link>
      </div>
    </details>)}
  </>;
}
