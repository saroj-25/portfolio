"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/notes", "Notes"],
  ["/notes/syllabus", "Syllabus"],
  ["/notes/questions", "Old questions"],
  ["/notes/projects", "Projects"],
  ["/notes/labs", "Labs"],
  ["/notes/visualizers", "Visualizers"],
  ["/notes/practice", "MCQ & tools"],
  ["/notes/guides", "Blog"],
  ["/notes/author", "Author"],
] as const;

export default function StudyHeader() {
  const path = usePathname();
  const nav = links.map(([href, label]) => <Link key={href} href={href} onClick={(event) => {
      const menu = event.currentTarget.closest("details");
      if (menu) menu.open = false;
    }}
    aria-current={path === href || (href !== "/notes" && path.startsWith(href + "/")) || (href === "/notes/visualizers" && (path === "/notes/ai-search-visualizer" || path === "/notes/sorting-visualizer" || path.startsWith("/notes/dsa/visualizer"))) ? "page" : undefined}>
    {label}
  </Link>);
  return <header className="detail-header study-header">
    <Link className="study-brand" href="/" aria-label="Saroj Bhandari homepage">
      <Image src="/image/logo-mark.png" alt="" width={40} height={40} sizes="40px" />
      <span><strong>Saroj Bhandari</strong><small>Teaching library</small></span>
    </Link>
    <nav className="study-navigation study-desktop-nav" aria-label="Study resources">{nav}</nav>
    <details className="study-mobile-menu">
      <summary>Library menu</summary>
      <nav className="study-navigation" aria-label="Study resources">{nav}</nav>
    </details>
  </header>;
}
