import Continue from "./Continue";
import StudyEmbed from "./StudyEmbed";
import StudyHeader from "./StudyHeader";
import StudyExtras from "./StudyExtras";
import Link from "next/link";
import "@/components/detail-page.css";
import "./notes.css";
export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StudyEmbed />
      <a className="skip-link" href="#notes-main">
        Skip to notes
      </a>
      <StudyHeader />
      <main id="notes-main" className="detail-page notes-page">
        <div className="study-shell-chrome"><Continue /></div>
        {children}
        <StudyExtras>
        <aside className="study-author-card" aria-label="About this learning resource">
          <div>
            <strong><Link href="/notes/author">Saroj Bhandari</Link></strong>
            <p>Software engineer, AI/ML researcher and computer science educator in Nepal.</p>
            <Link href="/notes/author">Teaching, research and author profile →</Link>
          </div>
          <Link href="/notes">Explore all study resources →</Link>
        </aside>
        </StudyExtras>
      </main>
      <StudyExtras>
      <footer className="detail-header">
        <Link href="/#teaching">← Back to teaching</Link>
        <Link href="/#contact">Contact Saroj</Link>
      </footer>
      </StudyExtras>
    </>
  );
}
