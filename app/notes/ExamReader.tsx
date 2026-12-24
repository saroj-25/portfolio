"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { scanStatus, scanLabel } from "@/data/scanReview";
import s from "./reader.module.css";
export default function ExamReader({
  id,
  title,
  pages,
  start = 1,
  chapters = [],
  texts,
}: {
  id: string;
  title: string;
  pages: number;
  start?: number;
  texts?: string[];
  chapters?: { name: string; page: number }[];
}) {
  const [page, setPage] = useState(start);
  const [zoom, setZoom] = useState(100);
  const [rotation, rotate] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!texts) return;
    const read = () => {
      const n = Number(location.hash.match(/^#page-(\d+)$/)?.[1]);
      if (n >= 1 && n <= pages) {
        setPage(n);
        document.getElementById("paper-reader")?.scrollIntoView();
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [texts, pages]);
  function go(n: number) {
    if (texts) history.replaceState(history.state, "", "#page-" + n);
    setPage(n);
    rotate(0);
    viewport.current?.scrollTo(0, 0);
  }
  return (
    <section id="paper-reader" className={s.reader} aria-label={title}>
      {chapters.length > 0 && (
        <select
          className={s.jump}
          aria-label="Jump to subject"
          value={chapters.filter((c) => c.page <= page).at(-1)?.page ?? ""}
          onChange={(e) => go(Number(e.target.value))}
        >
          {chapters.map((c) => (
            <option key={c.page} value={c.page}>
              {c.name}
            </option>
          ))}
        </select>
      )}
      <div className={s.tools}>
        <button disabled={page === 1} onClick={() => go(page - 1)}>
          ← Prev
        </button>
        <label>
          Page{" "}
          <select
            aria-label="Page number"
            value={page}
            onChange={(e) => go(+e.target.value)}
          >
            {Array.from({ length: pages }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>{" "}
          / {pages}
        </label>
        <button disabled={page === pages} onClick={() => go(page + 1)}>
          Next →
        </button>
        <div>
          <button
            aria-label="Zoom out"
            disabled={zoom === 100}
            onClick={() => setZoom(zoom - 50)}
          >
            −
          </button>
          <button aria-label="Reset zoom" onClick={() => setZoom(100)}>
            {zoom}%
          </button>
          <button
            aria-label="Zoom in"
            disabled={zoom >= 400}
            onClick={() => setZoom(zoom + 50)}
          >
            +
          </button>
          <button onClick={() => rotate((rotation + 90) % 360)}>
            Rotate ↻
          </button>
        </div>
      </div>
      <div
        className={s.viewport}
        ref={viewport}
        tabIndex={0}
        aria-label="Exam page"
        aria-live="polite"
      >
        <div
          style={{
            width: zoom + "%",
            position: "relative",
            aspectRatio: rotation % 180 ? "1" : "auto",
          }}
        >
          <Image
            unoptimized
            key={page}
            width={1230}
            height={1740}
            loading="lazy"
            src={"/notes/exams/" + id + "/" + page + ".webp"}
            alt={title + " – page " + page + " of " + pages}
            style={{
              width: "100%",
              height: rotation % 180 ? "100%" : "auto",
              objectFit: "contain",
              display: "block",
              transform: "rotate(" + rotation + "deg)",
            }}
          />
        </div>
      </div>
      {texts && (
        <details className={s.transcript}>
          <summary>Searchable text · page {page}</summary>
          <p>
            {scanLabel(scanStatus(id, page))}. Check formulas, tables and
            unclear text against the scan.
          </p>
          <p>{texts[page - 1] || "See the scan for this page."}</p>
        </details>
      )}
    </section>
  );
}
