"use client";
import { useEffect, useMemo, useState } from "react";
import { sortMethods, sortFrames, type SortId } from "@/data/sortingLab";
import { sortingLanguageCode, sortLanguages, type SortLanguage } from "@/data/sortingLanguages";
import s from "./sorting.module.css";

const initial=[64,25,12,22,11,90,34,45];
const complexity: Record<SortId,[string,string]> = {
  bubble:["O(n²)","O(1)"], selection:["O(n²)","O(1)"], insertion:["O(n²)","O(1)"],
  exchange:["O(n²)","O(1)"], merge:["O(n log n)","O(n)"], quick:["O(n²)","O(n) worst-case stack"],
  heap:["O(n log n)","O(1)"], shell:["Depends on gaps","O(1)"], counting:["O(n + k)","O(k)"],
  radix:["O(d × (n + b))","O(n + b)"], bucket:["O(n²) worst case","O(n + b)"],
  cocktail:["O(n²)","O(1)"], comb:["O(n²) worst case","O(1)"], gnome:["O(n²)","O(1)"],
  tim:["O(n log n)","O(n)"],
};
export default function SortingLab() {
  const [method,setMethod]=useState<SortId>("bubble");
  const [values,setValues]=useState(initial);
  const [draft,setDraft]=useState(initial.join(", "));
  const [error,setError]=useState("");
  const [step,setStep]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [copied,setCopied]=useState(false);
  const [language,setLanguage]=useState<SortLanguage>("C");
  const frames=useMemo(()=>sortFrames(method,values),[method,values]);
  const code=useMemo(()=>sortingLanguageCode(method,values,language),[method,values,language]);
  const frame=frames[step];
  const selected=sortMethods.find(m=>m[0]===method)!;
  useEffect(()=>{
    if (!playing) return;
    const timer=window.setInterval(()=>setStep(i=>Math.min(i+1,frames.length-1)),Math.max(70,650/speed));
    return ()=>window.clearInterval(timer);
  },[playing,speed,frames.length]);
  useEffect(()=>{if(step===frames.length-1) setPlaying(false);},[step,frames.length]);
  function go(i:number) { setPlaying(false); setStep(i); }
  function changeValues(v:number[]) { setValues(v); setDraft(v.join(", ")); setError(""); go(0); }
  function apply() {
    const parts=draft.trim().split(/[\s,]+/);
    if (parts.length<2 || parts.length>16 || parts.some(x=>!/^\d+$/.test(x) || +x>999)) {
      setError("Enter 2 to 16 whole numbers between 0 and 999."); return;
    }
    changeValues(parts.map(Number));
  }
  function randomize() { changeValues(Array.from({length:values.length},()=>1+Math.floor(Math.random()*99))); }
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(()=>setCopied(false),1800); }
    catch { setCopied(false); setError("Copy is unavailable in this browser. Select the code to copy it."); }
  }
  const max=Math.max(1,...values);
  return <div className={s.lab}>
    <label className={s.field}>Sorting technique
      <select value={method} onChange={e=>{setMethod(e.target.value as SortId);go(0);setCopied(false);}}>
        {sortMethods.map(([id,title])=><option value={id} key={id}>{title}</option>)}
      </select>
    </label>
    <p>{selected[2]}</p>
    <div className={s.columns}>
      <section className={s.panel} aria-label="Sorting visualization">
        <div className={s.meta}><h2>Visualization</h2><strong>Step {step+1} / {frames.length}</strong></div>
        <div className={s.chartScroll}>
          <div className={s.chart} style={{minWidth:values.length*34}}>
            {frame.values.map((v,i)=><div className={s.barColumn} key={i}>
              <span className={s.bar} data-active={frame.active.includes(i)} data-done={frame.done.includes(i)}
                style={{height:(12+v/max*190)+"px"}}><b>{v}</b></span>
              <small>{i}</small>
            </div>)}
          </div>
        </div>
        <div className={s.legend}><span><i/> Value</span><span><i data-active="true"/> Current operation</span><span><i data-done="true"/> In place</span></div>
        <input className={s.range} aria-label="Step in sorting trace" type="range" min="0" max={frames.length-1} value={step} onChange={e=>go(+e.target.value)}/>
        <div className={s.buttons}>
          <button onClick={()=>go(0)}>Reset</button>
          <button disabled={step===0} onClick={()=>go(step-1)}>← Previous</button>
          <button className={s.primary} onClick={()=>{if(playing)setPlaying(false);else{if(step===frames.length-1)setStep(0);setPlaying(true);}}}>{playing?"Pause":"▶ Play"}</button>
          <button disabled={step===frames.length-1} onClick={()=>go(step+1)}>Next →</button>
        </div>
        <label className={s.field}>Speed · {speed}×
          <input className={s.range} type="range" min=".5" max="4" step=".5" value={speed} onChange={e=>setSpeed(+e.target.value)}/>
        </label>
        <p className={s.message} aria-live={playing?"off":"polite"}>{frame.message}</p>
        <form onSubmit={e=>{e.preventDefault();apply();}}>
          <label className={s.field}>Array values
            <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="12, 5, 34"/>
          </label>
          <small>Use 2–16 integers from 0 to 999.</small>
          <div className={s.buttons}><button type="submit">Apply array</button><button type="button" onClick={randomize}>Random array</button>
            <button type="button" onClick={()=>changeValues([...initial])}>Example</button></div>
          {error && <p role="alert">{error}</p>}
        </form>
        <p className={s.cost}>Time · {complexity[method][0]} &nbsp; | &nbsp; Extra space · {complexity[method][1]}</p>
        <small>Time shows the usual worst-case bound for the displayed implementation. k is the value range, d the number of digits and b the base or bucket count.</small>
      </section>
      <section className={s.panel} aria-label={language+" code example"}>
        <div className={s.meta}><h2>Code example</h2><button onClick={copy}>{copied?"Copied":"Copy code"}</button></div>
        <label className={s.field}>Programming language
          <select value={language} onChange={e=>{setLanguage(e.target.value as SortLanguage);setCopied(false);}}>
            {sortLanguages.map(l=><option key={l}>{l}</option>)}
          </select>
        </label>
        <p>The example uses your current array.{language==="Java" && " Save as Main.java."}</p>
        <pre className={s.code}><code>{code}</code></pre>
      </section>
    </div>
  </div>;
}
