import Link from "next/link";
import { notesMetadata } from "../metadata";
import s from "./visualizers.module.css";

export const metadata = notesMetadata(
  "AI, DSA and Sorting Visualizers | Saroj Bhandari",
  "Explore interactive AI search, DSA and sorting visualizers with step-by-step examples.",
  "/notes/visualizers",
);

const labs = [
  {
    title: "AI search visualizer",
    description: "Explore BFS, DFS, uniform-cost search, greedy search and A* on a weighted graph.",
    href: "/notes/ai-search-visualizer",
    topics: "Search algorithms · Graphs",
  },
  {
    title: "DSA visualizer",
    description: "Practice stacks, queues, linked lists and binary search trees. Step through Prim’s, Kruskal’s and Dijkstra’s algorithms.",
    href: "/notes/dsa/visualizer",
    topics: "Data structures · Graph algorithms",
  },
  {
    title: "Sorting visualizer",
    description: "Compare 15 sorting techniques with step controls, custom arrays and C, C++, Java and Python code.",
    href: "/notes/sorting-visualizer",
    topics: "Sorting · Code examples",
  },
];

export default function VisualizersPage() {
  return <>
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes">Notes</Link> / Visualizers</nav>
    <header className="detail-intro">
      <p className="eyebrow">INTERACTIVE LABS</p>
      <h1>Visualizers</h1>
      <p>Choose a lab and explore algorithms step by step.</p>
    </header>
    <div className={s.grid}>
      {labs.map(lab => <Link className={s.card} href={lab.href} key={lab.href}>
        <span>{lab.topics}</span>
        <h2>{lab.title}</h2>
        <p>{lab.description}</p>
        <strong>Open visualizer →</strong>
      </Link>)}
    </div>
  </>;
}
