import { bcaProjectSyllabuses } from "@/data/bcaProjectSyllabuses";
import s from "./projects.module.css";

export default function BcaSyllabusReader({ project }: { project: string }) {
  const syllabus = bcaProjectSyllabuses[project];
  if (!syllabus) return null;
  return <div className={s.textSyllabus}>
    <dl className={s.courseFacts}>
      <div><dt>Course title</dt><dd>{syllabus.title} ({syllabus.credits} Cr.)</dd></div>
      <div><dt>Course code</dt><dd>{syllabus.code}</dd></div>
      <div><dt>Year / semester</dt><dd>{syllabus.semester}</dd></div>
      <div><dt>Class load</dt><dd>{syllabus.classLoad}</dd></div>
    </dl>
    <p>TU BCA course text</p>
    <details open className={s.syllabusContents}>
      <summary>Syllabus contents</summary>
      <nav aria-label="Syllabus sections">
        {syllabus.sections.map((section, i) => <a key={section.title} href={"#syllabus-section-" + (i + 1)}>{section.title}</a>)}
      </nav>
    </details>
    {syllabus.sections.map((section, i) => <section className={s.syllabusSection} key={section.title} id={"syllabus-section-" + (i + 1)}>
      <h3>{section.title}</h3>
      {section.body ? section.body.split(/\n\s*\n/).map((paragraph, j) =>
        <p key={j} className={s.sourceText}>{paragraph.replace(/[ \t]+/g, " ")}</p>
      ) : <p className={s.note}>The syllabus lists this unit without further subtopics.</p>}
    </section>)}
  </div>;
}
