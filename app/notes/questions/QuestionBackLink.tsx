import Link from "next/link";
import s from "./paper-folder.module.css";

export default function QuestionBackLink({ href, children }: {
  href: string;
  children: React.ReactNode;
}) {
  return <nav className={s.backNav} aria-label="Back navigation">
    <Link className={s.backLink} href={href}>
      <span aria-hidden="true">←</span> {children}
    </Link>
  </nav>;
}
