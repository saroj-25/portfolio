import Link from "next/link";
import { javaTopics } from "@/data/javaTopics";

export function JavaTopicTypes({ unit }: { unit: string }) {
  const topic=javaTopics[unit];
  if (!topic) return null;
  return <section className="notes-course-guide" id="topic-types">
    <p className="eyebrow">TU BCA · 6TH SEMESTER · CACS354</p>
    <h2>{topic.heading}</h2>
    {topic.entries.map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}
  </section>;
}
export function JavaTopicIndex() {
  return <section className="notes-course-guide" id="java-topic-index">
    <h2>TU BCA 6th semester Advanced Java topic notes</h2>
    <p>Explore types, definitions and examples by unit.</p>
    <ul>{Object.entries(javaTopics).map(([slug,topic])=><li key={slug}>
      <Link href={"/notes/advanced-java/"+slug+"#topic-types"}>{topic.heading}</Link>
    </li>)}</ul>
  </section>;
}
