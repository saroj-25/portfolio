"use client";
import Image from "next/image";
import { useState } from "react";
const values = [5, 4, 3, 2, 1];
export default function ArrayTrace() {
  const [step, setStep] = useState(0);
  const sum = values.slice(0, step).reduce((a, b) => a + b, 0);
  return (
    <section className="array-demo">
      <div>
        <h2>Trace the array sum</h2>
        <Image
          unoptimized
          src="/notes/c-programming/array-sum.png"
          alt="C loop starting at sum = 0 and adding arr[i] for i from 0 through 4 before printing the sum"
          width={302}
          height={188}
        />
      </div>
      <div>
        <div className="array-cells">
          {values.map((n, i) => (
            <span key={i} data-added={i < step}>
              <small>arr[{i}]</small>
              {n}
            </span>
          ))}
        </div>
        <p aria-live="polite">
          {step === 0
            ? "Before the loop, sum = 0."
            : `i = ${step - 1} · ${sum - values[step - 1]} + ${values[step - 1]} = ${sum}`}
          {step === 5 && " · i reaches 5. Output is 15."}
        </p>
        <div className="note-reader-actions">
          <button onClick={() => setStep(step - 1)} disabled={!step}>
            Back
          </button>
          <button onClick={() => setStep(step + 1)} disabled={step === 5}>
            Next iteration
          </button>
          <button onClick={() => setStep(0)}>Reset</button>
        </div>
      </div>
    </section>
  );
}
