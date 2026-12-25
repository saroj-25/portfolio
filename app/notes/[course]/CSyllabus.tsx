import { cLabPath, cLabs, programCount } from "@/data/cLabs";
import Link from "next/link";
import content from "@/data/cLessons.json";
import { cOutline, cOutlineConcepts } from "@/data/cOutline";
import { bcaUnits, labs } from "@/data/bcaC";
import type { courses } from "@/data/programmingCourses";
import CPractice from "./CPractice";

export default function CSyllabus({
  lessons,
}: {
  lessons: (typeof courses)[number]["units"];
}) {
  return (
    <>
      <div className="note-reader-actions">
        <Link href="/notes/semester/tu-bca-1">TU BCA semester 1</Link>
        <a href="https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14">
          BCA-102 · 2025 syllabus, pp. 14–19 ↗
        </a>
        <Link href="/notes/practice#code">Run C code</Link>
      </div>
      <p className="notes-scope">
        Follow the six units of the 2025 TU BCA-102 syllabus. Each lesson
        includes a definition, key points, syntax, a program and its output.
        Use Classroom mode to work through concepts one at a time.
      </p>
      <Link href={cLabPath} className="text-link">
        {cLabs.length} practical labs · {programCount} programs with outputs →
      </Link>
      <nav aria-label="Jump to C programming unit" className="c-jump">
        {bcaUnits.map((unit) => (
          <a key={unit.number} href={"#unit-" + unit.number}>
            Unit {unit.number}
          </a>
        ))}

      </nav>
      {bcaUnits.map((unit) => (
        <section
          className="c-unit"
          key={unit.number}
          id={"unit-" + unit.number}
        >
          <p className="eyebrow">
            UNIT 0{unit.number} · {unit.hours} HOURS · {unit.topics.length}{" "}
            {unit.topics.length === 1 ? "LESSON" : "LESSONS"}
          </p>
          <h2>{unit.title}</h2>
          <Link
            className="text-link"
            href={"/notes/bca-102/unit-" + unit.number}
          >
            Unit {unit.number} syllabus checklist, practice programs and viva →
          </Link>
          <h3>Topics in the 2025 syllabus</h3>
          <ul className="c-outline">
            {cOutline[unit.number - 1].map(([number, title, slug], index) => (
              <li key={number + title}>
                <Link href={"/notes/c-programming/" + slug + "#concept-" + cOutlineConcepts[unit.number - 1][index]}>
                  <span>{number}</span> {title} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p>{unit.summary}</p>
          <div className="lesson-index">
            {unit.topics.map((slug) => {
              const parts = content[slug as keyof typeof content];
              return (
                <Link key={slug} href={"/notes/c-programming/" + slug}>
                  <strong>
                    {lessons.find((item) => item.slug === slug)?.title} →
                  </strong>
                  <span>
                    {parts.length} concepts ·{" "}
                    {parts.map((x) => x.title).join(" · ")}
                  </span>
                </Link>
              );
            })}
          </div>
          <h3>Related labs</h3>
          <div className="c-topics">
            {cLabs
              .filter((l) => l.unit === unit.number)
              .map((l) => (
                <Link key={l.slug} href={l.path}>
                  Lab {l.number} · {l.title} →
                </Link>
              ))}
          </div>
          <div className="c-lab">
            <b>Lab exercise</b>
            <p>{unit.lab}</p>
            <details>
              <summary>Worked lab program and result</summary>
              {unit.number === 6 && (
                <p>
                  Put <code>30 280</code> in coords.txt. Compile as main, then
                  run <code>./main coords.txt &gt; ball.svg</code>. This version
                  draws with SVG so you can view the result without a graphics
                  library.
                </p>
              )}
              <CPractice
                code={labs[unit.number - 1].code}
                input={labs[unit.number - 1].input}
              />
              <details>
                <summary>Reveal result</summary>
                <pre className="c-result">{labs[unit.number - 1].output}</pre>
              </details>
            </details>
            {unit.examples.map(([name, explanation, code]) => (
              <details key={name}>
                <summary>{name}</summary>
                <p>{explanation}</p>
                <CPractice code={code} />
              </details>
            ))}
          </div>
        </section>
      ))}

    </>
  );
}
