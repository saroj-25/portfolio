"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
type Row = { question: string; label?: string; group?: string; image?: string; alt?: string };
export default function ExplorerQuestions({ endpoint }: { endpoint: string }) {
  const [rows, setRows] = useState<Row[]>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch(endpoint, { signal: controller.signal });
      if (!response.ok) throw Error();
      const data: Row[] = await response.json();
      if (!controller.signal.aborted) setRows(data);
    }
    void load().catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [endpoint, attempt]);
  if (error) return <p role="alert">Could not load questions. <button onClick={() => { setError(false); retry(attempt + 1); }}>Retry</button></p>;
  if (!rows) return <p role="status">Loading questions…</p>;
  return <ol>{rows.map((r, i) => <li key={i}>
    {r.group && <small>Group {r.group} · </small>}{r.label && <small>Q{r.label} · </small>}{r.question}
    {r.image && <Image unoptimized src={"/notes/questions/" + r.image} alt={r.alt || "Question diagram"} width={634} height={426} />}
  </li>)}</ol>;
}
