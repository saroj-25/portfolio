import Link from "next/link";
import { notFound } from "next/navigation";
import { ChapterFolders } from "../../DsaFolders";
import { findTrack, dsaTracks, trackKeys, trackPath } from "@/data/dsaCatalog";
import { notesMetadata } from "../../../metadata";
type Props={params:Promise<{university:string;program:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return trackKeys.map(t=>({university:dsaTracks[t].university,program:dsaTracks[t].program}));}
async function get(params:Props["params"]){const p=await params;return findTrack(p.university,p.program)??notFound();}
export async function generateMetadata({params}:Props){const t=await get(params);return notesMetadata(dsaTracks[t].label+" DSA Notes and Visualizations | Saroj Bhandari","Browse "+dsaTracks[t].label+" data structures and algorithms lecture notes, diagrams and algorithm traces.",trackPath(t));}
export default async function Page({params}:Props){const t=await get(params);return <>
  <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA</Link> / <Link href={"/notes/dsa/"+dsaTracks[t].university}>{dsaTracks[t].university.toUpperCase()}</Link> / {dsaTracks[t].label}</nav>
  <header className="detail-intro"><h1>{dsaTracks[t].label} DSA notes</h1><p>Open a chapter for lecture slides and interactive algorithm tracing.</p></header>
  <ChapterFolders track={t}/>
</>;}
