"use client";
import { useState } from "react";
import papers from "@/data/tuPaperLinks.json";

export default function TuPaperDirectory({ program }: { program: "bca" | "csit" }) {
  const [query, setQuery] = useState("");
  const entries = papers.filter((p) => p.program === program &&
    (p.title + " semester " + p.semester).toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="detail-intro" id="tu-paper-directory">
    <h2>TU Papers reference directory</h2>
    <p>Browse available subject and year links from TU Papers. These links open the original site.</p>
    <label>Find a subject or semester
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search subjects" />
    </label>
    {entries.length === 0 && <p>No matching subjects.</p>}
    {Array.from(new Set(entries.map((p) => p.semester))).sort((a,b) => a-b).map((sem) =>
      <details key={sem}>
        <summary>Semester {sem}</summary>
        {entries.filter((p) => p.semester === sem).map((p) => <details key={p.url}>
          <summary>{p.title}</summary>
          {p.papers.length ? <ul>{p.papers.map((y) => <li key={y.url}>
            <a href={y.url} target="_blank" rel="noopener noreferrer">{y.year} · View on TU Papers ↗</a>
          </li>)}</ul> : <a href={p.url} target="_blank" rel="noopener noreferrer">Browse subject on TU Papers ↗</a>}
        </details>)}
      </details>)}
  </section>;
}
