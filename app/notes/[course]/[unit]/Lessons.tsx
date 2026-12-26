"use client";
import { useState, useRef } from "react";
import { BookOpen, Presentation, ArrowLeft, ArrowRight } from "lucide-react";
import Flowchart from "./Flowchart";
import { cNoteEnhancement, cNoteReferences } from "@/data/cNoteReferences";
import CPractice from "../CPractice";
import type lessons from "@/data/cLessons.json";
import Link from "next/link";

type Example = (typeof lessons)[keyof typeof lessons][number] & {
  file?: string;
};
function Prediction({
  example: e,
  index,
}: {
  example: Example;
  index: number;
}) {
  const [choice, choose] = useState("");
  const options = [e.output, e.alternative];
  if ((e.title.length + index) % 2) options.reverse();
  return (
    <div className="predict">
      <h3>What output do you expect?</h3>
      <div>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={choice === o}
            onClick={() => choose(o)}
          >
            <code>{o}</code>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {choice && (
          <div className="answer">
            <strong>
              {choice === e.output
                ? "Correct."
                : choice === "show"
                  ? "Output"
                  : "Check the result."}
            </strong>
            <pre>{e.output}</pre>
            {e.why}
          </div>
        )}
      </div>
      <button
        type="button"
        className="reveal"
        onClick={() => choose(choice ? "" : "show")}
      >
        {choice ? "Try again" : "Show result"}
      </button>
    </div>
  );
}

function GraphicsDemo() {
  const [x, move] = useState(80);
  const [radius, resize] = useState(20);
  return (
    <div className="c-drawing">
      <h3>Try the coordinates</h3>
      <p>
        Move the circle across a 320 × 140 canvas. The centre stays at y = 70.
      </p>
      <svg
        viewBox="0 0 320 140"
        role="img"
        aria-label={"Circle centred at " + x + ", 70 with radius " + radius}
      >
        <defs>
          <pattern
            id="pixel-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 20V0H20" fill="none" stroke="#355172" />
          </pattern>
        </defs>
        <rect width="320" height="140" fill="url(#pixel-grid)" />
        <circle
          cx={x}
          cy="70"
          r={radius}
          fill="#517aff"
          stroke="#b8dfff"
          strokeWidth="2"
        />
        <path
          d={"M" + x + " 70h" + radius}
          stroke="white"
          strokeDasharray="3 2"
        />
        <circle cx={x} cy="70" r="2" fill="white" />
      </svg>
      <code>
        circle({x}, 70, {radius});
      </code>
      <label>
        Centre x{" "}
        <input
          type="range"
          min="40"
          max="280"
          value={x}
          onChange={(e) => move(+e.target.value)}
        />
      </label>
      <label>
        Radius{" "}
        <input
          type="range"
          min="5"
          max="40"
          value={radius}
          onChange={(e) => resize(+e.target.value)}
        />
      </label>
      <Link href="/notes/c-labs/graphics">
        See the complete graphics programs →
      </Link>
    </div>
  );
}

export default function Lessons({
  items,
  graphics,
  classroom = false,
  controlled = false,
}: {
  items: Example[];
  graphics: boolean;
  classroom?: boolean;
  controlled?: boolean;
}) {
  const [single, setSingle] = useState(classroom);
  const [active, setActive] = useState(0);
  const start = useRef<HTMLDivElement>(null);
  function jump(i: number) {
    setActive(i);
    requestAnimationFrame(() => start.current?.focus({ preventScroll: true }));
    start.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  return (
    <div className="c-reading" ref={start} tabIndex={-1}>
      {!controlled && <div className="reading-controls">
        <div role="group" aria-label="Reading layout">
          <button
            aria-pressed={!single}
            onClick={() => {
              setSingle(false);
              setActive(0);
            }}
          >
            <BookOpen size={17} />
            All notes
          </button>
          <button aria-pressed={single} onClick={() => setSingle(true)}>
            <Presentation size={17} />
            Classroom
          </button>
        </div>
        <label>
          Jump to
          <select
            value={active}
            onChange={(e) => {
              const i = +e.target.value;
              if (single) jump(i);
              else {
                setActive(i);
                document.getElementById("concept-" + (i + 1))?.scrollIntoView();
              }
            }}
          >
            {items.map((item, i) => (
              <option key={i} value={i}>
                {i + 1}. {item.title}
              </option>
            ))}
          </select>
        </label>
      </div>}
      {single && (
        <div className="c-step">
          <button disabled={!active} onClick={() => jump(active - 1)}>
            <ArrowLeft size={16} />
            Back
          </button>
          <span aria-live="polite">
            {active + 1} / {items.length}
          </span>
          <button
            disabled={active === items.length - 1}
            onClick={() => jump(active + 1)}
          >
            Next
            <ArrowRight size={16} />
          </button>
        </div>
      )}
      {items.map((e, i) =>
        single && active !== i ? null : (
          <section key={i} className="concept" id={"concept-" + (i + 1)}>
            <p className="eyebrow">
              CONCEPT {i + 1} / {items.length}
            </p>
            <h2>{e.title}</h2>
            <h3>Definition</h3>
            <p>{e.definition}</p>
            <h3>Key points</h3>
            <ul className="concept-points">
              {[...e.points, ...(cNoteEnhancement(e.title) ? [cNoteEnhancement(e.title).point] : [])].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {("flow" in e && Array.isArray(e.flow) ? e.flow : cNoteEnhancement(e.title)?.flow) && <>
              <h3>Flowchart</h3>
              <Flowchart steps={("flow" in e && Array.isArray(e.flow) ? e.flow : cNoteEnhancement(e.title)!.flow)} />
            </>}
            <h3>Syntax</h3>
            <pre className="c-syntax">{e.syntax}</pre>
            <div className="concept-task">
              <h3>Question</h3>
              <p>{e.question}</p>
            </div>
            <h3>Program</h3>
            {"args" in e && e.args && (
              <p>
                Run with <code>./main {e.args.join(" ")}</code>
              </p>
            )}
            <CPractice
              file={e.file}
              code={e.code}
              input={"input" in e ? e.input : undefined}
            />
            {single ? (
              <Prediction example={e} index={i} />
            ) : (
              <>
                <h3>Output</h3>
                <pre className="c-result">{e.output}</pre>
                <h3>How it works</h3>
                <p>{e.why}</p>
              </>
            )}
            {cNoteReferences(e.title).length > 0 && <div className="c-concept-refs">
              <h3>References</h3>
              <ul>{cNoteReferences(e.title).map(ref => <li key={ref.url}>
                <a href={ref.url} target="_blank" rel="noopener noreferrer">GeeksforGeeks · {ref.label} ↗</a>
              </li>)}</ul>
            </div>}
            {graphics && e.title === "Circles, ellipses, arcs and polygons" && <GraphicsDemo />}
          </section>
        ),
      )}
      {single && (
        <div className="c-step">
          <button disabled={!active} onClick={() => jump(active - 1)}>
            Previous concept
          </button>
          {active + 1 < items.length ? (
            <button onClick={() => jump(active + 1)}>Next concept →</button>
          ) : (
            controlled ? <button onClick={() => jump(0)}>Restart class view</button> : <button onClick={() => setSingle(false)}>Review all notes</button>
          )}
        </div>
      )}
    </div>
  );
}
