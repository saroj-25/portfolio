"use client";
import { useState } from "react";
import type content from "@/data/cLessons.json";
import Lessons from "../../[course]/[unit]/Lessons";
import CPractice from "../../[course]/CPractice";

type Example = (typeof content)[keyof typeof content][number] & { file?: string; input?: string };
export default function CChapterReader({ topics, graphics }: {
  topics: { title: string; items: Example[] }[];
  graphics: boolean;
}) {
  const [topic, setTopic] = useState("all");
  const [mode, setMode] = useState<"notes" | "class" | "code">("notes");
  const selected = topic === "all" ? topics : topics.filter((_, i) => String(i) === topic);
  const items = selected.flatMap((t) => t.items);
  return <div className="c-reading">
    <div className="reading-controls">
      <div role="group" aria-label="View mode">
        {([["notes", "All notes"], ["class", "Class view"], ["code", "Code blocks"]] as const).map(([value, label]) =>
          <button key={value} aria-pressed={mode === value} onClick={() => setMode(value)}>{label}</button>)}
      </div>
      <label>Filter topics
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="all">All topics in chapter</option>
          {topics.map((t, i) => <option value={String(i)} key={t.title}>{t.title}</option>)}
        </select>
      </label>
    </div>
    {mode === "code" ? items.map((e, i) => <section className="concept" key={i}>
      <h2>{e.title}</h2>
      <p>{e.question}</p>
      {"args" in e && e.args && <p>Run with <code>./main {e.args.join(" ")}</code></p>}
      <CPractice code={e.code} file={e.file} input={e.input} />
      <h3>Output</h3><pre className="c-result">{e.output}</pre>
      <p>{e.why}</p>
    </section>) : <Lessons key={topic + mode} items={items} graphics={graphics} classroom={mode === "class"} controlled />}
  </div>;
}
