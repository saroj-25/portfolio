import Link from "next/link";
import { notFound } from "next/navigation";
import { visualizers } from "@/data/dsaInteractive";
import InteractiveVisualizer from "../../InteractiveVisualizer";
import { notesMetadata } from "../../../metadata";

type Props={params:Promise<{algorithm:string}>};
export const dynamicParams=false;
export function generateStaticParams() { return visualizers.map(v=>({algorithm:v.id})); }
async function get(params:Props["params"]) {
  const {algorithm}=await params;
  const v=visualizers.find(x=>x.id===algorithm);
  if (!v) notFound();
  return v;
}
export async function generateMetadata({params}:Props) {
  const v=await get(params);
  return notesMetadata(v.title+" Visualizer | Saroj Bhandari","Interactive "+v.title+" with examples and step-by-step controls.","/notes/dsa/visualizer/"+v.id);
}
export default async function Page({params}:Props) {
  const v=await get(params);
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA notes</Link> / <Link href="/notes/dsa/visualizer">Visualizers</Link> / {v.title}</nav>
    <header className="detail-intro"><p className="eyebrow">{v.group}</p><h1>{v.title} visualizer</h1>
      <p>Explore this topic with Saroj Bhandari’s interactive DSA examples.</p></header>
    <InteractiveVisualizer key={v.id} id={v.id}/>
    <p><Link href="/notes/dsa/visualizer">← All DSA visualizers</Link></p>
  </>;
}
