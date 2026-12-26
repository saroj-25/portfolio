import { reportFormatting } from "@/data/projectDefenseContent";
import s from "./projects.module.css";

function List({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  const Tag = numbered ? "ol" : "ul";
  return <Tag>{items.map(item => <li key={item}>{item}</li>)}</Tag>;
}

export default function ProjectIIDefenseGuide() {
  return <section className={s.guide} aria-labelledby="defense-guide">
    <p className="eyebrow">TU BCA · CAPJ356</p>
    <h2 id="defense-guide">Project II defense guidelines</h2>
    <p>Project II has three assessed stages. Title approval and the supervisor-signature check are additional requirements for students supervised by Saroj Bhandari.</p>
    <section className={s.stage}>
      <h3>Project expectations</h3>
      <List items={[
        "Work individually or in a group of at most two. Both members must be able to explain their own contribution.",
        "Build a web, mobile or desktop application using appropriate CASE tools. Develop your own modules where possible.",
        "Go beyond basic CRUD with reporting and relevant algorithms, decision-making, business intelligence or statistical features.",
        "Review related literature and participate in problem identification, analysis, design, implementation and testing.",
      ]} />
    </section>
    <details className={s.stage} id="title-defense">
      <summary>Title defense · Initial approval</summary>
      <List items={[
        "Present a descriptive title and check previous senior batches’ projects for duplication.",
        "Explain the problem, objectives, scope and proposed solution.",
        "Justify the technologies and be ready to answer questions.",
      ]} />
      <a href="/notes/projects/bca-title-defense-guidelines.pdf" target="_blank" rel="noreferrer">View BCA title defense guidelines ↗</a>
    </details>
    <section className={s.stage} id="proposal">
      <p className={s.label}>Stage 1 · 10 marks</p>
      <h3>Proposal defense</h3>
      <p>Submit and present the proposal within 20 days of the first class of semester six.</p>
      <h4>Proposal report structure</h4>
      <List numbered items={[
        "Introduction", "Problem statement", "Objectives",
        "Methodology · study the existing system, review literature, identify requirements and analyse them",
        "Feasibility · technical, operational and economic",
        "High-level system design · architecture, flowchart, working mechanism and relevant algorithms",
        "Gantt chart showing the project timeline", "Expected outcome", "References in IEEE style",
      ]} />
      <p>For this supervision, review at least three related papers or projects and include IEEE literature. The research committee formed by the HOD or coordinator evaluates the proposal and presentation.</p>
    </section>
    <section className={s.stage} id="mid">
      <p className={s.label}>Stage 2 · 70 marks shared with final evaluation</p>
      <h3>Mid defense</h3>
      <p>Submit a progress report and defend your work in the 12th week of semester six.</p>
      <h4>Report through Chapter 3</h4>
      <List numbered items={[
        "Preliminary pages · cover and title, abstract, acknowledgement, table of contents, lists of abbreviations, figures and tables",
        "Chapter 1 · introduction, problem statement, objectives, scope and limitations, development methodology and report organization",
        "Chapter 2 · background study and literature review",
        "Chapter 3 · functional and non-functional requirements, technical, operational and economic feasibility, system modelling and design, and algorithms if used",
        "Appendices with available screenshots, references and bibliography if applicable",
      ]} />
      <h4>Choose the diagrams for your approach</h4>
      <List items={[
        "Structured approach · ER diagram, logical and physical DFD, architecture, database schema and interface design.",
        "Object-oriented approach · use cases, class and object diagrams, state and sequence diagrams, activity diagrams, component and deployment diagrams.",
      ]} />
      <p>Complete the analysis and design with project-specific explanations. Include IEEE in-text citations and references, and show implementation progress and remaining work.</p>
      <p><strong>Supervision check</strong> · Bring at least eight supervisor signatures. A certificate is not required for this mid-defense submission.</p>
      <h4>Evaluation</h4>
      <p>The syllabus allocates 50 marks to work done and 20 to documentation. The supervisor evaluates 50 marks and the internal examiner 20.</p>
    </section>
    <section className={s.stage} id="final">
      <p className={s.label}>Stage 3 · 20 marks</p>
      <h3>Final defense</h3>
      <p>Submit and orally defend the completed project in the last week of semester six, before the board examination.</p>
      <List items={[
        "Submit the complete report to the department at least 10 days before final defense. Make a copy available to the external expert at least one week before presentation.",
        "Include the certificate and approvals, Chapters 1–3, Chapter 4 on implementation and unit/system testing, and Chapter 5 on conclusions, lessons and future recommendations.",
        "Include screenshots, source code and supervisor visit logs in the appendices where applicable. Use IEEE citations and references.",
        "Prepare a runnable system for demonstration. Every student should present and participate in the viva.",
        "The external examiner evaluates the final presentation, demonstration and viva for 20 marks.",
        "The syllabus specifies three final copies and black binding with gold lettering. Confirm submission arrangements with your department.",
      ]} />
      <p>The 80 internal marks and 20 external marks must be passed separately.</p>
    </section>
    <details className={s.stage}>
      <summary>Report formatting standards</summary>
      <List items={reportFormatting} />
    </details>
    <p className={s.note}>The complete CAPJ356 syllabus above includes the report templates and approval specimens. Confirm any additional college requirements with your supervisor.</p>
  </section>;
}
