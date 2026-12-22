"use client";
import { useState } from "react";
import type data from "@/data/dsa.json";
import CPractice from "../CPractice";
import s from "./Dsa.module.css";

type Topic = (typeof data)[number];
function Diagram({ topic: t, index: i }: { topic: Topic; index: number }) {
  const { values, why } = t.steps[i];
  if (t.kind === "tree" || t.kind === "graph") {
    const tree = t.kind === "tree";
    const nodes = tree
      ? [
          [150, 30],
          [65, 105],
          [235, 105],
          [165, 185],
        ]
      : [
          [36, 110],
          [150, 32],
          [150, 188],
          [264, 110],
        ];
    const edges = tree
      ? [
          [0, 1],
          [0, 2],
          [2, 3],
        ]
      : [
          [0, 1, 2],
          [0, 2, 3],
          [1, 2, 2],
          [1, 3, 5],
          [2, 3, 1],
        ];
    const chosen =
      t.lab === 7 ? [0, 2, 4] : t.lab === 8 ? (i === 3 ? [1, 4] : [0, 1]) : [];
    return (
      <svg
        viewBox="0 0 300 220"
        role="img"
        aria-label={t.steps[i].action + ". " + why}
      >
        {edges.map(([a, b, w], k) => {
          const [x, y] = nodes[a],
            [u, v] = nodes[b];
          const active = tree
            ? t.title === "Inorder traversal"
              ? [[0], [], [1, 2], [1]][i].includes(k)
              : (k === 1 && i > 0) || (k === 2 && i > 1)
            : chosen.slice(0, i).includes(k);
          return (
            <g key={k}>
              <line
                x1={x}
                y1={y}
                x2={u}
                y2={v}
                stroke={active ? "#62f5cb" : "#8295bd"}
                strokeWidth={active ? 5 : 2}
              />
              {w && (
                <g transform={`translate(${(x + u) / 2} ${(y + v) / 2})`}>
                  <circle r="12" fill="#152849" />
                  <text y="5" fill="white">
                    {w}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {nodes.map(([x, y], n) => (
          <g key={n} transform={`translate(${x} ${y})`}>
            <circle
              r="23"
              fill={
                values[n].startsWith("*")
                  ? "#62f5cb"
                  : values[n] === "✓"
                    ? "#ffcd78"
                    : "#deeaff"
              }
            />
            <text y="5" fill="#102344">
              {tree ? values[n].replace("*", "") : "ABCD"[n]}
            </text>
          </g>
        ))}
      </svg>
    );
  }
  return (
    <div className={s.cells} data-kind={t.kind}>
      {values.map((v, n) => (
        <span key={n} data-current={v.startsWith("*")}>
          {v.replace("*", "")}
        </span>
      ))}
    </div>
  );
}

export default function Dsa({
  topic: t,
  number,
}: {
  topic: Topic;
  number: number;
}) {
  const [i, set] = useState(0);
  const [lang, choose] = useState<keyof Topic["codes"]>("C");
  const step = t.steps[i];
  return (
    <section id={"concept-" + number} className={s.topic}>
      <p className="eyebrow">{t.lab ? "LAB " + t.lab : "WORKED EXAMPLE"}</p>
      <h2>{t.title}</h2>
      <p>{t.def}</p>
      <div className="concept-task">
        <h3>{t.lab ? "Lab task" : "Question"}</h3>
        <p>{t.task}</p>
      </div>
      <div className={s.panel}>
        <div className={s.head}>
          <b>
            Step {i + 1} of {t.steps.length}
          </b>
          <button onClick={() => set(0)}>Restart</button>
        </div>
        <progress
          value={i + 1}
          max={t.steps.length}
          aria-label="Steps completed"
        />
        <Diagram topic={t} index={i} />
        <div aria-live="polite">
          {t.kind === "graph" && t.lab > 0 && (
            <p>
              {t.lab === 7 ? "Edge keys" : "Distances"} ·{" "}
              {step.values
                .map((v, n) => "ABCD"[n] + " " + v.replace("*", ""))
                .join("  ·  ")}
            </p>
          )}
          <strong>{step.action}</strong>
          <p>{step.why}</p>
        </div>
        <div className={s.head}>
          <button disabled={!i} onClick={() => set(i - 1)}>
            ← Back
          </button>
          <button
            disabled={i === t.steps.length - 1}
            onClick={() => set(i + 1)}
          >
            Next →
          </button>
        </div>
      </div>
      <h3>Algorithm walkthrough</h3>
      <ol>
        {t.steps.map((step, n) => (
          <li key={n}>
            <button
              aria-current={n === i ? "step" : undefined}
              onClick={() => set(n)}
            >
              {step.action}
            </button>{" "}
            {step.why}
          </li>
        ))}
      </ol>
      <h3>Worked complexity</h3>
      <b>{t.cost}</b>
      <p>{t.extra}</p>
      <label>
        Code example{" "}
        <select
          value={lang}
          onChange={(e) => choose(e.target.value as keyof Topic["codes"])}
        >
          <option>C</option>
          <option>Java</option>
          <option>Python</option>
        </select>
      </label>
      <CPractice
        key={lang}
        file={{ C: "main.c", Java: "Main.java", Python: "main.py" }[lang]}
        code={t.codes[lang]}
      />
      <details className="flow-toggle">
        <summary>Check the output</summary>
        <pre className="c-result">{t.out}</pre>
      </details>
    </section>
  );
}
