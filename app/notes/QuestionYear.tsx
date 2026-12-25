"use client";
import PdfViewer from "@/components/PdfViewer";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
type Row = { question: string; label?: string; group?: string; image?: string; alt?: string };
export default function QuestionYear({ title, file, path, endpoint, coverage }: {
  title: string; file?: string; path: string; endpoint: string; coverage: string;
}) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[]>();
  const [error, setError] = useState(false);
  async function load() {
    setError(false);
    try {
      const response = await fetch(endpoint);
      if (!response.ok) throw Error();
      setRows(await response.json());
    } catch { setError(true); }
  }
  return <details className="document-folder" onToggle={(e) => {
    const next = e.currentTarget.open;
    setOpen(next);
    if (next && !file && !rows && !error) void load();
  }}>
    <summary>{title}</summary>
    {open && <div className="document-content">
      {file ? <>
        <PdfViewer file={file} title={title + " question paper"} />
        <div className="note-reader-actions"><a href={file} download>Download PDF ↓</a></div>
      </> : <>
        <p>{coverage}</p>
        {error ? <button onClick={load}>Retry loading questions</button> : !rows ? <p>Loading questions…</p> :
          <ol>{rows.map((r, i) => <li key={i}>
            {r.group && <small>Group {r.group} · </small>}{r.label && <small>Q{r.label} · </small>}{r.question}
            {r.image && <Image unoptimized src={"/notes/questions/" + r.image} alt={r.alt || "Question diagram"} width={634} height={426} />}
          </li>)}</ol>}
      </>}
      <Link href={path}>Open question page and solutions →</Link>
    </div>}
  </details>;
}
