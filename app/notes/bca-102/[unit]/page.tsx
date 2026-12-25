import Link from "next/link";
import { notFound } from "next/navigation";
import { bcaUnits } from "@/data/bcaC";
import content from "@/data/cLessons.json";
import Lessons from "../../[course]/[unit]/Lessons";
import "../../[course]/c-course.css";
import { notesMetadata } from "../../metadata";

type Props = { params: Promise<{ unit: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return bcaUnits.map((u) => ({ unit: "unit-" + u.number }));
}
async function find(params: Props["params"]) {
  const { unit } = await params;
  return bcaUnits.find((u) => "unit-" + u.number === unit) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const u = await find(params);
  return notesMetadata("BCA-102 Chapter " + u.number + " · " + u.title,
    "TU BCA new syllabus C programming chapter notes, definitions, code and outputs. " + u.summary,
    "/notes/bca-102/unit-" + u.number);
}
export default async function Chapter({ params }: Props) {
  const u = await find(params);
  const items = u.topics.flatMap((slug) => content[slug as keyof typeof content]);
  return <>
    <nav className="detail-breadcrumb"><Link href="/notes">Notes</Link> / <Link href="/notes/c-programming">C Programming</Link> / Chapter {u.number}</nav>
    <header className="detail-intro">
      <p className="eyebrow">TU BCA · BCA-102 · 2025 SYLLABUS</p>
      <h1>Chapter {u.number} · {u.title}</h1>
      <p>{u.summary}</p>
      <p>By <Link href="/notes/author">Saroj Bhandari</Link></p>
      <Link className="text-link" href={"/notes/bca-102/unit-" + u.number + "/lab"}>Chapter lab →</Link>
    </header>
    <Lessons items={items} graphics={u.number === 6} />
    <p><Link href={"/notes/bca-102/unit-" + u.number + "/lab"}>Continue to chapter lab →</Link></p>
  </>;
}
