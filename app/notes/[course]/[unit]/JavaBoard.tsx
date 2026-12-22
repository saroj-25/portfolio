"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type lessons from "@/data/javaLessons.json";
import type guide from "@/data/javaBoard.json";
import s from "./JavaBoard.module.css";

type Slug = keyof typeof guide;
type Example = (typeof lessons)[Slug]["items"][number];
export default function JavaBoard({
  slug,
  unit,
  items,
  text,
}: {
  slug: Slug;
  unit: (typeof guide)[Slug];
  items: Example[];
  text: string[];
}) {
  const [page, setPage] = useState(0);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState("Slide");
  const [zoom, setZoom] = useState(100);
  const [answer, reveal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [present, show] = useState(false);
  const code = mode === "Code";
  const pos = code ? index : page;
  const count = code ? items.length : unit.pages;
  const item = items[index];
  const chapters = Object.entries(unit.chapters);
  const prompts: Record<string, string> = unit.prompts;
  const chapter = chapters.filter(([n]) => Number(n) <= page + 1).at(-1);
  function reset() {
    reveal(false);
    ref.current?.scrollTo(0, 0);
  }
  function jump(n: number) {
    if (n < 0 || n >= count) return;
    (code ? setIndex : setPage)(n);
    reset();
  }
  const panel = (
    <div
      className={s.board}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLSelectElement) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          jump(pos + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <div className={s.bar}>
        <strong>Teaching board</strong>
        {["Slide", "Text", "Code"].map((m) => (
          <button
            key={m}
            aria-pressed={m === mode}
            onClick={() => {
              setMode(m);
              reset();
            }}
          >
            {m}
          </button>
        ))}
        <button
          onClick={() => {
            if (present) dialog.current?.close();
            else {
              show(true);
              dialog.current?.showModal();
            }
          }}
        >
          {present ? "Exit board" : "Full screen"}
        </button>
      </div>
      <div className={s.bar}>
        <select
          aria-label={code ? "Example" : "Chapter"}
          value={code ? index : Number(chapter?.[0])}
          onChange={(e) => jump(+e.target.value - (code ? 0 : 1))}
        >
          {code
            ? items.map((x, i) => (
                <option key={i} value={i}>
                  {x.title}
                </option>
              ))
            : chapters.map(([n, name]) => (
                <option key={n} value={n}>
                  {n} · {name}
                </option>
              ))}
        </select>
        <button
          aria-label="Zoom out"
          disabled={zoom <= 70}
          onClick={() => setZoom(zoom - 15)}
        >
          −
        </button>
        <span>{zoom}%</span>
        <button
          aria-label="Zoom in"
          disabled={zoom >= 205}
          onClick={() => setZoom(zoom + 15)}
        >
          +
        </button>
      </div>
      <div
        className={s.paper}
        ref={ref}
        tabIndex={0}
        aria-label="Lesson content"
      >
        {!code && chapter && (
          <div className={s.prompt}>
            <b>Discuss · </b>
            {prompts[chapter[0]]}
          </div>
        )}
        {mode === "Slide" ? (
          <div
            style={{
              width: zoom + "%",
              maxWidth: (950 * zoom) / 100,
              margin: "auto",
            }}
          >
            <Image
              unoptimized
              width={1100}
              height={1550}
              style={{ width: "100%", height: "auto" }}
              src={`/notes/advanced-java/board/${slug}-${page + 1}.webp`}
              alt={
                unit.name +
                " lecture page " +
                (page + 1) +
                ". Switch to Text to read the transcript."
              }
            />
          </div>
        ) : (
          <div className={s.writing} style={{ fontSize: zoom / 100 + "em" }}>
            {code ? (
              <>
                <strong>{item.title}</strong>
                <p>{item.question}</p>
                <pre>{item.code}</pre>
                <b>How it works</b>
                <p>{unit.explain[index]}</p>
                <button onClick={() => reveal(!answer)} aria-expanded={answer}>
                  {answer ? "Hide output" : "Reveal output"}
                </button>
                {answer && (
                  <>
                    <pre>{item.output}</pre>
                    <p>{item.why}</p>
                  </>
                )}
              </>
            ) : (
              <pre>
                {text[page] || "Diagram page. Select Slide to view it."}
              </pre>
            )}
          </div>
        )}
      </div>
      <div className={s.bar}>
        <button disabled={!pos} onClick={() => jump(pos - 1)}>
          ← Back
        </button>
        <span aria-live="polite">
          {code ? "Example" : "Page"} {pos + 1} / {count}
        </span>
        <button disabled={pos + 1 === count} onClick={() => jump(pos + 1)}>
          Next →
        </button>
      </div>
    </div>
  );
  return (
    <>
      <dialog className={s.dialog} ref={dialog} onClose={() => show(false)}>
        {present && panel}
      </dialog>
      {!present && panel}
    </>
  );
}
