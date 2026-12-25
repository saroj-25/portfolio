import Continue from "./Continue";
import StudyEmbed from "./StudyEmbed";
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
      <header className="detail-header">
        <Link href="/">Saroj Bhandari</Link>
        <nav className="study-navigation" aria-label="Study library navigation">
          <Link href="/notes">Notes</Link>
          <Link href="/notes/syllabus">Syllabus &amp; semesters</Link>
          <Link href="/notes/tu-questions">Questions</Link>
          <Link href="/notes/c-labs">Labs</Link>
          <Link href="/notes/ai-search-visualizer">Visualizers</Link>
          <Link href="/notes/practice">MCQ &amp; tools</Link>
          <Link href="/notes/guides">Blog</Link>
          <Link href="/notes/author">Author</Link>
        </nav>
      </header>
      <main id="notes-main" className="detail-page notes-page">
        <div className="study-shell-chrome"><Continue /></div>
        {children}
        <aside className="study-author-card" aria-label="About this learning resource">
          <div>
            <strong><Link href="/notes/author">Saroj Bhandari</Link></strong>
            <p>Software engineer, AI/ML researcher and computer science educator in Nepal.</p>
            <Link href="/notes/author">Teaching, research and author profile →</Link>
          </div>
          <Link href="/notes">Explore all study resources →</Link>
        </aside>
      </main>
      <footer className="detail-header">
        <Link href="/#teaching">← Back to teaching</Link>
        <Link href="/#contact">Contact Saroj</Link>
      </footer>
    </>
  );
}
