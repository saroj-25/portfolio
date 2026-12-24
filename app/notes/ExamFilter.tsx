"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import s from "./ExamFilter.module.css";
type Question = Record<
  "program" | "year" | "question" | "answer" | "example" | "image" | "alt",
  string
> & { label?: string; group?: string };
export default function ExamFilter({
  rows,
  links,
}: {
  rows: Question[];
  links: {
    program: string;
    date: string;
    year: string;
    path: string;
    coverage?: string;
    count: number;
  }[];
}) {
  const [program, setProgram] = useState("");
  const [year, setYear] = useState("");
  const programs = Array.from(new Set(rows.map((r) => r.program)));
  const pool = rows.filter((r) => !program || program === r.program);
  const years = Array.from(new Set(pool.map((r) => r.year)))
    .sort()
    .reverse();
  const shown = pool.filter((r) => !year || r.year === year);
  return (
    <div className={s.bank}>
      <div className={s.filters}>
        <label>
          Program
          <select
            aria-label="Program"
            value={program}
            onChange={(e) => {
              setProgram(e.target.value);
              setYear("");
            }}
          >
            <option value="">All programs</option>
            {programs.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Exam year
          <select aria-label="Exam year" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y} {+y >= 2070 ? "BS" : "AD"}
              </option>
            ))}
          </select>
        </label>
        <span role="status">
          {shown.length} {shown.length === 1 ? "question" : "questions"}
        </span>
      </div>
      <nav
        aria-label="Year-wise hints"
        className="note-reader-actions"
        style={{ marginBottom: 20 }}
      >
        <strong>Open questions with hints</strong>
        {links
          .filter((l) =>
            shown.some((r) => r.year === l.year && r.program === l.program),
          )
          .map((l) => (
            <Link key={l.path} href={l.path}>
              {l.program} {l.date} · {l.count}{" "}
              {l.coverage === "all"
                ? "paper questions"
                : l.coverage === "written"
                  ? "written questions"
                  : "selected questions"}
            </Link>
          ))}
      </nav>
      {shown.map((r, i) => (
        <details key={r.program + "-" + r.year + "-" + i}>
          <summary>
            <small>
              {r.program} · {r.year} ·{" "}
              {r.group ? "Group " + r.group + " · " : ""}{" "}
              {r.label ? "Q" + r.label : "Practice"}
            </small>
            {r.question}
          </summary>
          {r.image && (
            <Image
              unoptimized
              loading="lazy"
              src={"/notes/questions/" + r.image}
              alt={r.alt}
              width={r.image === "dsa-2023.png" ? 634 : 583}
              height={r.image === "dsa-2023.png" ? 426 : 418}
            />
          )}
          <details>
            <summary>Show hint</summary>
            <p>{r.answer}</p>
            {r.example && <pre>{r.example}</pre>}
          </details>
        </details>
      ))}
    </div>
  );
}
