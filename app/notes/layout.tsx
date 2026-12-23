import Continue from "./Continue";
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
      <a className="skip-link" href="#notes-main">
        Skip to notes
      </a>
      <header className="detail-header">
        <Link href="/">Saroj Bhandari</Link>
        <nav aria-label="Notes navigation">
          <Link href="/notes">Notes</Link>
          <Link href="/#teaching">Teaching</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>
      <main id="notes-main" className="detail-page notes-page">
        <Continue />
        {children}
      </main>
      <footer className="detail-header">
        <Link href="/#teaching">← Back to teaching</Link>
        <span>Learn. Question. Build.</span>
      </footer>
    </>
  );
}
