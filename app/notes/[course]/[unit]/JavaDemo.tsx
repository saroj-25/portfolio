"use client";
import { useState } from "react";
import styles from "./JavaDemo.module.css";
export default function JavaDemo({
  steps,
  title,
}: {
  steps: string[][];
  title: string;
}) {
  const [i, set] = useState(0);
  return (
    <section className={styles.trace}>
      <small>
        STEP THROUGH · {i + 1} / {steps.length}
      </small>
      <h2>{title}</h2>
      <div>
        {steps.map(([name], n) => (
          <button key={name} aria-pressed={n === i} onClick={() => set(n)}>
            {name}
          </button>
        ))}
      </div>
      <article aria-live="polite">
        <code>{steps[i][1]}</code>
        <p>{steps[i][2]}</p>
      </article>
      <div>
        <button disabled={!i} onClick={() => set(i - 1)}>
          ← Back
        </button>
        <button onClick={() => set((i + 1) % steps.length)}>
          {i === steps.length - 1 ? "Start over" : "Next step →"}
        </button>
      </div>
    </section>
  );
}
