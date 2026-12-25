"use client";
import { useEffect, useMemo, useState } from "react";
import { kruskalFrames, mstEdges, mstPositions } from "@/data/kruskalWalkthrough";
import s from "./dsa.module.css";

export default function KruskalWalkthrough() {
  const frames = useMemo(kruskalFrames, []);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const frame = frames[step];
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep(n => Math.min(n + 1, frames.length - 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, frames.length]);
  useEffect(() => {
    if (step === frames.length - 1) setPlaying(false);
  }, [step, frames.length]);
  function go(n: number) { setPlaying(false); setStep(n); }
  return <section className={s.trace} aria-label="Kruskal graph walkthrough">
    <h3>Kruskal’s minimum spanning tree</h3>
    <p>Step through this nine-vertex example, or play the sequence automatically.</p>
    <div className={s.board}>
      <div className={s.controls}>
        <strong>Step {step + 1} / {frames.length}</strong>
        <span>Tree weight · {frame.cost}</span>
      </div>
      <progress value={step + 1} max={frames.length} aria-label="Kruskal progress" />
      <svg className={s.mstDiagram} viewBox="0 0 510 300" role="img" aria-label={frame.title + ". Total weight " + frame.cost}>
        {mstEdges.map(([a,b,w], i) => {
          const [x,y] = mstPositions[a], [u,v] = mstPositions[b];
          const chosen = frame.chosen.includes(i), skipped = frame.skipped.includes(i), current = frame.current === i;
          if (step === frames.length - 1 && !showAll && !chosen) return null;
          return <g key={i}>
            <line x1={x} y1={y} x2={u} y2={v}
              stroke={current ? "#ffc857" : chosen ? "#49dcb1" : skipped ? "#bb8190" : "#7894aa"}
              strokeWidth={current ? 6 : chosen ? 5 : 2} strokeDasharray={skipped ? "5 5" : undefined} />
            <g transform={`translate(${(x+u)/2} ${(y+v)/2})`}>
              <rect x="-12" y="-11" width="24" height="22" rx="7" fill={current ? "#ffc857" : chosen ? "#20765f" : "#233e55"} />
              <text textAnchor="middle" y="5" fontSize="13" fontWeight="700" fill={current ? "#142b40" : "white"}>{w}</text>
            </g>
          </g>;
        })}
        {mstPositions.map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="17" fill={frame.chosen.some(e => mstEdges[e][0] === i || mstEdges[e][1] === i) ? "#80e6c4" : "#dceaff"} stroke="#102c40" strokeWidth="2" />
          <text textAnchor="middle" y="5" fontSize="15" fontWeight="700" fill="#142b40">{i}</text>
        </g>)}
      </svg>
      {step === frames.length - 1 && <label className={s.mstToggle}>
        <input type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)} /> Show original graph edges
      </label>}
      <p className={s.mstLegend}>Green · selected &nbsp; Amber · latest edge &nbsp; Dashed · skipped cycle</p>
      <div aria-live={playing ? "off" : "polite"}><h3>{frame.title}</h3><p>{frame.detail}</p></div>
      <p className={s.mstLegend}>Selected edges · {frame.chosen.length} / 8</p>
      <div className={s.controls}>
        <button onClick={() => go(0)}>Restart</button>
        <button disabled={step === 0} onClick={() => go(step - 1)}>← Previous</button>
        <button onClick={() => { if (step === frames.length - 1) setStep(0); setPlaying(!playing); }}>{playing ? "Pause" : "▶ Play"}</button>
        <button disabled={step === frames.length - 1} onClick={() => go(step + 1)}>Next →</button>
      </div>
    </div>
    <details><summary>Inspect sorted edges</summary>
      <ol>{mstEdges.map((edge, index) => ({ edge, index })).sort((a,b) => a.edge[2] - b.edge[2]).map(({ edge: [a,b,w], index }) =>
        <li key={index}>{a}–{b} · weight {w} {frame.chosen.includes(index) ? "· selected" : frame.skipped.includes(index) ? "· skipped" : ""}</li>
      )}</ol>
    </details>
    <details><summary>Jump to a step</summary>
      <ol>{frames.map((f,i) => <li key={i}><button onClick={() => go(i)}>{f.title}</button></li>)}</ol>
    </details>
    <p>Example and further reading <a href="https://www.geeksforgeeks.org/dsa/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/" target="_blank" rel="noopener noreferrer">GeeksforGeeks · Kruskal’s algorithm ↗</a></p>
  </section>;
}
