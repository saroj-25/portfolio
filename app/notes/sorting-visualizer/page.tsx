import Link from "next/link";
import { notesMetadata } from "../metadata";
import SortingLab from "./SortingLab";
export const metadata=notesMetadata("Sorting Visualizer with C Code | Saroj Bhandari",
  "Visualize 15 sorting techniques step by step with adjustable arrays, playback and C, C++, Java and Python code.","/notes/sorting-visualizer");
export default function Page() {
  return <>
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/notes/visualizers">Visualizers</Link> / Sorting</nav>
    <header className="detail-intro"><p className="eyebrow">INTERACTIVE LAB</p>
      <h1>Sorting visualizer</h1><p>Choose a sorting technique, change the array and follow each operation alongside code in your preferred language.</p>
    </header>
    <SortingLab/>
  </>;
}
