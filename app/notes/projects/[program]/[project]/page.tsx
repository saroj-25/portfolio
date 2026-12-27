import Link from "next/link";
import { notFound } from "next/navigation";
import { projectProgram, projectProgramIds, projectPrograms, type SupervisedProject } from "@/data/projectSupervision";
import { subjectSyllabus } from "@/data/syllabusPages";
import PdfViewer from "@/components/PdfViewer";
import { notesMetadata } from "../../../metadata";
import DefenseGuide from "../../DefenseGuide";
import BcaSyllabusReader from "../../BcaSyllabusReader";
import BcaProjectIdeas from "../../BcaProjectIdeas";
import { bcaProjectTopics } from "@/data/projectTopics";
import ProjectIIDefenseGuide from "../../ProjectIIDefenseGuide";
import ProjectIIIDefenseGuide from "../../ProjectIIIDefenseGuide";
import { bcaProjectSyllabuses } from "@/data/bcaProjectSyllabuses";
import s from "../../projects.module.css";

type Props = { params: Promise<{ program: string; project: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projectProgramIds.flatMap(program => projectPrograms[program].projects.map(project => ({
    program, project: project.slug,
  })));
}
async function get(params: Props["params"]) {
  const { program: id, project: slug } = await params;
  const program = projectProgram(id) ?? notFound();
  const projects: SupervisedProject[] = program.projects;
  const project = projects.find(p => p.slug === slug) ?? notFound();
  return { id, program, project };
}
export async function generateMetadata({ params }: Props) {
  const { id, program, project } = await get(params);
  const topic = id === "tu-bca" ? bcaProjectTopics[project.slug as keyof typeof bcaProjectTopics] : undefined;
  if (topic) return notesMetadata(
    "TU BCA " + topic.semester + "th Semester " + topic.name + " Ideas & Guidelines | " + topic.course,
    topic.description, "/notes/projects/" + id + "/" + project.slug);
  const course = id === "tu-bca" && bcaProjectSyllabuses[project.slug];
  return notesMetadata(program.name + " " + (course ? course.title + " · " : "") + project.title + " | Semester " + project.semester,
    "Syllabus reference, suggested project work and defense requirements for " + program.name + " semester " + project.semester + ".",
    "/notes/projects/" + id + "/" + project.slug);
}
export default async function Page({ params }: Props) {
  const { id, program, project } = await get(params);
  const topic = id === "tu-bca" ? bcaProjectTopics[project.slug as keyof typeof bcaProjectTopics] : undefined;
  const projectI = id === "tu-bca" && project.slug === "mini-project";
  const projectII = id === "tu-bca" && project.slug === "minor-project";
  const projectIII = id === "tu-bca" && project.slug === "major-project";
  const outline = projectII ? "/notes/projects/tu-bca-capj356-project-ii.pdf" : projectIII ? "/notes/projects/tu-bca-cacs452-project-iii.pdf" : projectI
    ? "/notes/projects/tu-bca-project-i-syllabus.pdf"
    : subjectSyllabus(id, project.courseCode);
  return <>
    <nav className={s.breadcrumb} aria-label="Project navigation">
      <Link href={"/notes/projects/" + id}>← {program.name} projects</Link>
    </nav>
    <header className={s.intro}>
      <p className="eyebrow">{program.name} · Semester {project.semester}</p>
      <h1>{topic ? "TU BCA " + topic.semester + "th Semester " + topic.name : id === "tu-bca" && bcaProjectSyllabuses[project.slug]
        ? bcaProjectSyllabuses[project.slug].title + " · " + project.title
        : project.title}</h1>
      <p className="detail-description">{topic ? topic.intro : "Project guidance under Saroj Bhandari’s supervision."}</p>
    </header>
    <nav className={s.actions} aria-label="Project page sections">
      {topic && <a href="#project-ideas">Project ideas</a>}
      <a href="#syllabus-reference">Syllabus</a>
      <a href="#title-defense">Title defense</a>
      <a href="#proposal">Proposal defense</a>
      <a href="#mid">Mid defense</a>
      <a href="#final">Final defense</a>
    </nav>
    {topic && <BcaProjectIdeas slug={project.slug as keyof typeof bcaProjectTopics}/>}
    <section className={s.syllabus} aria-labelledby="syllabus-reference">
      <h2 id="syllabus-reference">Project syllabus</h2>
      <p><strong>{project.courseCode} · {project.courseTitle}</strong></p>
      <p>{program.university} · Semester {project.semester}{!projectII && !projectIII && " · " + program.edition}</p>
      {project.note && <p>{project.note}</p>}
      {projectI && <p>TU BCA Project I · CACS256 · 2 credits. Read the complete syllabus below. The program link includes the newer BCA course listing.</p>}
      {projectII && <p>CAPJ356 · 2 credits. The syllabus covers project phases, evaluation, report standards and sample report pages.</p>}
      {projectIII && <p>CACS452 · 6 credits. The syllabus covers project phases, assessment, report structure and formatting standards.</p>}
      {outline && <PdfViewer file={outline} title={program.name + " " + project.courseTitle + " syllabus"} />}
      {projectIII && <details className={s.formatDetails}>
        <summary>Read the text version</summary>
        <BcaSyllabusReader project={project.slug} />
      </details>}
      <div className={s.actions}>
        {outline && <a href={outline} target="_blank" rel="noreferrer">Open syllabus PDF ↗</a>}
        <Link href={program.syllabus}>Full program syllabus →</Link>
      </div>
    </section>
    <section className={s.guide} aria-labelledby="project-focus">
      <h2 id="project-focus">Suggested project work</h2>
      <ul>{project.focus.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    {projectII ? <ProjectIIDefenseGuide /> : projectIII ? <ProjectIIIDefenseGuide /> : <DefenseGuide detailed />}
  </>;
}
