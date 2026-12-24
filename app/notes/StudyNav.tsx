import Link from "next/link";
import { semesters, programs } from "@/data/study";
import s from "./study.module.css";
export default function StudyNav() {
  return (
    <section id="programs" className={s.panel}>
      <p className="eyebrow">STUDY BY SEMESTER</p>
      <h2>Choose your program</h2>
      {programs.map((p) => (
        <div key={p.id}>
          <strong><Link href={p.path}>{p.name} syllabus →</Link></strong>
          <nav className={s.row} aria-label={p.name}>
            {semesters
              .filter((x) => x.program.id === p.id)
              .map((x) => (
                <Link key={x.slug} href={x.path} prefetch={false}>
                  Semester {x.term.semester}
                </Link>
              ))}
          </nav>
        </div>
      ))}
    </section>
  );
}
