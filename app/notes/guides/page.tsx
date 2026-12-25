import Link from "next/link";
import { guides } from "@/data/guides";
import { notesMetadata } from "../metadata";
import CompareCourses from "./CompareCourses";
import { comparisons } from "@/data/comparisons";
import GuideBrowser from "./GuideBrowser";
export const metadata = notesMetadata(
  "Computing degrees in Nepal | BCA, BIT, BSc CSIT and Computer Engineering",
  "Compare computing programs, subjects and project ideas with university syllabus links and notes in Nepali and English.",
  "/notes/guides",
);
export default function Guides() {
  return (
    <>
      <Link href="/notes">← Study library</Link>
      <h1>Student guides and course comparisons</h1>
      <p className="detail-description">Explore degree choices, compare university courses and plan what to study next.</p>
      <CompareCourses items={comparisons} />
      <GuideBrowser guides={guides.map(({ slug, title, answer, ne }) => ({ slug, title, answer, ne }))} />
    </>
  );
}
