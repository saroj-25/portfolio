"use client";
import { useEffect, useMemo, useState } from "react";
import { graphFrames, graphPositions, sampleEdges, type Edge, type GraphAlgorithm } from "@/data/dsaInteractive";
import s from "./interactive.module.css";

const letters = "ABCDEF";
const formatEdges = (edges: Edge[]) => edges.map(([a,b,w])=>letters[a]+"-"+letters[b]+":"+w).join(", ");
function parseEdges(text: string): Edge[] | null {
  if (!text.trim()) return null;
  const edges: Edge[]=[]; const seen=new Set<string>();
  for (const part of text.split(",")) {
    const m=part.trim().match(/^([A-F])\s*-\s*([A-F])\s*:\s*(\d+)$/i);
    if (!m) return null;
    const a=letters.indexOf(m[1].toUpperCase()), b=letters.indexOf(m[2].toUpperCase()), w=Number(m[3]);
    const key=[a,b].sort((x,y)=>x-y).join("-");
    if (a===b || w>99 || seen.has(key)) return null;
    seen.add(key); edges.push([a,b,w]);
  }
  return edges;
}
const guides: Record<GraphAlgorithm,string[]> = {
  prim:["Start at a vertex.","Find the cheapest edge from the tree to a new vertex.","Add the edge and vertex.","Repeat until all reachable vertices are included."],
  kruskal:["Sort edges by weight.","Consider the next cheapest edge.","Join different components, or skip a cycle.","Stop when the tree is complete or no edges remain."],
  dijkstra:["Set the source distance to zero.","Visit the unvisited vertex with the smallest distance.","Update each neighbor when a shorter path is found.","Repeat until no reachable unvisited vertices remain."],
};
export default function GraphVisualizer({ algorithm }: { algorithm: GraphAlgorithm }) {
  const [edges,setEdges]=useState<Edge[]>(sampleEdges);
  const [draft,setDraft]=useState(formatEdges(sampleEdges));
  const [start,setStart]=useState(0);
  const [step,setStep]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [error,setError]=useState("");
  const frames=useMemo(()=>graphFrames(algorithm,edges,6,start),[algorithm,edges,start]);
  const f=frames[step];
  useEffect(()=>{
    if (!playing) return;
    const timer=window.setInterval(()=>setStep(n=>Math.min(n+1,frames.length-1)),1000/speed);
    return ()=>window.clearInterval(timer);
  },[playing,speed,frames.length]);
  useEffect(()=>{if(step===frames.length-1) setPlaying(false);},[step,frames.length]);
  function go(n:number) { setPlaying(false); setStep(n); }
  function apply() {
    const parsed=parseEdges(draft);
    if (!parsed) { setError("Use unique edges like A-B:4, B-C:2. Weights must be whole numbers from 0 to 99."); return; }
    setEdges(parsed); go(0); setError("");
  }
  function newGraph() {
    const next:Edge[]=[];
    for (let i=1;i<6;i++) next.push([Math.floor(Math.random()*i),i,1+Math.floor(Math.random()*9)]);
    for (let a=0;a<6;a++) for(let b=a+1;b<6;b++) {
      if (!next.some(([x,y])=>x===a&&y===b || x===b&&y===a) && Math.random()<.32) next.push([a,b,1+Math.floor(Math.random()*9)]);
    }
    setEdges(next); setDraft(formatEdges(next)); setError(""); go(0);
  }
  function restore() { setEdges(sampleEdges); setDraft(formatEdges(sampleEdges)); setStart(0); setError(""); go(0); }
  return <div className={s.widget}>
    <div className={s.graphMeta}>
      <strong>Step {step+1} / {frames.length}</strong>
      {algorithm==="dijkstra" ? <span>Source · {letters[start]}</span> : <span>Tree weight · {f.cost}</span>}
    </div>
    <div className={s.stage}>
      <svg className={s.graphSvg} viewBox="0 0 470 310" role="img" aria-label={f.title}>
        {edges.map(([a,b,w],i)=>{
          const [x,y]=graphPositions[a], [u,v]=graphPositions[b];
          const chosen=f.selected.includes(i), current=f.current===i, rejected=f.rejected.includes(i);
          const dx=u-x, dy=v-y, length=Math.hypot(dx,dy);
          const offset=((i%3)-1)*9;
          const tx=(x+u)/2-dy/length*offset, ty=(y+v)/2+dx/length*offset;
          return <g key={i}>
            <line x1={x} y1={y} x2={u} y2={v} stroke={current ? "#d97706" : chosen ? "#087e60" : rejected ? "#b45765" : "#879bb0"} strokeWidth={current||chosen ? 5 : 2} strokeDasharray={rejected&&!current ? "5 4" : undefined}/>
            <rect x={tx-13} y={ty-12} width="26" height="24" rx="7" fill={current ? "#fce3ae" : "#fff"} stroke="#a7b7c7"/>
            <text x={tx} y={ty+5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#21384c">{w}</text>
          </g>;
        })}
        {graphPositions.map(([x,y],i)=><g key={i}>
          <circle cx={x} cy={y} r="20" fill={f.visited.includes(i) ? "#a5e6cd" : "#e1ebf7"} stroke="#426b91" strokeWidth="2"/>
          <text x={x} y={y+6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#163149">{letters[i]}</text>
          {algorithm==="dijkstra" && <g>
            <rect x={x-17} y={y-37} width="34" height="19" rx="7" fill="#fff" stroke="#8aa0b7"/>
            <text x={x} y={y-23} textAnchor="middle" fontSize="12" fontWeight="700" fill="#21384c">{Number.isFinite(f.distances[i]) ? f.distances[i] : "∞"}</text>
          </g>}
        </g>)}
      </svg>
    </div>
    <div className={s.legend}><span><i data-color="green"/> Selected / visited</span><span><i data-color="amber"/> Current edge</span><span><i data-color="red"/> Skipped</span></div>
    <input className={s.scrub} type="range" min="0" max={frames.length-1} value={step} aria-label="Trace step" onChange={e=>go(+e.target.value)}/>
    <div className={s.controls}>
      <button disabled={step===0} onClick={()=>go(step-1)}>← Previous</button>
      <button className={s.primary} onClick={()=>{if(playing) setPlaying(false); else {if(step===frames.length-1) setStep(0); setPlaying(true);}}}>{playing ? "Pause" : "▶ Play"}</button>
      <button disabled={step===frames.length-1} onClick={()=>go(step+1)}>Next →</button>
      <button onClick={()=>go(0)}>Reset steps</button>
    </div>
    <label className={s.field}>Playback speed · {speed}×
      <input type="range" min=".5" max="3" step=".5" value={speed} onChange={e=>setSpeed(+e.target.value)}/>
    </label>
    <div className={s.status} aria-live={playing ? "off" : "polite"}><strong>{f.title}</strong><p>{f.detail}</p>
      {algorithm==="dijkstra" && <p>Distances · {f.distances.map((d,i)=>letters[i]+": "+(Number.isFinite(d)?d:"∞")).join("  ·  ")}</p>}
    </div>
    <details className={s.code}><summary>Graph settings</summary>
      {algorithm!=="kruskal" && <label className={s.field}>Starting vertex
        <select value={start} onChange={e=>{setStart(+e.target.value);go(0);}}>{[...letters].map((l,i)=><option value={i} key={l}>{l}</option>)}</select>
      </label>}
      <label className={s.field}>Undirected edges and weights
        <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="A-B:4, B-C:2"/>
      </label>
      <p>Use vertices A–F and weights from 0 to 99. Separate edges with commas.</p>
      <div className={s.controls}><button onClick={apply}>Apply edges</button><button onClick={newGraph}>New graph</button><button onClick={restore}>Restore example</button></div>
      {error && <p role="alert">{error}</p>}
    </details>
    <details className={s.code}><summary>How the algorithm works</summary><ol>{guides[algorithm].map(x=><li key={x}>{x}</li>)}</ol></details>
  </div>;
}
