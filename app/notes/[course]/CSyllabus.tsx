import Link from "next/link";
import NoteReader from "@/components/NoteReader";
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
      <nav aria-label="Jump to C programming unit" className="c-jump">
        {bcaUnits.map((unit) => (
          <a key={unit.number} href={"#unit-" + unit.number}>
            Unit {unit.number}
          </a>
        ))}
        <a href="#extra">Supplement</a>
      </nav>
      {bcaUnits.map((unit) => (
        <section
          className="c-unit"
          key={unit.number}
          id={"unit-" + unit.number}
        >
          <p className="eyebrow">
            UNIT 0{unit.number} · {unit.hours} HOURS · {unit.pages} PDF PAGES
          </p>
          <h2>{unit.title}</h2>
          <p>{unit.summary}</p>
          <NoteReader
            file={unit.file}
            title={"BCA-102 · Unit " + unit.number + " · " + unit.title}
          />
          <h3>Topic practice</h3>
          <div className="c-topics">
            {unit.topics.map((slug) => (
              <Link key={slug} href={"/notes/c-programming/" + slug}>
                {lessons.find((u) => u.slug === slug)?.title} →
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
      <section className="notes-course-guide" id="extra">
        <h2>Supplementary reading</h2>
        <Link href="/notes/c-programming/programming-techniques">
          Programming techniques and modular design →
        </Link>
        <p>
          The original lecture PDFs remain on the topic pages. Their cover
          numbers follow the earlier collection. Use the six unit PDFs above for
          BCA-102.
        </p>
      </section>
    </>
  );
}
