"use client";
import { useState } from "react";
import { activities } from "./activities";
import s from "../study.module.css";
export function Quiz() {
  const [subject, select] = useState("All subjects"),
    [answers, set] = useState<Record<string, string>>({}),
    [done, finish] = useState(false),
    [attempt, retry] = useState(0);
  const pool = activities.filter(
    (a) => subject === "All subjects" || a.subject === subject,
  );
  function reset() {
    set({});
    finish(false);
    retry(attempt + 1);
  }
  return (
    <section className={s.panel} id="quiz">
      <h2>MCQ exam</h2>
      <select
        aria-label="Quiz subject"
        value={subject}
        onChange={(e) => {
          select(e.target.value);
          reset();
        }}
      >
        {["All subjects", ...new Set(activities.map((a) => a.subject))].map(
          (t) => (
            <option key={t}>{t}</option>
          ),
        )}
      </select>
      <p role="status">
        {done
          ? "Score " + pool.filter((a) => answers[a.topic] === a.correct).length
          : Object.keys(answers).length + " answered"}{" "}
        / {pool.length}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          finish(true);
          document.getElementById("quiz")?.scrollIntoView();
        }}
      >
        {pool.map((a, i) => (
          <fieldset key={a.topic} disabled={done}>
            <legend>
              {i + 1}. {a.q}
            </legend>
            <pre>{a.example}</pre>
            {[0, 1, 2].map((n) => {
              const option = a.options[(n + i + attempt + 1) % 3];
              return (
                <label key={option}>
                  <input
                    type="radio"
                    required
                    name={a.topic}
                    checked={answers[a.topic] === option}
                    onChange={() => set({ ...answers, [a.topic]: option })}
                  />
                  {option}
                </label>
              );
            })}
            {done && (
              <p>
                <strong>
                  {answers[a.topic] === a.correct
                    ? "Correct"
                    : "Answer: " + a.correct}
                </strong>{" "}
                · {a.hint}
              </p>
            )}
          </fieldset>
        ))}
        {!done && <button type="submit">Check my answers</button>}
      </form>
      {done && (
        <button
          onClick={() => {
            reset();
            document.getElementById("quiz")?.scrollIntoView();
          }}
        >
          Try again
        </button>
      )}
    </section>
  );
}
function steps(method: string) {
  const a = [7, 3, 9, 2, 5, 4];
  const frames = [
    {
      items: [...a],
      indices: [] as number[],
      message: "Sort from smallest to largest.",
    },
  ];
  function frame(indices: number[], message: string) {
    frames.push({ items: [...a], indices, message });
  }
  for (let i = 0; i < a.length - 1; i++) {
    if (method === "Bubble sort") {
      for (let j = 0; j < a.length - 1 - i; j++) {
        frame([j, j + 1], "Compare " + a[j] + " with " + a[j + 1] + ".");
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          frame([j, j + 1], "Swap the pair so the larger value moves right.");
        }
      }
    } else {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        if (a[j] < a[min]) min = j;
        frame([min, j], "Smallest value seen in this pass is " + a[min] + ".");
      }
      [a[i], a[min]] = [a[min], a[i]];
      frame([i], "Fix " + a[i] + " at index " + i + ".");
    }
  }
  frame([], "Sorted. Compare the number of steps in the other method.");
  return frames;
}
export function SortDemo() {
  const [method, choose] = useState("Bubble sort"),
    [i, set] = useState(0);
  const frames = steps(method),
    f = frames[i];
  return (
    <section id="sort" className={s.panel}>
      <h2>Trace a sorting algorithm</h2>
      <select
        aria-label="Sorting algorithm"
        value={method}
        onChange={(e) => {
          choose(e.target.value);
          set(0);
        }}
      >
        <option>Bubble sort</option>
        <option>Selection sort</option>
      </select>
      <div className={s.bars}>
        {f.items.map((v, k) => (
          <span
            key={v}
            data-active={f.indices.includes(k)}
            style={{ height: v * 10 + "%" }}
          >
            {v}
          </span>
        ))}
      </div>
      <p aria-live="polite">
        {i + 1} / {frames.length} · {f.message}
      </p>
      <div className={s.row}>
        <button disabled={!i} onClick={() => set(i - 1)}>
          Previous
        </button>
        <button onClick={() => set(0)}>Reset</button>
        <button disabled={i === frames.length - 1} onClick={() => set(i + 1)}>
          Next →
        </button>
      </div>
    </section>
  );
}
export function Playground() {
  const [lang, set] = useState("");
  return (
    <section className={s.panel} id="code">
      <h2>Code playground</h2>
      <p>
        Choose a language to load OneCompiler. Your code and input are processed
        by that service. Use practice data only. Switching languages resets the
        editor.
      </p>
      <div className={s.row}>
        {["C", "Java", "Python"].map((l) => (
          <button key={l} aria-pressed={lang === l} onClick={() => set(l)}>
            {l}
          </button>
        ))}
      </div>
      {lang && (
        <>
          <iframe
            title={lang + " editor"}
            referrerPolicy="no-referrer"
            src={"https://onecompiler.com/embed/" + lang.toLowerCase()}
          />
          <a href={"https://onecompiler.com/" + lang.toLowerCase()}>
            Open {lang} editor in OneCompiler ↗
          </a>
        </>
      )}
    </section>
  );
}
