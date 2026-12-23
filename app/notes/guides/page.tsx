import Link from "next/link";
import { guides } from "@/data/guides";
import { notesMetadata } from "../metadata";
import s from "../study.module.css";
export const metadata = notesMetadata(
  "Computing degrees in Nepal | BCA, BIT, BSc CSIT and Computer Engineering",
  "Compare computing programs, subjects and project ideas with university syllabus links and notes in Nepali and English.",
  "/notes/guides",
);
export default function Guides() {
  return (
    <>
      <Link href="/notes">← Study library</Link>
      <h1>Choosing a computing degree in Nepal</h1>
      <p className="detail-description">A student blog by Saroj Bhandari</p>
      {guides.map((g) => (
        <article key={g.slug} className={s.panel}>
          <h2>
            <Link href={"/notes/guides/" + g.slug}>{g.title}</Link>
          </h2>
          <p>{g.answer}</p>
          <p lang="ne">{g.ne}</p>
        </article>
      ))}
    </>
  );
}
