"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import PdfSlide from "./PdfSlide";
import s from "./TeachingBoard.module.css";

type Example = {
  title: string;
  question: string;
  code?: string;
  output: string;
  why?: string;
  input?: string;
};
type Props = {
  slug?: string;
  unit: {
    name: string;
    pages: number;
    chapters: Record<string, string>;
    prompts: Record<string, string>;
    explain: string[];
  };
  items: Example[];
  text?: string[];
  file?: string;
  cards?: {
    title: string;
    definition: string;
    points: string[];
    syntax: string;
    code?: string;
    question?: string;
  }[];
  summary?: string;
};
export default function TeachingBoard({
  slug,
  unit,
  items,
  text,
  file,
  cards,
  summary = "",
}: Props) {
  const [page, setPage] = useState(0);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState("Slide");
  const [zoom, setZoom] = useState(100);
  const [answer, reveal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [present, show] = useState(false);
  const exampleMode = items[0]?.code ? "Code" : "Practice";
  const code = mode === exampleMode;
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
        {["Slide", "Text", exampleMode].map((m) => (
          <button
            key={m}
            aria-pressed={m === mode}
            onClick={() => {
              if (cards) {
                if (m === "Code") setIndex(page);
                else if (code) setPage(index);
              }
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
          aria-label={code ? "Example" : file ? "Page" : "Chapter"}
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
                  {!file && n + " · "}
                  {name}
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
        {!code && !cards && chapter && (
          <div className={s.prompt}>
            <b>Discuss · </b>
            {prompts[chapter[0]]}
          </div>
        )}
        {file && !code ? (
          <div
            className={mode === "Text" ? s.writing : undefined}
            style={
              mode === "Text"
                ? { fontSize: zoom / 100 + "em" }
                : {
                    width: zoom + "%",
                    maxWidth: (1200 * zoom) / 100,
                    margin: "auto",
                  }
            }
          >
            <PdfSlide
              file={file}
              title={unit.name}
              page={page}
              text={mode === "Text"}
              summary={summary}
            />
          </div>
        ) : cards && !code ? (
          <div className={s.writing} style={{ fontSize: zoom / 100 + "em" }}>
            <strong>{cards[page].title}</strong>
            <b>Definition</b>
            <p>{cards[page].definition}</p>
            <b>Key points</b>
            <ul>
              {cards[page].points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <b>Syntax</b>
            <pre>{cards[page].syntax}</pre>
            {cards[page].question && (
              <>
                <b>Practice question</b>
                <p>{cards[page].question}</p>
              </>
            )}
            {cards[page].code && (
              <details>
                <summary>Show program</summary>
                <pre>{cards[page].code}</pre>
              </details>
            )}
          </div>
        ) : mode === "Slide" ? (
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
                {cards?.[index] && (
                  <>
                    <b>Definition</b>
                    <p>{cards[index].definition}</p>
                    <b>Key points</b>
                    <ul>
                      {cards[index].points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </>
                )}
                <p>{item.question}</p>
                {item.code && <pre>{item.code}</pre>}
                {item.input && <pre>Input · {item.input}</pre>}
                {unit.explain[index] && (
                  <>
                    <b>How it works</b>
                    <p>{unit.explain[index]}</p>
                  </>
                )}
                <button onClick={() => reveal(!answer)} aria-expanded={answer}>
                  {answer ? "Hide" : "Reveal"} {item.code ? "output" : "answer"}
                </button>
                {answer && (
                  <>
                    <pre>{item.output}</pre>
                    {item.why && <p>{item.why}</p>}
                  </>
                )}
              </>
            ) : (
              <pre>
                {text?.[page] || "Diagram page. Select Slide to view it."}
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
