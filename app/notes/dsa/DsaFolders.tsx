import Link from "next/link";
import { Folder, FileText } from "lucide-react";
import { dsaTracks, trackKeys, trackPath, chapterPath, type DsaTrack } from "@/data/dsaCatalog";
import s from "./dsa.module.css";

export function UniversityFolders() {
  return <div className={s.folders}>
    {[["tu","Tribhuvan University (TU)","TU BCA and BSc CSIT"],["fwu","Far Western University (FWU)","FWU BSc CSIT"]].map(([id,label,desc])=>
      <Link key={id} className={s.folder} href={"/notes/dsa/"+id}><Folder aria-hidden="true" /><span><strong>{label}</strong><small>{desc}</small></span></Link>)}
  </div>;
}
export function ProgramFolders({ university }: { university: string }) {
  return <div className={s.folders}>
    {trackKeys.filter(t=>dsaTracks[t].university===university).map(t=><Link key={t} className={s.folder} href={trackPath(t)}>
      <Folder aria-hidden="true" /><span><strong>{dsaTracks[t].label} DSA notes</strong><small>{dsaTracks[t].chapters.length} chapters</small></span>
    </Link>)}
  </div>;
}
export function ChapterFolders({ track }: { track: DsaTrack }) {
  return <div className={s.folders}>
    {dsaTracks[track].chapters.map((title,i)=><Link key={title} className={s.folder} href={chapterPath(track,i+1)}>
      <FileText aria-hidden="true" /><span><strong>Unit {i+1} · {title}</strong><small>Lecture notes, diagrams and algorithm traces</small></span>
    </Link>)}
  </div>;
}
