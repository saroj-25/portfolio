"use client";
import { useState } from "react";
import Link from "next/link";
import s from "../study.module.css";
type Program = { id: string; name: string; exam: string; path: string; subjects: {
  course: string; name: string; semester: number; path: string; yearCount: number;
}[] };
export default function QuestionBrowser({ programs }: { programs: Program[] }) {
  const [program, setProgram] = useState("");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const groups = programs.filter((p) => !program || p.id === program).map((p) => ({
    ...p, subjects: p.subjects.filter((c) => (c.name + " " + c.course).toLowerCase().includes(q)),
  }));
  return <>
    <div className={s.panel}>
      <label>Program
        <select value={program} onChange={(e) => setProgram(e.target.value)}>
          <option value="">All programs</option>
          {programs.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      <label>Find a subject
        <input type="search" placeholder="Try DBMS, AI or C programming" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {(program || query) && <button onClick={() => { setProgram(""); setQuery(""); }}>Clear filters</button>}
    </div>
    {groups.map((p) => <section key={p.id} className={s.panel} id={p.exam.split(" ")[0].toLowerCase()}>
      <h2>{p.name}</h2>
      {!p.subjects.length && <p>No matching subjects.</p>}
      {Array.from(new Set(p.subjects.map((c) => c.semester))).map((sem) =>
        <details key={sem} open={q ? true : undefined} id={sem ? (p.id === "fwu-csit" ? "" : p.exam.toLowerCase() + "-") + "semester-" + sem : undefined}>
          <summary>{sem ? "Semester " + sem : "Other subjects"}</summary>
          <div className={s.row}>{p.subjects.filter((c) => c.semester === sem).map((c) =>
            <Link key={c.course} href={c.path}>{c.name} · {c.yearCount} years →</Link>
          )}</div>
        </details>
      )}
      <Link href={p.path}>View {p.name} syllabus →</Link>
    </section>)}
  </>;
}
