import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/data/seo";
import { notesMetadata } from "../../metadata";
import s from "../../study.module.css";
import CompareCourses from "../CompareCourses";
import { comparisons } from "@/data/comparisons";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
async function get(params: Props["params"]) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const g = await get(params);
  return notesMetadata(g.title, g.answer, "/notes/guides/" + g.slug);
}
export default async function Guide({ params }: Props) {
  const g = await get(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: g.title,
    description: g.answer,
    mainEntityOfPage: SITE_URL + "/notes/guides/" + g.slug,
    author: {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: "Saroj Bhandari",
      url: SITE_URL + "/notes/author",
    },
    citation: g.sources.map((x) => x[1]),
    inLanguage: ["en", "ne"],
  };
  return (
    <article className={s.article}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/notes/guides">← Degree guides</Link>
      <h1>{g.title}</h1>
      <p>
        By <Link href="/notes/author">Saroj Bhandari</Link>
      </p>
      <div className={s.panel}>
        <strong>{g.answer}</strong>
        <p lang="ne">{g.ne}</p>
      </div>
      {g.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      {g.slug === "tu-vs-fwu-bsc-csit-syllabus" && <CompareCourses items={comparisons} />}
      <h2>University course documents</h2>
      <ul>
        {g.sources.map(([label, url]) => (
          <li key={url}>
            <a href={url}>{label} ↗</a>
          </li>
        ))}
      </ul>
      <h2>Explore the courses</h2>
      <div className={s.row}>
        {g.links.map(([label, url]) => (
          <Link key={url} href={url}>
            {label}
          </Link>
        ))}
      </div>
    </article>
  );
}
