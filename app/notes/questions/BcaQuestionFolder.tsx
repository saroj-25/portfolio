"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import s from "./paper-folder.module.css";

type Row = { question: string; answer: string; example: string; label?: string; group?: string; image: string; alt: string };
type Paper = { slug: string; date: string; path: string; rows: Row[]; complete: boolean };
export default function BcaQuestionFolder({ subject, papers }: { subject: string; papers: Paper[] }) {
  const [selected, select] = useState(papers[0]?.slug);
  useEffect(() => {
    function readHash() {
      const slug = location.hash.slice(1);
      if (papers.some(p => p.slug === slug)) select(slug);
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [papers]);
  const paper = papers.find(p => p.slug === selected) ?? papers[0];
  return <section className={s.folder}>
    <header className={s.heading}><p>TU BCA</p><h1>{subject} question papers</h1></header>
    {!paper ? <p>Question papers coming soon.</p> : <div className={s.panes}>
      <nav className={s.files} aria-label="Question years"><strong>Year folders</strong>
        {papers.map(p => <button key={p.slug} type="button" aria-pressed={p.slug === paper.slug}
          onClick={() => { select(p.slug); location.hash = p.slug; }}>{p.date}</button>)}
      </nav>
      <article className={s.preview}>
        <div className={s.toolbar}><strong>{subject} · {paper.date}</strong><Link href={paper.path}>Open year page →</Link></div>
        <p>{paper.complete ? "Available paper questions" : "Selected revision questions"}</p>
        <ol>{paper.rows.map((row, i) => <li key={i}>
          {(row.group || row.label) && <small>{row.group && "Group " + row.group + " · "}{row.label && "Q" + row.label}</small>}
          <p>{row.question}</p>
          {row.image && <Image unoptimized src={"/notes/questions/" + row.image} alt={row.alt || "Question diagram"} width={634} height={426} style={{ maxWidth: "100%", height: "auto" }} />}
          {row.answer && <details><summary>Show hint and explanation</summary><p>{row.answer}</p>{row.example && <pre>{row.example}</pre>}</details>}
        </li>)}</ol>
      </article>
    </div>}
  </section>;
}
