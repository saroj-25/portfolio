import Image from "next/image";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { SITE_URL, SCHOLAR_URL, profileStructuredData } from "@/data/seo";
import { notesMetadata } from "../metadata";
import { subjects } from "@/data/examYears";
import styles from "../study.module.css";

const path = "/notes/author";
export const metadata = notesMetadata(
  "Saroj Bhandari | Lecturer, Researcher and Author of BCA & CSIT Notes",
  "Meet Saroj Bhandari, an educator, software engineer and AI/ML researcher in Nepal. Explore his teaching materials, research and university study guides.",
  path,
);

export default function AuthorPage() {
  const person = profileStructuredData["@graph"].find(
    (entry) => entry["@type"] === "Person",
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE_URL + path,
    mainEntity: person,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Link href="/notes">← Study library</Link>
      <header className="study-author-profile">
        <Image src="/image/profile.webp" width={112} height={112} alt="Saroj Bhandari" />
        <div>
          <h1>Saroj Bhandari</h1>
          <p>Educator · Software engineer · AI/ML researcher</p>
          <p>Kathmandu, Nepal</p>
        </div>
      </header>
      <section className={styles.panel}>
        <h2>Teaching and research</h2>
        <p>Saroj is a computer science lecturer at Aadim National College and Texas International College, and founder of Kritim Mind Technologies. His teaching includes programming, data structures, databases, algorithms and artificial intelligence.</p>
        <p>His research explores retrieval-augmented generation for algorithm learning in Romanized Nepali and English.</p>
        <div className={styles.row}>
          <Link href="/#experience">Professional experience</Link>
          <Link href="/research/rag-nepali-algorithm-learning">Research publication</Link>
          <a href={SCHOLAR_URL}>Google Scholar</a>
          <a href={PERSONAL_INFO.github}>GitHub</a>
          <a href={PERSONAL_INFO.linkedin}>LinkedIn</a>
        </div>
      </section>
      <section className={styles.panel}>
        <h2>Study materials by Saroj Bhandari</h2>
        <p>Use these lessons alongside the syllabus for your own university and batch. Past question hints are educational explanations, and scanned papers retain the original question images for reference.</p>
        <div className={styles.row}>
          {Object.entries(subjects).map(([slug, name]) => <Link key={slug} href={"/notes/" + slug}>{name}</Link>)}
          <Link href="/notes/tu-questions">Past questions</Link>
          <Link href="/notes/practice">Interactive practice</Link>
          <Link href="/notes/guides">Degree comparison guides</Link>
        </div>
      </section>
    </>
  );
}
