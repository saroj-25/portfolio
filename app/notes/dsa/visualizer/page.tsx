import Link from "next/link";
import { visualizers } from "@/data/dsaInteractive";
import { notesMetadata } from "../../metadata";
import s from "../dsa.module.css";

export const metadata=notesMetadata("DSA Visualizers | Saroj Bhandari",
  "Practice stacks, queues, linked lists, binary search trees, Prim, Kruskal and Dijkstra with interactive DSA visualizers.","/notes/dsa/visualizer");
export default function Page() {
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA notes</Link> / Visualizers</nav>
    <header className="detail-intro"><p className="eyebrow">DATA STRUCTURES AND ALGORITHMS</p>
      <h1>DSA visualizers</h1><p>Try operations yourself and follow graph algorithms step by step.</p></header>
    <p><Link href="/notes/ai-search-visualizer">Explore the AI search visualizer →</Link></p>
    {["Data structures","Graph algorithms"].map(group=><section key={group}>
      <h2>{group}</h2><div className={s.folders}>
        {visualizers.filter(v=>v.group===group).map(v=><Link className={s.folder} key={v.id} href={"/notes/dsa/visualizer/"+v.id}>
          <span><strong>{v.title}</strong><small>Open visualizer →</small></span>
        </Link>)}
      </div>
    </section>)}
  </>;
}
