import Link from "next/link";
import { semesters, programs } from "@/data/study";
import s from "./study.module.css";
export default function StudyNav() {
  return (
    <section id="programs" className={s.panel}>
      <p className="eyebrow">STUDY BY SEMESTER</p>
      <h2>Choose your program</h2>
      {programs.map((p) => (
        <details key={p.id} className={s.program}>
          <summary>
            {p.name} <span>8 semesters</span>
          </summary>
          <Link href={p.path}>{p.name} full syllabus →</Link>
          <nav className={s.row} aria-label={p.name}>
            {semesters
              .filter((x) => x.program.id === p.id)
              .map((x) => (
                <Link key={x.slug} href={x.path} prefetch={false}>
                  Semester {x.term.semester}
                </Link>
              ))}
          </nav>
        </details>
      ))}
    </section>
  );
}
