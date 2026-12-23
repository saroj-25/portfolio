"use client";
import { useState } from "react";
import Link from "next/link";
import s from "./study.module.css";
type Hit = { title: string; path: string; text: string };
export default function PaperSearch() {
  const [query, set] = useState(""),
    [index, load] = useState<Hit[]>(),
    [failed, fail] = useState(false);
  async function get() {
    if (index) return;
    fail(false);
    try {
      const r = await fetch("/notes/exam-index.json");
      if (!r.ok) throw Error();
      load(await r.json());
    } catch {
      fail(true);
    }
  }
  const q = query.trim().toLowerCase();
  const hits =
    q && index
      ? index.filter((e) => (e.title + " " + e.text).toLowerCase().includes(q))
      : [];
  const [limit, more] = useState(12);
  return (
    <section className={s.panel}>
      <h2>Find an exam question</h2>
      <input
        type="search"
        placeholder="Try normalization, linked list or 2081"
        aria-label="Search exam text"
        onFocus={get}
        value={query}
        onChange={(e) => {
          set(e.target.value);
          more(12);
        }}
      />
      <p>
        Includes typed questions and text extracted from scans. Check the
        original page for diagrams, numbers and symbols.
      </p>
      {failed ? (
        <button onClick={get}>Retry loading questions</button>
      ) : (
        q && (
          <p role="status">
            {index ? hits.length + " matching pages" : "Loading questions…"}
          </p>
        )
      )}
      {hits.slice(0, limit).map((h) => {
        const pos = Math.max(0, h.text.toLowerCase().indexOf(q) - 55);
        return (
          <p key={h.path}>
            <Link href={h.path}>{h.title}</Link>
            <br />
            {pos > 0 ? "…" : ""}
            {h.text.slice(pos, pos + 170)}
            {h.text.length > pos + 170 ? "…" : ""}
          </p>
        );
      })}
      {hits.length > limit && (
        <button onClick={() => more(limit + 12)}>More matches</button>
      )}
    </section>
  );
}
