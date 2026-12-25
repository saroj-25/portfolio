import Link from "next/link";
import { notFound } from "next/navigation";
import { dsaTracks, trackKeys, findTrack, trackPath, chapterPath, chapterTraces } from "@/data/dsaCatalog";
import slides from "@/data/dsaSlides.json";
import SlideReader from "../../../SlideReader";
import TraceViewer from "../../../TraceViewer";
import { notesMetadata } from "../../../../metadata";
import { Resource } from "../../../../[course]/resources";
import s from "../../../dsa.module.css";
type Props={params:Promise<{university:string;program:string;unit:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return trackKeys.flatMap(t=>dsaTracks[t].chapters.map((_,i)=>({
  university:dsaTracks[t].university,program:dsaTracks[t].program,unit:"unit-"+(i+1)
})));}
async function get(params:Props["params"]){
  const p=await params,t=findTrack(p.university,p.program);
  if(!t || !/^unit-[1-9][0-9]*$/.test(p.unit))notFound();
  const number=Number(p.unit.slice(5)),title=dsaTracks[t].chapters[number-1];
  const chapter=slides[t]?.find(c=>c.number===number);
  if(!title||!chapter)notFound();
  return {t,number,title,chapter};
}
export async function generateMetadata({params}:Props){
  const {t,number,title}=await get(params);
  return notesMetadata(dsaTracks[t].label+" DSA Unit "+number+" · "+title+" | Saroj Bhandari",
    "Study "+title+" with "+dsaTracks[t].label+" DSA lecture slides, diagrams and step-by-step algorithm tracing.",chapterPath(t,number));
}
export default async function Page({params}:Props){
  const {t,number,title,chapter}=await get(params);
  const path=chapterPath(t,number), count=dsaTracks[t].chapters.length;
  return <>
    <Resource title={dsaTracks[t].label+" DSA Unit "+number+" · "+title} description={"Lecture notes and algorithm traces for "+title} path={path}/>
    <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA</Link> / <Link href={"/notes/dsa/"+dsaTracks[t].university}>{dsaTracks[t].university.toUpperCase()}</Link> / <Link href={trackPath(t)}>{dsaTracks[t].label}</Link> / Unit {number}</nav>
    <header className="detail-intro"><p className="eyebrow">{dsaTracks[t].label} · DATA STRUCTURES AND ALGORITHMS</p>
      <h1>Unit {number} · {title}</h1><p>Lecture notes by <Link href="/notes/author">Saroj Bhandari</Link></p>
      <nav className={s.controls} aria-label="Chapter sections"><a href="#slides">Lecture slides</a><a href="#traces">Interactive traces</a><a href="#slide-notes">Text notes</a></nav>
    </header>
    <SlideReader decks={chapter.decks}/>
    <TraceViewer ids={chapterTraces(t,number)}/>
    <section id="slide-notes" className={s.textNotes}>
      <h2>Searchable lecture notes</h2>
      {chapter.decks.map(d=><div key={d.file}><h3>{d.title}</h3>
        {d.slides.map((slide,i)=><details key={i}><summary>Slide {i+1} · {slide.title}</summary><pre>{slide.text||"Diagram shown in the lecture slides."}</pre></details>)}
      </div>)}
    </section>
    <nav className="detail-footer" aria-label="Chapter navigation">
      {number>1 && <Link href={chapterPath(t,number-1)}>← Previous unit</Link>}
      <Link href={trackPath(t)}>All chapters</Link>
      {number<count && <Link href={chapterPath(t,number+1)}>Next unit →</Link>}
    </nav>
  </>;
}
