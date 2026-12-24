import Link from "next/link";
import { notFound } from "next/navigation";
import { bcaUnits } from "@/data/bcaC";
import review from "@/data/bca102Review.json";
import { courses } from "@/data/programmingCourses";
import { cLabs } from "@/data/cLabs";
import { SITE_URL } from "@/data/seo";
import { notesMetadata } from "../../metadata";
import CPractice from "../../[course]/CPractice";
import styles from "../../study.module.css";

type Props = { params: Promise<{ unit: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return bcaUnits.map((u) => ({ unit: "unit-" + u.number }));
}
async function find(params: Props["params"]) {
  const { unit } = await params;
  const u = bcaUnits.find((u) => "unit-" + u.number === unit) ?? notFound();
  return {
    ...u,
    review: review.find((r) => r.unit === u.number)!,
    path: "/notes/bca-102/" + unit,
  };
}
export async function generateMetadata({ params }: Props) {
  const u = await find(params);
  return notesMetadata(
    "BCA-102 Unit " + u.number + " " + u.title + " | TU BCA C Programming 2025",
    "TU BCA first semester 2025 C programming Unit " +
      u.number +
      ": " +
      u.title +
      ". Syllabus checklist, lecture notes, tested C programs with outputs and exam revision questions.",
    u.path,
  );
}
export default async function Unit({ params }: Props) {
  const u = await find(params);
  const course = courses.find((c) => c.slug === "c-programming")!;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "BCA-102 Unit " + u.number + " " + u.title,
    url: SITE_URL + u.path,
    educationalLevel: "TU BCA semester 1",
    learningResourceType: "Study guide and practical exercises",
    teaches: u.review.checklist,
    inLanguage: "en",
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: "Saroj Bhandari",
      url: SITE_URL + "/notes/author",
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="detail-breadcrumb">
        <Link href="/notes">Notes</Link> /{" "}
        <Link href="/notes/c-programming">BCA-102</Link> / Unit {u.number}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          TU BCA · 2025 SYLLABUS · SEMESTER 1 · {u.hours} THEORY HOURS
        </p>
        <h1>
          Unit {u.number} · {u.title}
        </h1>
        <p>{u.summary}</p>
        <p>
          By <Link href="/notes/author">Saroj Bhandari</Link>
        </p>
        <div className={styles.row}>
          <Link href="/notes/tu-bca-syllabus#bca-102">New BCA syllabus</Link>
          <a href="https://portal.tu.edu.np/downloads/2025_12_02_14_12_19.pdf#page=14">
            Official BCA-102 outline ↗
          </a>
          <Link href="#programs">Practice programs</Link>
        </div>
      </header>
      <nav className={styles.row} aria-label="BCA-102 units">
        {bcaUnits.map((n) => (
          <Link
            key={n.number}
            href={"/notes/bca-102/unit-" + n.number}
            aria-current={n.number === u.number ? "page" : undefined}
          >
            Unit {n.number}
          </Link>
        ))}
      </nav>
      <section className={styles.panel}>
        <h2>2025 syllabus coverage</h2>
        <ul>
          {u.review.checklist.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3>Detailed lecture lessons</h3>
        <div className={styles.row}>
          {u.topics.map((slug) => (
            <Link key={slug} href={"/notes/c-programming/" + slug}>
              {course.units.find((c) => c.slug === slug)?.title}
            </Link>
          ))}
        </div>
      </section>
      <section id="programs" className={styles.panel}>
        <h2>Practice programs with output</h2>
        <p>
          Build each example with a C11 compiler. Predict the output first, then
          compare it to the sample result. Use the stated input or command-line
          argument.
        </p>
        {u.review.programs.map((p) => (
          <article key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.task}</p>
            <CPractice code={p.code} input={p.input || undefined} />
            {p.args.length > 0 && (
              <p>
                Run <code>./main {p.args.join(" ")}</code>
              </p>
            )}
            <details>
              <summary>Show output and hint</summary>
              <pre>{p.output}</pre>
              <p>{p.hint}</p>
            </details>
          </article>
        ))}
      </section>
      <section className={styles.panel}>
        <h2>Viva and exam revision</h2>
        {u.review.review.map(([question, hint]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{hint}</p>
          </details>
        ))}
      </section>
      <section className={styles.panel}>
        <h2>Practical labs and past questions</h2>
        <div className={styles.row}>
          {cLabs
            .filter((l) => l.unit === u.number)
            .map((l) => (
              <Link key={l.path} href={l.path}>
                Lab {l.number} · {l.title}
              </Link>
            ))}
          <Link href="/notes/c-programming#questions">
            Past C exam questions and hints
          </Link>
          <Link href="/notes/practice#code">Online C editor</Link>
        </div>
      </section>
    </>
  );
}
