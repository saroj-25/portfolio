import Link from "next/link";
import { fwuSubjects } from "@/data/fwuStudy";
import { semesters } from "@/data/study";
import { examYears, subjects } from "@/data/examYears";
import { examSemester, programs } from "@/data/paperGroups";
import styles from "./study.module.css";

const relatedTopics: Record<string, string[]> = {
  "c-programming": ["data-structures-and-algorithms"],
  "data-structures-and-algorithms": [
    "c-programming",
    "design-and-analysis-of-algorithms",
    "artificial-intelligence",
  ],
  "design-and-analysis-of-algorithms": [
    "data-structures-and-algorithms",
    "artificial-intelligence",
  ],
  "artificial-intelligence": [
    "data-structures-and-algorithms",
    "design-and-analysis-of-algorithms",
  ],
  "advanced-java": ["dbms"],
  dbms: ["advanced-java"],
  multimedia: ["artificial-intelligence"],
};

export default function RelatedStudy({
  subject,
  current,
  program,
}: {
  subject: string;
  current: string;
  program?: string;
}) {
  const name = subjects[subject];
  const curriculum = semesters.filter((semester) =>
    semester.subjects.some((course) => course.slug === subject),
  );
  const examTerm = program ? examSemester(program, subject) : undefined;
  const examSemesterPage = semesters.find(
    (semester) =>
      semester.program.exam === program && semester.term.semester === examTerm,
  );
  const papers = examYears.filter(
    (paper) => paper.course === subject && paper.path !== current,
  );
  // Keep a recent paper from each program useful for this subject.
  const recentPapers = Object.keys(programs).flatMap((examProgram) =>
    papers.filter((paper) => paper.program === examProgram).slice(0, 2),
  );
  return (
    <section className={styles.panel} aria-label="Related study resources">
      <h2>Related study resources</h2>
      {name && current !== "/notes/" + subject && (
        <p>
          <Link href={"/notes/" + subject}>{name} notes and all units →</Link>
        </p>
      )}
      {(curriculum.length > 0 || examSemesterPage) && (
        <>
          <h3>Semester guides</h3>
          <div className={styles.row}>
            {Array.from(
              new Map(
                [
                  ...curriculum,
                  ...(examSemesterPage ? [examSemesterPage] : []),
                ].map((term) => [term.path, term]),
              ).values(),
            ).map((term) => (
              <Link key={term.path} href={term.path} prefetch={false}>
                {term.title}
              </Link>
            ))}
          </div>
        </>
      )}
      {recentPapers.length > 0 && (
        <>
          <h3>Past questions and hints</h3>
          <div className={styles.row}>
            {recentPapers.map((paper) => (
              <Link key={paper.path} href={paper.path} prefetch={false}>
                {programs[paper.program as keyof typeof programs]} ·{" "}
                {paper.date}
              </Link>
            ))}
          </div>
          <Link
            href={
              name ? "/notes/" + subject + "#questions" : "/notes/tu-questions"
            }
          >
            Browse more questions →
          </Link>
        </>
      )}
      {fwuSubjects
        .filter((s) => s.subject === subject && s.path !== current)
        .map((s) => (
          <p key={s.code}>
            <Link href={s.path}>
              FWU {s.code} · {s.name} revision notes
            </Link>
          </p>
        ))}
      <h3>Practise and explore</h3>
      <div className={styles.row}>
        {subject === "c-programming" && (
          <Link href="/notes/c-labs">C programming labs</Link>
        )}
        {[
          "artificial-intelligence",
          "data-structures-and-algorithms",
          "design-and-analysis-of-algorithms",
        ].includes(subject) && (
          <Link href="/notes/ai-search-visualizer">AI search visualizer</Link>
        )}
        {[
          "data-structures-and-algorithms",
          "design-and-analysis-of-algorithms",
        ].includes(subject) && (
          <Link href="/notes/practice#sort">Sorting visualizer</Link>
        )}
        <Link href="/notes/practice#quiz">MCQ practice</Link>
        <Link href="/notes/practice#viva">Viva preparation</Link>
        {(relatedTopics[subject] ?? []).map((slug) => (
          <Link key={slug} href={"/notes/" + slug}>
            {subjects[slug]}
          </Link>
        ))}
      </div>
    </section>
  );
}
