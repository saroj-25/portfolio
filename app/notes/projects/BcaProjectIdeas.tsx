import Link from "next/link";
import { bcaProjectTopics } from "@/data/projectTopics";
import s from "./projects.module.css";

export default function BcaProjectIdeas({ slug }: { slug: keyof typeof bcaProjectTopics }) {
  const topic=bcaProjectTopics[slug];
  return <section className={s.guide} id="project-ideas" aria-labelledby="ideas-heading">
    <h2 id="ideas-heading">TU BCA {topic.semester}th semester {topic.name.toLowerCase()} ideas and topics</h2>
    <div className={s.grid}>{topic.ideas.map(([title,problem,stack,features,scope],i)=>
      <article className={s.card} key={title}>
        <p className={s.label}>Project idea {i+1} · {topic.course}</p>
        <h3>{title}</h3>
        <p><strong>Problem and objective</strong> · {problem}</p>
        <p><strong>Suggested technology</strong> · {stack}</p>
        <p><strong>Core modules</strong> · {features}</p>
        <p><strong>Scope and evaluation</strong> · {scope}</p>
      </article>)}</div>
    <h3>How to choose a BCA {topic.semester}th semester project</h3>
    <p>Discuss your title with your supervisor, check whether seniors have already completed similar work and choose a scope your team can demonstrate. These are suggested topics for {topic.code} {topic.course}.</p>
    <nav className={s.actions} aria-label="BCA project semesters">
      {Object.entries(bcaProjectTopics).filter(([key])=>key!==slug).map(([key,t])=>
        <Link key={key} href={"/notes/projects/tu-bca/"+key}>BCA {t.semester}th semester {t.name}</Link>)}
    </nav>
  </section>;
}
