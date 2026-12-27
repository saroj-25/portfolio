import Link from "next/link";
import { notFound } from "next/navigation";
import { dsaExamples, extraDsaExamples } from "@/data/dsaExamples";
import { visualizers } from "@/data/dsaInteractive";
import InteractiveVisualizer from "../../InteractiveVisualizer";
import WorkedExample, { MoreDsaExamples } from "../../WorkedExample";
import TraceViewer from "../../TraceViewer";
import { notesMetadata } from "../../../metadata";

type Props={params:Promise<{algorithm:string}>};
export const dynamicParams=false;
export function generateStaticParams() { return [...visualizers.map(v=>v.id),...extraDsaExamples].map(algorithm=>({algorithm})); }
async function get(params:Props["params"]) {
  const {algorithm}=await params;
  const v=visualizers.find(x=>x.id===algorithm);
  const example=dsaExamples[algorithm];
  if (!example || (!v && !(extraDsaExamples as readonly string[]).includes(algorithm))) notFound();
  return { id: algorithm, title: example.title, example, visualizer: v };
}
export async function generateMetadata({params}:Props) {
  const v=await get(params);
  return notesMetadata(v.example.searchTitle+" | Saroj Bhandari",v.example.description,"/notes/dsa/visualizer/"+v.id);
}
export default async function Page({params}:Props) {
  const v=await get(params);
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA notes</Link> / <Link href="/notes/dsa/visualizer">Visualizers</Link> / {v.title}</nav>
    <header className="detail-intro"><p className="eyebrow">TU BCA · BSc CSIT · DSA</p><h1>{v.title} visualizer and examples</h1>
      <p>{v.example.description}</p></header>
    <WorkedExample id={v.id}/>
    {v.visualizer ? <InteractiveVisualizer key={v.id} id={v.visualizer.id}/> : <TraceViewer ids={[v.id]}/>}
    <MoreDsaExamples current={v.id}/>
    <p><Link href="/notes/dsa/visualizer">← All DSA visualizers</Link></p>
  </>;
}
