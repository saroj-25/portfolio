"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { paperLabel, type ExamFile } from "@/data/paperLabel";
import PdfViewer from "@/components/PdfViewer";
import s from "./paper-folder.module.css";

export default function PaperFolder({ subject, papers, revision, program = "TU BCA" }: {
  subject: string;
  program?: string;
  papers: ExamFile[];
  revision: { date: string; path: string }[];
}) {
  const [year, setYear] = useState(papers[0].year);
  useEffect(() => {
    function readHash() {
      const selected = location.hash.slice(1);
      if (papers.some((p) => p.year === selected)) setYear(selected);
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [papers]);
  const paper = papers.find((p) => p.year === year) ?? papers[0];
  function select(next: string) {
    setYear(next);
    location.hash = next;
  }
  return <section className={s.folder} aria-label={subject + " papers"}>
    <header className={s.heading}><p>{program} · {subject}</p><h1>{subject} question papers</h1></header>
    <div className={s.panes}>
      <nav className={s.files} aria-label="Uploaded papers">
        <strong>Paper files</strong>
        {papers.map((p) => <button key={p.year} type="button" aria-pressed={p.year === year} onClick={() => select(p.year)}>
          <span aria-hidden="true">▤</span> {paperLabel(p.year)} <small>PDF</small>
        </button>)}
      </nav>
      <div className={s.preview}>
        <div className={s.toolbar}><strong>{subject} · {paperLabel(paper.year)}</strong>
          <Link href={paper.path}>Open paper page →</Link>
          {paper.original && <a href={paper.original} download>Original Word file ↓</a>}
        </div>
        {paper.caution && <p>{paper.caution}</p>}
        {paper.note && <p>{paper.note}</p>}
        <PdfViewer file={paper.file} title={program + " " + subject + " " + paperLabel(paper.year)} />
      </div>
    </div>
    <nav className={s.links} aria-label="Question paper pages">
      {papers.map(p => <Link key={p.path} href={p.path}>{paperLabel(p.year)} paper</Link>)}
      {revision.map(y => <Link key={y.path} href={y.path}>{y.date} revision questions</Link>)}
    </nav>
  </section>;
}
