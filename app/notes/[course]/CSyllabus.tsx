import Link from "next/link";
import { bcaUnits } from "@/data/bcaC";
import type { courses } from "@/data/programmingCourses";

export default function CSyllabus({ lessons: _lessons }: { lessons: (typeof courses)[number]["units"] }) {
  return <>
    <p className="notes-scope">Six chapters from the new TU BCA-102 syllabus. Each chapter contains one notes page and one lab.</p>
    <p><a href="https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14">Official 2025 syllabus ↗</a></p>
    {bcaUnits.map((u) => <details className="c-unit" key={u.number} id={"unit-" + u.number}>
      <summary><strong>Chapter {u.number} · {u.title}</strong></summary>
      <div className="c-topics">
        <Link href={"/notes/bca-102/unit-" + u.number}>Chapter notes →</Link>
        <Link href={"/notes/bca-102/unit-" + u.number + "/lab"}>Chapter lab →</Link>
      </div>
    </details>)}
  </>;
}
