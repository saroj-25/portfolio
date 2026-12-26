import Link from "next/link";
import { notFound } from "next/navigation";
import { projectProgram, projectProgramIds, projectPrograms, type SupervisedProject } from "@/data/projectSupervision";
import { subjectSyllabus } from "@/data/syllabusPages";
import PdfViewer from "@/components/PdfViewer";
import { notesMetadata } from "../../../metadata";
import DefenseGuide from "../../DefenseGuide";
import BcaSyllabusReader from "../../BcaSyllabusReader";
import ProjectIIDefenseGuide from "../../ProjectIIDefenseGuide";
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
  const course = id === "tu-bca" && bcaProjectSyllabuses[project.slug];
  return notesMetadata(program.name + " " + (course ? course.title + " · " : "") + project.title + " | Semester " + project.semester,
    "Syllabus reference, suggested project work and defense requirements for " + program.name + " semester " + project.semester + ".",
    "/notes/projects/" + id + "/" + project.slug);
}
export default async function Page({ params }: Props) {
  const { id, program, project } = await get(params);
  const suppliedProjectI = id === "tu-bca" && project.slug === "mini-project";
  const projectII = id === "tu-bca" && project.slug === "minor-project";
  const suppliedText = id === "tu-bca" && project.slug === "major-project";
  const outline = projectII ? "/notes/projects/tu-bca-capj356-project-ii.pdf" : suppliedText ? undefined : suppliedProjectI
    ? "/notes/projects/tu-bca-project-i-syllabus.pdf"
    : subjectSyllabus(id, project.courseCode);
  return <>
    <nav className={s.breadcrumb} aria-label="Project navigation">
      <Link href={"/notes/projects/" + id}>← {program.name} projects</Link>
    </nav>
    <header className={s.intro}>
      <p className="eyebrow">{program.name} · Semester {project.semester}</p>
      <h1>{id === "tu-bca" && bcaProjectSyllabuses[project.slug]
        ? bcaProjectSyllabuses[project.slug].title + " · " + project.title
        : project.title}</h1>
      <p className="detail-description">Project guidance under Saroj Bhandari’s supervision.</p>
    </header>
    <nav className={s.actions} aria-label="Project page sections">
      <a href="#syllabus-reference">Syllabus</a>
      <a href="#title-defense">Title defense</a>
      <a href="#proposal">Proposal defense</a>
      <a href="#mid">Mid defense</a>
      <a href="#final">Final defense</a>
    </nav>
    <section className={s.syllabus} aria-labelledby="syllabus-reference">
      <h2 id="syllabus-reference">Project syllabus</h2>
      <p><strong>{project.courseCode} · {project.courseTitle}</strong></p>
      <p>{program.university} · Semester {project.semester}{!suppliedText && " · " + program.edition}</p>
      {project.note && <p>{project.note}</p>}
      {suppliedProjectI && <p>Complete supplied TU Faculty of Humanities and Social Science Project I syllabus (CACS256). The program link below also includes the newer BCA course listing.</p>}
      {projectII && <p>Complete supplied CAPJ356 syllabus · 2 credits. Includes project phases, evaluation, report standards and specimen pages.</p>}
      {suppliedText && <p>Read the supplied {project.courseTitle} syllabus below. The program syllabus link may use different course names for other batches.</p>}
      {suppliedText && <BcaSyllabusReader project={project.slug} />}
      {outline && <PdfViewer file={outline} title={program.name + " " + project.courseTitle + " syllabus"} />}
      <div className={s.actions}>
        {outline && <a href={outline} target="_blank" rel="noreferrer">Open syllabus PDF ↗</a>}
        <Link href={program.syllabus}>Full program syllabus →</Link>
      </div>
    </section>
    <section className={s.guide} aria-labelledby="project-focus">
      <h2 id="project-focus">Suggested project work</h2>
      <ul>{project.focus.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    {projectII ? <ProjectIIDefenseGuide /> : <DefenseGuide detailed />}
  </>;
}
