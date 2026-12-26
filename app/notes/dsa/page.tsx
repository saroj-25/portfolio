import Link from "next/link";
import { UniversityFolders } from "./DsaFolders";
import { notesMetadata } from "../metadata";
export const metadata=notesMetadata("DSA Notes for TU and Far Western University | Saroj Bhandari",
  "Data structures and algorithms notes, lecture slides and step-by-step visual traces for TU BCA, TU BSc CSIT and FWU BSc CSIT.","/notes/dsa");
export default function Page() {
  return <><header className="detail-intro"><p className="eyebrow">DATA STRUCTURES AND ALGORITHMS</p>
    <h1>DSA notes by university</h1><p>Choose TU or Far Western to open the matching lecture chapters and visual traces.</p>
  </header><p><Link className="text-link" href="/notes/dsa/visualizer">Explore interactive DSA visualizers →</Link></p><UniversityFolders /></>;
}
