"use client";
import { useId, useState } from "react";
import { sampleTree, treeDelete, treeFind, treeInsert, type TreeNode } from "@/data/dsaInteractive";
import s from "./interactive.module.css";

type ListKind = "Singly linked list" | "Doubly linked list" | "Circular linked list" | "Linked stack" | "Linked queue";
function LinkedDiagram({ values, mode, active }: { values: string[]; mode: ListKind; active: number | null }) {
  const marker = useId().replace(/:/g,"");
  const ordered = mode==="Linked stack" ? [...values].reverse() : values;
  const width = Math.max(240,ordered.length*94+22);
  if (!ordered.length) return <span className={s.empty}>Empty list</span>;
  return <div className={s.linearScroll}>
    <svg className={s.linkSvg} viewBox={`0 0 ${width} 128`} style={{minWidth:Math.min(width,ordered.length*75+20)}} role="img" aria-label={mode+" with "+ordered.join(", ")}>
      <defs><marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="#426b91"/></marker></defs>
      {ordered.map((v,i)=>{
        const x=12+i*94, original=mode==="Linked stack" ? values.length-1-i : i;
        const label=i===0 ? (mode==="Linked stack" ? "Top" : mode==="Linked queue" ? "Front" : "Head") : "";
        return <g key={i}>
          <text x={x+29} y="23" textAnchor="middle" fontSize="11" fill="#526b80">{label}{i===ordered.length-1 ? (mode==="Linked queue" ? " Rear" : " Tail") : ""}</text>
          <rect x={x} y="35" width="58" height="40" rx="6" fill={active===original ? "#a5e6cd" : "#dceaff"} stroke="#426b91" strokeWidth="1.5"/>
          <text x={x+29} y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#17334c">{v.length>7 ? v.slice(0,6)+"…" : v}</text>
          {i<ordered.length-1 && <line x1={x+58} y1="50" x2={x+92} y2="50" stroke="#426b91" strokeWidth="2" markerEnd={`url(#${marker})`}/>}
          {i<ordered.length-1 && mode==="Doubly linked list" && <line x1={x+92} y1="65" x2={x+60} y2="65" stroke="#426b91" strokeWidth="2" markerEnd={`url(#${marker})`}/>}
          <text x={x+29} y="91" textAnchor="middle" fontSize="10" fill="#526b80">Index {original}</text>
        </g>;
      })}
      {mode==="Circular linked list" ? <path d={`M ${12+(ordered.length-1)*94+58} 55 v 49 H 8 V 55 h 3`} fill="none" stroke="#426b91" strokeWidth="2" markerEnd={`url(#${marker})`}/> :
        <text x={Math.min(width-17,12+(ordered.length-1)*94+75)} y="88" textAnchor="middle" fontSize="10" fill="#526b80">∅</text>}
    </svg>
  </div>;
}
export function LinearVisualizer({ kind }: { kind: "stack" | "queue" | "linked" }) {
  const [mode,setMode] = useState<ListKind>("Singly linked list");
  const [values,setValues] = useState<string[]>(kind === "linked" ? ["10","20","30"] : []);
  const [input,setInput] = useState("");
  const [index,setIndex] = useState("0");
  const [message,setMessage] = useState("Ready. Enter a value to add an element.");
  const [highlight,setHighlight] = useState<number | null>(null);
  const stack = kind === "stack" || (kind === "linked" && mode === "Linked stack");
  const queue = kind === "queue" || (kind === "linked" && mode === "Linked queue");
  const list = kind === "linked" && !stack && !queue;
  const capacity = kind === "linked" ? 8 : 10;
  function reset(nextMode?: ListKind) {
    if (nextMode) setMode(nextMode);
    setValues(kind === "linked" ? ["10","20","30"] : []);
    setInput(""); setIndex("0"); setHighlight(null); setMessage("Visualizer reset.");
  }
  function add(position?: number) {
    const value=input.trim();
    if (!value) { setMessage("Enter a value first."); return; }
    if (values.length >= capacity) { setMessage("Capacity reached. Remove an element first."); return; }
    const p = position ?? values.length;
    if (!Number.isInteger(p) || p<0 || p>values.length) { setMessage("Choose an insertion index from 0 to " + values.length + "."); return; }
    setValues(v=>[...v.slice(0,p),value,...v.slice(p)]);
    setHighlight(p); setInput(""); setMessage((stack ? "Pushed " : queue ? "Enqueued " : "Inserted ") + value + ".");
  }
  function remove(position?: number) {
    const p=position ?? (stack ? values.length-1 : 0);
    if (!values.length) { setMessage("The structure is empty."); return; }
    if (!Number.isInteger(p) || p<0 || p>=values.length) { setMessage("Choose a valid index."); return; }
    const value=values[p]; setValues(v=>v.filter((_,i)=>i!==p)); setHighlight(null);
    setMessage((stack ? "Popped " : queue ? "Dequeued " : "Removed ") + value + ".");
  }
  function inspect() {
    if (!values.length) { setMessage("The structure is empty."); setHighlight(null); return; }
    const p=stack ? values.length-1 : 0; setHighlight(p); setMessage((stack ? "Top" : "Front") + " is " + values[p] + ".");
  }
  function search() {
    const p=values.indexOf(input.trim()); setHighlight(p<0 ? null : p);
    setMessage(p<0 ? "Value not found." : "Found " + values[p] + " at index " + p + ".");
  }
  const validIndex = index.trim() !== "" ? Number(index) : NaN;
  return <div className={s.widget}>
    {kind === "linked" && <label className={s.field}>List type
      <select value={mode} onChange={e=>reset(e.target.value as ListKind)}>
        {(["Singly linked list","Doubly linked list","Circular linked list","Linked stack","Linked queue"] as ListKind[]).map(x=><option key={x}>{x}</option>)}
      </select>
    </label>}
    <div className={s.stage}>
      {kind === "linked" ? <LinkedDiagram values={values} mode={mode} active={highlight}/> : stack ? <div className={s.stackBox}>
        <small>↑ Top {values.length ? "· " + values[values.length-1] : ""}</small>
        <div className={s.stackBody}>
          {!values.length && <span className={s.empty}>Stack is empty</span>}
          {[...values].reverse().map((v,j)=>{ const i=values.length-1-j; return <div className={s.stackCell} data-active={highlight===i} key={i}>{v}</div>; })}
        </div><small>Bottom</small>
      </div> : <div className={s.linearScroll}>
        <div className={s.linear}>
          {!values.length && <span className={s.empty}>Empty {queue ? "queue" : "list"}</span>}
          {values.map((v,i)=><div className={s.nodeGroup} key={i}>
            <div className={s.nodeWrap}>
              <small>{i===0 ? (queue ? "Front" : "Head") : ""}{i===values.length-1 ? (queue ? " Rear" : " Tail") : ""}</small>
              <div className={s.node} data-active={highlight===i}>{v}</div><small>Index {i}</small>
            </div>
            {i<values.length-1 && <span className={s.arrow}>{list && mode==="Doubly linked list" ? "⇄" : "→"}</span>}
          </div>)}
          {list && values.length>0 && <span className={s.arrow}>{mode==="Circular linked list" ? "↩ Head" : "→ NULL"}</span>}
        </div>
      </div>}
    </div>
    <div className={s.legend}><span><i/> Stored value</span><span><i data-active="true"/> Latest / inspected</span></div>
    <form className={s.controls} onSubmit={e=>{e.preventDefault(); if (list) search(); else add();}}>
      <input aria-label="Value" placeholder="Enter a value" maxLength={12} value={input} onChange={e=>setInput(e.target.value)}/>
      {list ? <>
        <button type="button" onClick={()=>add(validIndex)}>Insert at index</button>
        <button type="button" onClick={()=>remove(validIndex)}>Delete at index</button>
        <button type="submit">Search</button>
      </> : <>
        <button type="submit">{stack ? "Push" : "Enqueue"}</button>
        <button type="button" onClick={()=>remove()}>{stack ? "Pop" : "Dequeue"}</button>
        <button type="button" onClick={inspect}>{stack ? "Peek" : "Front"}</button>
      </>}
      <button type="button" onClick={()=>reset()}>Reset</button>
    </form>
    {list && <label className={s.field}>Index for insert / delete
      <input type="number" min="0" max={values.length} value={index} onChange={e=>setIndex(e.target.value)}/>
    </label>}
    <p className={s.status} role="status">{message} <strong>Size {values.length} / {capacity}</strong></p>
  </div>;
}

type DrawNode = { value: number; x: number; y: number; parent: number | null };
function layoutTree(root: TreeNode | null): DrawNode[] {
  const result: DrawNode[]=[]; let order=0;
  function visit(n: TreeNode | null, depth: number, parent: number | null) {
    if (!n) return;
    visit(n.left,depth+1,n.value);
    result.push({value:n.value,x:order++,y:depth,parent});
    visit(n.right,depth+1,n.value);
  }
  visit(root,0,null);
  return result;
}
export function TreeVisualizer() {
  const [tree,setTree]=useState<TreeNode | null>(sampleTree);
  const [input,setInput]=useState("");
  const [active,setActive]=useState<number | null>(null);
  const [message,setMessage]=useState("Insert, delete or search for a number.");
  const nodes=layoutTree(tree);
  const width=Math.max(340,nodes.length*48+48);
  const height=Math.max(190,...nodes.map(n=>n.y*58+70));
  const points=nodes.map(n=>({...n,x:24+n.x*(width-48)/Math.max(1,nodes.length-1),y:34+n.y*58}));
  function act(action: "insert" | "delete" | "search") {
    const value=Number(input);
    if (!input.trim() || !Number.isSafeInteger(value) || Math.abs(value)>9999) { setMessage("Enter a whole number between -9999 and 9999."); return; }
    const exists=treeFind(tree,value); setActive(value);
    if (action==="search") setMessage(exists ? value+" was found." : value+" was not found.");
    if (action==="insert") {
      if (exists) setMessage("Duplicate values are not added.");
      else if (nodes.length>=15) setMessage("The tree holds up to 15 nodes in this view.");
      else { setTree(t=>treeInsert(t,value)); setMessage("Inserted "+value+"."); }
    }
    if (action==="delete") { setTree(t=>treeDelete(t,value)); setMessage(exists ? "Deleted "+value+" and reconnected its children." : value+" was not found."); }
  }
  return <div className={s.widget}>
    <div className={s.stage}>
      {points.length ? <svg className={s.treeSvg} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary search tree">
        {points.map(n=>{const p=points.find(p=>p.value===n.parent); return p && <line key={n.value} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke="#8aa0b7" strokeWidth="2"/>;})}
        {points.map(n=><g key={n.value} transform={`translate(${n.x} ${n.y})`}>
          <circle r="21" fill={active===n.value ? "#9ce8cc" : "#dceaff"} stroke="#426b91" strokeWidth="2"/>
          <text textAnchor="middle" y="5" fontSize="13" fontWeight="700" fill="#15324b">{n.value}</text>
        </g>)}
      </svg> : <span className={s.empty}>Tree is empty</span>}
    </div>
    <form className={s.controls} onSubmit={e=>{e.preventDefault();act("insert");}}>
      <input aria-label="Tree value" type="number" placeholder="Enter a number" value={input} onChange={e=>setInput(e.target.value)}/>
      <button type="submit">Insert</button>
      <button type="button" onClick={()=>act("delete")}>Delete</button>
      <button type="button" onClick={()=>act("search")}>Search</button>
      <button type="button" onClick={()=>{setTree(sampleTree());setActive(null);setInput("");setMessage("Example restored.");}}>Reset</button>
      <button type="button" onClick={()=>{setTree(null);setActive(null);setMessage("Tree cleared.");}}>Clear</button>
    </form>
    <p className={s.status} role="status">{message} <strong>{nodes.length} nodes</strong></p>
    <details className={s.code}><summary>Insertion pseudocode</summary><pre>{`insert(node, value):
  if node is null: return new node
  if value < node.value:
    node.left = insert(node.left, value)
  else if value > node.value:
    node.right = insert(node.right, value)
  return node`}</pre></details>
  </div>;
}
