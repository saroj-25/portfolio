import { defenseGuide } from "@/data/projectSupervision";
import s from "./projects.module.css";

export default function DefenseGuide() {
  return <section className={s.guide} aria-labelledby="defense-guide">
    <p className="eyebrow">Saroj Bhandari’s supervision</p>
    <h2 id="defense-guide">Defense requirements</h2>
    <p>Begin with title approval, then complete the proposal, mid and final defenses.</p>
    <div className={s.guideGrid}>
      {defenseGuide.map(stage => <article key={stage.title} className={s.card}>
        <span className={s.label}>{stage.stage}</span>
        <h3>{stage.title}</h3>
        <ul>{stage.requirements.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div>
    <p className={s.note}>These are the requirements for projects under Saroj Bhandari’s supervision. Check your university’s syllabus and college instructions for additional requirements.</p>
  </section>;
}
