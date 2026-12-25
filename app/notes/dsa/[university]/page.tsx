import Link from "next/link";
import { notFound } from "next/navigation";
import { ProgramFolders } from "../DsaFolders";
import { notesMetadata } from "../../metadata";
type Props={params:Promise<{university:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return ["tu","fwu"].map(university=>({university}));}
async function get(params:Props["params"]){const {university}=await params;if(!["tu","fwu"].includes(university))notFound();return university;}
export async function generateMetadata({params}:Props){const u=await get(params);const name=u==="tu"?"TU":"Far Western University";return notesMetadata(name+" DSA Notes | Saroj Bhandari","Browse "+name+" data structures and algorithms chapters with lecture diagrams and worked traces.","/notes/dsa/"+u);}
export default async function Page({params}:Props){const u=await get(params);return <>
  <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA</Link> / {u.toUpperCase()}</nav>
  <header className="detail-intro"><h1>{u==="tu"?"Tribhuvan University":"Far Western University"} DSA notes</h1><p>Choose your program.</p></header>
  <ProgramFolders university={u}/>
</>;}
