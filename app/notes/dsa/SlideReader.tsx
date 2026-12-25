"use client";
import { useState } from "react";
import PdfSlide from "../[course]/[unit]/PdfSlide";
import s from "./dsa.module.css";

type Deck = { title: string; file: string; slides: { title: string; text: string }[] };
export default function SlideReader({ decks }: { decks: Deck[] }) {
  const [deckIndex,setDeck]=useState(0);
  const [page,setPage]=useState(0);
  const [mode,setMode]=useState<"slide"|"text">("slide");
  const [filter,setFilter]=useState("all");
  const deck=decks[deckIndex];
  const slide=deck.slides[page];
  const visible=deck.slides.map((s,i)=>({ ...s,i })).filter(s=>
    filter==="all" || /trac|example|illustrat|step|algorithm|working|operation|traversal/i.test(s.title+" "+s.text));
  function switchDeck(n:number) { setDeck(n);setPage(0);setFilter("all"); }
  function move(direction:number) {
    const pos=visible.findIndex(s=>s.i===page);
    const next=visible[pos+direction];
    if(next) setPage(next.i);
  }
  const pos=visible.findIndex(s=>s.i===page);
  return <section className={s.slides} id="slides">
    <h2>Lecture slides and visual tracing</h2>
    <p>Original lecture diagrams and worked examples. Use Next to teach slide by slide.</p>
    <div className={s.slideControls}>
      {decks.length>1 && <label>Lecture deck
        <select value={deckIndex} onChange={e=>switchDeck(+e.target.value)}>{decks.map((d,i)=><option key={d.file} value={i}>{d.title}</option>)}</select>
      </label>}
      <label>Slides
        <select value={filter} onChange={e=>{
          const v=e.target.value;setFilter(v);
          if(v!=="all") {const first=deck.slides.findIndex(s=>/trac|example|illustrat|step|algorithm|working|operation|traversal/i.test(s.title+" "+s.text));setPage(Math.max(0,first));}
        }}><option value="all">All slides</option><option value="examples">Examples and tracing</option></select>
      </label>
      <label>Jump to slide
        <select value={page} onChange={e=>setPage(+e.target.value)}>
          {(visible.length ? visible : [{...slide,i:page}]).map(s=><option key={s.i} value={s.i}>{s.i+1}. {s.title}</option>)}
        </select>
      </label>
      <div className={s.controls} role="group" aria-label="Slide display">
        <button aria-pressed={mode==="slide"} onClick={()=>setMode("slide")}>Slide</button>
        <button aria-pressed={mode==="text"} onClick={()=>setMode("text")}>Text</button>
      </div>
    </div>
    <div className={s.board}>
      <div className={s.controls}>
        <button disabled={pos<=0} onClick={()=>move(-1)}>← Previous</button>
        <strong aria-live="polite">{page+1} / {deck.slides.length}</strong>
        <button disabled={pos<0||pos>=visible.length-1} onClick={()=>move(1)}>Next →</button>
      </div>
      <h3>{slide.title}</h3>
      {mode==="slide" ? <PdfSlide key={deck.file} file={deck.file} page={page} title={deck.title} summary={slide.text} text={false} /> :
        <pre className={s.slideText}>{slide.text || "This slide contains a diagram."}</pre>}
    </div>
    <p><a href={deck.file} target="_blank" rel="noopener noreferrer">Open lecture PDF ↗</a> · <a href={deck.file} download>Download PDF ↓</a></p>
  </section>;
}
