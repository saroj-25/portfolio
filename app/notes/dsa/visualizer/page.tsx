import Link from "next/link";
import { dsaExamples, extraDsaExamples } from "@/data/dsaExamples";
import { visualizers } from "@/data/dsaInteractive";
import { notesMetadata } from "../../metadata";
import s from "../dsa.module.css";

export const metadata=notesMetadata("DSA Visualizers and Worked Examples | BCA & CSIT",
  "Explore TU BCA and BSc CSIT DSA visualizations and worked examples for stacks, queues, trees, linked lists, BFS, DFS, searching and minimum spanning trees.","/notes/dsa/visualizer");
export default function Page() {
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes/dsa">DSA notes</Link> / Visualizers</nav>
    <header className="detail-intro"><p className="eyebrow">DATA STRUCTURES AND ALGORITHMS</p>
      <h1>DSA visualizers</h1><p>Try operations yourself and follow graph algorithms step by step.</p></header>
    <p><Link href="/notes/ai-search-visualizer">Explore the AI search visualizer →</Link></p>
    <section><h2>Search and graph traversal examples</h2><div className={s.folders}>
      {extraDsaExamples.map(id=><Link className={s.folder} key={id} href={"/notes/dsa/visualizer/"+id}><span><strong>{dsaExamples[id].title} visualizer and example</strong><small>Step-by-step trace →</small></span></Link>)}
    </div></section>
    {["Data structures","Graph algorithms"].map(group=><section key={group}>
      <h2>{group}</h2><div className={s.folders}>
        {visualizers.filter(v=>v.group===group).map(v=><Link className={s.folder} key={v.id} href={"/notes/dsa/visualizer/"+v.id}>
          <span><strong>{v.title}</strong><small>Open visualizer →</small></span>
        </Link>)}
      </div>
    </section>)}
  </>;
}
