"use client";
import { useState } from "react";
import Link from "next/link";
import type { comparisons } from "@/data/comparisons";
import s from "../study.module.css";
export default function CompareCourses({ items }: { items: typeof comparisons }) {
  const [index, select] = useState(0);
  const item = items[index];
  return <section className={s.panel} id="compare" aria-label="Compare courses">
    <h2>Compare TU and FWU courses</h2>
    <p>Select a subject to compare when it is taught and what you can practise.</p>
    <label>Subject
      <select value={index} onChange={(e) => select(Number(e.target.value))}>
        {items.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}
      </select>
    </label>
    <div className="notes-grid" aria-live="polite">
      {([["TU BSc CSIT", item.tu], ["FWU BSc CSIT", item.fwu]] as const).map(([label, course]) =>
        <article key={label} className={s.panel}>
          <h3>{label}</h3>
          <p>Semester {course.semester} · {course.code}</p>
          <strong>{course.title}</strong>
          <div className={s.row}>
            <Link href={course.path}>Semester →</Link>
            {course.pdf && <a href={course.pdf}>Syllabus ↗</a>}
          </div>
        </article>
      )}
    </div>
    <p><strong>Try it yourself</strong> · {item.project}</p>
  </section>;
}
