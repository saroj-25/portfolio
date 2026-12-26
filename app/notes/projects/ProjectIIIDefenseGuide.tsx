import { reportFormatting } from "@/data/projectDefenseContent";
import s from "./projects.module.css";

function List({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  const Tag = numbered ? "ol" : "ul";
  return <Tag>{items.map(item => <li key={item}>{item}</li>)}</Tag>;
}

export default function ProjectIIIDefenseGuide() {
  return <section className={s.guide} aria-labelledby="defense-guide">
    <p className="eyebrow">TU BCA · CACS452</p>
    <h2 id="defense-guide">Project III defense guidelines</h2>
    <p>Project III has three assessed stages. Title approval and the supervisor-signature check are additional requirements for students supervised by Saroj Bhandari.</p>
    <section className={s.stage}>
      <h3>Project expectations</h3>
      <List items={[
        "Develop a complete, functioning system. Include relevant algorithms and go beyond basic CRUD operations.",
        "Carry out system analysis, design, implementation and result analysis.",
        "Work in a group of at most two. Develop your own modules where possible and explain each member’s contribution.",
        "Meet regularly with your assigned supervisor and act on feedback.",
      ]} />
    </section>
    <details className={s.stage} id="title-defense">
      <summary>Title defense · Initial approval</summary>
      <List items={[
        "Present a descriptive title and check previous senior batches’ projects for duplication.",
        "Explain the problem, objectives, scope, proposed solution and technology choices.",
      ]} />
    </details>
    <section className={s.stage} id="proposal">
      <p className={s.label}>Stage 1 · 10 marks</p>
      <h3>Proposal defense</h3>
      <p>Submit and present the proposal after the third week of semester eight.</p>
      <h4>Proposal report structure</h4>
      <List numbered items={[
        "Introduction", "Problem statement", "Objectives",
        "Methodology · study the existing system, review literature and analyse requirements",
        "Feasibility · technical, operational and economic",
        "High-level design · architecture, workflow and relevant algorithms",
        "Gantt chart and project timeline", "Expected outcome", "IEEE references",
      ]} />
      <p>For this supervision, review at least three related papers or projects and include IEEE literature. The HOD or coordinator’s research committee evaluates the proposal.</p>
    </section>
    <section className={s.stage} id="mid">
      <p className={s.label}>Stage 2 · 70 marks</p>
      <h3>Mid defense</h3>
      <p>Submit the progress report and defend progress in the 12th week of semester eight.</p>
      <h4>Complete the report through Chapter 3</h4>
      <List numbered items={[
        "Preliminary pages · cover and title, abstract, acknowledgement, table of contents, lists of abbreviations, figures and tables",
        "Chapter 1 · introduction, problem statement, objectives, scope and limitations, development methodology, report organization",
        "Chapter 2 · background study and literature review",
        "Chapter 3 · functional and non-functional requirements, use cases, technical, operational, economic and schedule feasibility, system modelling and design",
        "Appendices, references and bibliography where applicable",
      ]} />
      <h4>System modelling and design</h4>
      <List items={[
        "Use class and object diagrams, state and sequence diagrams, and activity diagrams where applicable.",
        "Refine the models and include component and deployment diagrams. Explain algorithms when used.",
        "Provide project-specific explanations and IEEE in-text citations and references.",
      ]} />
      <p><strong>Supervision check</strong> · Bring at least eight supervisor signatures. A certificate is not required for this mid-defense submission.</p>
      <h4>Evaluation</h4>
      <p>Work done carries 60 marks and documentation 10. The supervisor evaluates 60 marks and the internal examiner 10.</p>
    </section>
    <section className={s.stage} id="final">
      <p className={s.label}>Stage 3 · 20 marks</p>
      <h3>Final defense</h3>
      <p>Submit and orally defend the completed project in the last week of semester eight, before the board examination.</p>
      <List items={[
        "Submit the final report to the department at least 10 days before defense. Provide a copy to the external expert at least one week before presentation.",
        "Include required certificates and approvals, Chapters 1–3, Chapter 4 on implementation and testing, and Chapter 5 on conclusions and future recommendations.",
        "Include screenshots, source code, IEEE references and bibliography if applicable.",
        "Prepare a runnable system and demonstrate the implemented features, algorithms and test results. Every member should present and answer viva questions.",
        "Prepare three bound copies for the college library, yourself and the Dean Office. The syllabus specifies black binding with gold lettering and a signed approved copy for the Dean Office.",
      ]} />
      <p>Pass the 80 internal marks and 20 external marks separately. The university external examiner evaluates the final presentation, demonstration and viva.</p>
    </section>
    <details className={s.stage}>
      <summary>Report formatting standards</summary>
      <List items={reportFormatting} />
    </details>
  </section>;
}
