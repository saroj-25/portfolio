"use client";
import { useState } from "react";
import Link from "next/link";
import s from "../study.module.css";
type Guide = { slug: string; title: string; answer: string; ne: string };
export default function GuideBrowser({ guides }: { guides: Guide[] }) {
  const [query, setQuery] = useState("");
  const shown = guides.filter((g) => (g.title + " " + g.answer).toLowerCase().includes(query.trim().toLowerCase()));
  return <section>
    <h2>Student guides</h2>
    <label>Find a guide
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try BCA, CSIT or engineering" />
    </label>
    {!shown.length && <p>No guides match. Try another degree name.</p>}
    {shown.map((g) => <article key={g.slug} className={s.panel}>
      <h3><Link href={"/notes/guides/" + g.slug}>{g.title} →</Link></h3>
      <p>{g.answer}</p>
      <details><summary>Read in Nepali</summary><p lang="ne">{g.ne}</p></details>
    </article>)}
  </section>;
}
