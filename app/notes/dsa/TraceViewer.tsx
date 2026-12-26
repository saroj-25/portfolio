"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import InteractiveVisualizer from "./InteractiveVisualizer";
import KruskalWalkthrough from "./KruskalWalkthrough";
import { visualizers } from "@/data/dsaInteractive";
import CPractice from "@/app/notes/[course]/CPractice";
import examples from "@/data/dsa.json";
import { makeTrace, type Frame } from "@/data/dsaTraces";
import s from "./dsa.module.css";

function Drawing({ frame: f, kind }: { frame: Frame; kind: ReturnType<typeof makeTrace>["kind"] }) {
  if ((kind === "tree" || kind === "graph") && f.positions) return <svg className={s.diagram} viewBox="0 0 320 220" role="img" aria-label={f.action}>
    {f.edges?.map(([a,b,w],i) => {
      const [x,y]=f.positions![a], [u,v]=f.positions![b], chosen=f.chosen?.includes(i);
      return <g key={i}>
        <line x1={x} y1={y} x2={u} y2={v} stroke={chosen ? "#35d4a6" : "#91a9c3"} strokeWidth={chosen ? 5 : 2} />
        {w > 0 && <g transform={`translate(${(x+u)/2} ${(y+v)/2})`}>
          <circle r="11" fill="#173047" /><text y="5" fill="white">{w}</text>
        </g>}
      </g>;
    })}
    {f.positions.map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}>
      <circle r="19" fill={f.active.includes(i) ? "#63e9bd" : "#dceaff"} />
      <text y="5" fill="#12263c">{f.values[i]}</text>
    </g>)}
  </svg>;
  if (kind === "rods") return <div className={s.rods}>
    {f.values.map((rod,i)=><div key={i} data-active={f.active.includes(i)}>
      <div className={s.rod}>{rod==="·"?null:rod.split(" ").map((disk,j)=><span key={j} style={{width:(25+Number(disk)*19)+"%"}}>{disk}</span>)}</div>
      <small>{"ABC"[i]}</small>
    </div>)}
  </div>;
  if (kind === "matrix") return <div className={s.matrix}>
    {f.values.map((v,i)=><span key={i} data-active={f.active.includes(i)}>{v}</span>)}
  </div>;
  return <div className={s.cells} data-kind={kind}>
    {!f.values.length && <span>Empty</span>}
    {f.values.map((v,i)=><div className={s.cellWrap} key={i}>
      <span data-active={f.active.includes(i)}>{v}</span><small>{kind === "stack" ? (i === f.values.length-1 ? "Top" : i) : i}</small>
    </div>)}
  </div>;
}

const exampleTitles: Record<string,string> = {
  array:"Array access", stack:"Stack · push and pop", postfix:"Postfix evaluation",
  circular:"Circular queue", "list-array":"Array list insertion", linked:"Singly linked list",
  recursion:"Recursive factorial", bst:"Binary search tree", inorder:"Inorder traversal",
  bubble:"Bubble sort", insertion:"Insertion sort", selection:"Selection sort",
  linear:"Linear search", binary:"Binary search", prim:"Minimum spanning tree · Prim",
  dijkstra:"Dijkstra shortest path", bfs:"Breadth-first traversal", dfs:"Depth-first traversal",
};
export default function TraceViewer({ ids }: { ids: string[] }) {
  const traces=useMemo(()=>ids.map(makeTrace),[ids]);
  const [selected, select]=useState(0);
  const [index, step]=useState(0);
  const [language, setLanguage]=useState<"C"|"Java"|"Python">("C");
  const trace=traces[selected];
  if (!trace) return null;
  const f=trace.frames[index];
  const interactive=visualizers.find(v=>v.id===trace.id);
  const example=examples.find(e=>e.title===exampleTitles[trace.id]);
  return <section id="traces" className={s.trace}>
    <h2>Interactive algorithm tracing</h2>
    <p>Move through a worked example one operation at a time.</p>
    <label>Choose a topic
      <select value={selected} onChange={e=>{select(+e.target.value);step(0);}}>
        {traces.map((t,i)=><option value={i} key={t.id}>{t.title}</option>)}
      </select>
    </label>
    {interactive && <p><Link href={"/notes/dsa/visualizer/"+interactive.id}>See algorithm · Open full visualizer →</Link></p>}
    {interactive ? <InteractiveVisualizer key={interactive.id} id={interactive.id}/> : <>
    <div className={s.board}>
      <div className={s.controls}><strong>Step {index+1} / {trace.frames.length}</strong><button onClick={()=>step(0)}>Restart</button></div>
      <progress value={index+1} max={trace.frames.length} aria-label="Trace progress" />
      <Drawing frame={f} kind={trace.kind} />
      <div aria-live="polite"><h3>{f.action}</h3><p>{f.detail}</p></div>
      <div className={s.controls}>
        <button disabled={index===0} onClick={()=>step(index-1)}>← Previous</button>
        <button disabled={index===trace.frames.length-1} onClick={()=>step(index+1)}>Next →</button>
      </div>
    </div>
    </>}
    {trace.id==="kruskal" && <details><summary>Additional nine-vertex worked example</summary><KruskalWalkthrough /></details>}
    {example && <details><summary>Code example and output</summary>
      <label>Language <select value={language} onChange={e=>setLanguage(e.target.value as typeof language)}>
        <option>C</option><option>Java</option><option>Python</option>
      </select></label>
      <CPractice code={example.codes[language]} file={{C:"main.c",Java:"Main.java",Python:"main.py"}[language]} />
      <pre className={s.slideText}>{example.out}</pre>
    </details>}
    {!interactive && <details><summary>Read all trace steps</summary>
      <ol>{trace.frames.map((f,i)=><li key={i}><button onClick={()=>step(i)}>{f.action}</button> {f.detail}</li>)}</ol>
    </details>}
  </section>;
}
