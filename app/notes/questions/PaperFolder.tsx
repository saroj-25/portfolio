"use client";
import { useEffect, useState } from "react";
import PdfViewer from "@/components/PdfViewer";
import s from "./paper-folder.module.css";

type Paper = { year: string; file: string; original?: string };
export default function PaperFolder({ subject, papers }: { subject: string; papers: Paper[] }) {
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
    <header className={s.heading}><p>TU BCA · {subject}</p><h1>{subject} question papers</h1></header>
    <div className={s.panes}>
      <nav className={s.files} aria-label="Uploaded papers">
        <strong>Paper files</strong>
        {papers.map((p) => <button key={p.year} type="button" aria-pressed={p.year === year} onClick={() => select(p.year)}>
          <span aria-hidden="true">▤</span> {p.year} <small>PDF</small>
        </button>)}
      </nav>
      <div className={s.preview}>
        <div className={s.toolbar}><strong>{subject} · {paper.year}</strong>
          {paper.original && <a href={paper.original} download>Original Word file ↓</a>}
        </div>
        <PdfViewer file={paper.file} title={"TU BCA " + subject + " " + paper.year} />
      </div>
    </div>
  </section>;
}
