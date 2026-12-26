import { defenseGuide } from "@/data/projectSupervision";
import { defenseFormats, reportChapters, reportFormatting, titleDefense } from "@/data/projectDefenseContent";
import s from "./projects.module.css";

function Items({ items, ordered = false }: { items: readonly string[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return <Tag>{items.map(item => <li key={item}>{item}</li>)}</Tag>;
}

export default function DefenseGuide({ detailed = false }: { detailed?: boolean }) {
  return <section className={s.guide} aria-labelledby="defense-guide">
    <p className="eyebrow">Saroj Bhandari’s supervision</p>
    <h2 id="defense-guide">Defense requirements</h2>
    <p>Begin with title approval, then complete the proposal, mid and final defenses.</p>
    {detailed ? <>
      <details className={s.stage} id="title-defense">
        <summary>Title defense · Initial approval</summary>
        <Items items={titleDefense.requirements} />
        <h3>Presentation content</h3>
        <Items items={titleDefense.presentation} ordered />
        <a href="/notes/projects/bca-title-defense-guidelines.pdf" target="_blank" rel="noreferrer">View BCA title defense guidelines ↗</a>
      </details>
      <nav className={s.actions} aria-label="Defense sections">
        {defenseFormats.map(stage => <a href={"#" + stage.id} key={stage.id}>{stage.title}</a>)}
      </nav>
      {defenseFormats.map(stage => <section className={s.stage} id={stage.id} key={stage.id}>
        <p className={s.label}>{stage.label}</p>
        <h3>{stage.title}</h3>
        <p>{stage.summary}</p>
        <h4>{stage.id === "proposal" ? "Proposal report structure" : stage.id === "mid" ? "Required mid-defense report sections" : "Final report checklist"}</h4>
        {stage.id === "mid" ? <>
          <ol>{stage.report.map(item => {
            const chapter = reportChapters.find(c => c.title.replace(" · ", ": ") === item);
            return <li key={item}>{item}{chapter && <Items items={chapter.items} />}</li>;
          })}</ol>
          <h4>Important instructions</h4>
          <Items items={[
            "Complete the report through Chapter 3 in full. Chapter headings alone are insufficient.",
            "Include relevant diagrams, explanations, system analysis and design details.",
            "Use proper in-text citations and references in IEEE style.",
            "Keep formatting consistent with TU guidelines and proofread the report.",
            "Print and tape-bind the report before submission.",
            "A certificate is not required for this mid-defense submission.",
            "Bring at least eight supervisor signatures in the supervision record.",
          ]} />
        </> : <Items items={stage.report} ordered />}
        <h4>Presentation outline</h4>
        <Items items={stage.presentation} ordered />
        {stage.id === "mid" && <p>Show measurable progress and clearly separate completed, ongoing and planned work.</p>}
        {stage.id === "final" && <p>Emphasize the working implementation, design, testing and actual results. The supplied final format suggests approximately 10 minutes and prohibits generative AI tools for creating or designing slides.</p>}
        {stage.id !== "final" && <details className={s.formatDetails}>
          <summary>Report formatting requirements</summary>
          <Items items={reportFormatting} />
        </details>}
        <a href={stage.file} target="_blank" rel="noreferrer">View {stage.fileLabel} ↗</a>
      </section>)}
    </> : <div className={s.guideGrid}>
      {defenseGuide.map(stage => <article className={s.card} key={stage.title}>
        <span className={s.label}>{stage.stage}</span>
        <h3>{stage.title}</h3>
        <Items items={stage.requirements} />
      </article>)}
    </div>}
    <p className={s.note}>These are Saroj Bhandari’s supervision requirements. The linked presentation formats are BCA examples. Check your university and college instructions for additional requirements.</p>
  </section>;
}
