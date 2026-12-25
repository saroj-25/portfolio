import Link from "next/link";
import { subjectQuestions } from "@/data/questionCatalog";
export function SubjectQuestions({ program, code, title }: { program: string; code: string; title: string }) {
  const q = subjectQuestions(program, code, title);
  if (!q) return <small>Questions coming soon</small>;
  return <small>
    <Link href={q.path}>Old questions →</Link>{" · "}
    {q.years.map((year, i) => <span key={year.path}>
      {i > 0 && " · "}<Link href={year.path}>{year.date}</Link>
    </span>)}
  </small>;
}
