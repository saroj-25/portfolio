import Link from "next/link";
import { notFound } from "next/navigation";
import { fwuSubjects } from "@/data/fwuStudy";
import { scans } from "@/data/scans";
import { SITE_URL } from "@/data/seo";
import { notesMetadata } from "../../metadata";
import styles from "../../study.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return fwuSubjects.map(({ slug }) => ({ slug }));
}
async function find(params: Props["params"]) {
  const { slug } = await params;
  return fwuSubjects.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const s = await find(params);
  return notesMetadata(
    s.name + " Notes | FWU CSIT " + s.code + " Semester " + s.semester,
    "Study " +
      s.name +
      " for Far Western University BSc CSIT semester " +
      s.semester +
      ". Revise " +
      s.sections.map((x) => x.title).join(", ") +
      ", practice questions and related exam papers.",
    s.path,
  );
}
export default async function Subject({ params }: Props) {
  const s = await find(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: s.name + " — FWU CSIT " + s.code,
    url: SITE_URL + s.path,
    description: s.sections[0].text,
    educationalLevel: "Undergraduate",
    learningResourceType: "Revision notes",
    teaches: s.checklist,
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
        <Link href={"/notes/semester/fwu-csit-" + s.semester}>
          FWU Semester {s.semester}
        </Link>{" "}
        / {s.code}
      </nav>
      <header className="detail-intro">
        <p className="eyebrow">
          FWU BSc CSIT · {s.code} · SEMESTER {s.semester}
          {s.elective ? " · ELECTIVE " + s.elective : ""}
        </p>
        <h1>{s.name} Notes</h1>
        <p className="detail-description">
          Revision guide for Far Western University’s 2074 BS curriculum. Review
          the central concepts and practise an example before opening the past
          questions. Use the official syllabus for the full unit outline and lab
          requirements.
        </p>
        {s.code === "CSIT.423.3" && (
          <p>
            The curriculum table labels this option Network Administration,
            while its detailed outline is titled Network Security. This guide
            follows the detailed outline.
          </p>
        )}
        <p>
          Prepared by <Link href="/notes/author">Saroj Bhandari</Link>.
        </p>
        <div className={styles.row}>
          <a href={s.source} target="_blank" rel="noreferrer">View subject syllabus PDF ↗</a>
          <a href={s.source} download={s.slug + "-syllabus.pdf"}>Download syllabus PDF ↓</a>
          {s.sharedPath && (
            <Link href={s.sharedPath}>Full shared-topic lecture notes →</Link>
          )}
          <Link href="#practice">Practice question</Link>
          <Link href="#papers">Exam papers</Link>
        </div>
      </header>
      <section className={styles.panel}>
        <h2>Curriculum revision checklist</h2>
        <ul>
          {s.checklist.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>
      <section className={styles.panel}>
        <h2>Key concepts</h2>
        {s.sections.map((part) => (
          <section key={part.title}>
            <h3>{part.title}</h3>
            <p>{part.text}</p>
          </section>
        ))}
      </section>
      <section className={styles.panel} id="practice">
        <h2>Practice question</h2>
        <p>{s.question}</p>
        <details>
          <summary>Show hint</summary>
          <p>{s.hint}</p>
        </details>
      </section>
      <section className={styles.panel} id="papers">
        <h2>Past questions and hints</h2>
        {s.papers.length > 0 ? (
          <div className={styles.row}>
            {s.papers.map((p) => (
              <Link href={p.path} key={p.path}>
                {s.name} · {p.date}
              </Link>
            ))}
          </div>
        ) : (
          <p>Browse the semester collections for available past papers.</p>
        )}
        <div className={styles.row}>
          {scans
            .filter((p) => p.semester === s.semester)
            .map((p) => (
              <Link href={p.path} key={p.path}>
                {p.title}
              </Link>
            ))}
        </div>
      </section>
      <section className={styles.panel}>
        <h2>Other subjects in semester {s.semester}</h2>
        <div className={styles.row}>
          {fwuSubjects
            .filter((c) => c.semester === s.semester && c.code !== s.code)
            .map((c) => (
              <Link key={c.code} href={c.path}>
                {c.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
