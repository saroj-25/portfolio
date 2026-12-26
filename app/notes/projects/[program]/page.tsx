import Link from "next/link";
import { notFound } from "next/navigation";
import { projectProgram, projectProgramIds, type SupervisedProject } from "@/data/projectSupervision";
import { notesMetadata } from "../../metadata";
import DefenseGuide from "../DefenseGuide";
import s from "../projects.module.css";

type Props = { params: Promise<{ program: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projectProgramIds.map(program => ({ program }));
}
async function getProgram(params: Props["params"]) {
  return projectProgram((await params).program) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const program = await getProgram(params);
  const id = (await params).program;
  return notesMetadata(program.name + " Projects and Defense Guide",
    "Explore " + program.name + " project syllabuses and defense requirements under Saroj Bhandari’s supervision.",
    "/notes/projects/" + id);
}
export default async function Page({ params }: Props) {
  const program = await getProgram(params);
  const id = (await params).program;
  const projects: SupervisedProject[] = program.projects;
  return <>
    <nav className={s.breadcrumb} aria-label="Project navigation"><Link href="/notes/projects">← All projects</Link></nav>
    <header className={s.intro}>
      <p className="eyebrow">{program.university} · {program.edition}</p>
      <h1>{program.name} projects</h1>
      <p className="detail-description">Project guidance and syllabus references for students supervised by Saroj Bhandari.</p>
      <div className={s.actions}><Link href={program.syllabus}>Full program syllabus</Link></div>
    </header>
    <section aria-labelledby="project-list">
      <h2 id="project-list">Projects by semester</h2>
      <div className={s.grid}>{projects.map(project => <article key={project.slug} className={s.card}>
        <span className={s.label}>Semester {project.semester} · {project.courseCode}</span>
        <h3><Link href={"/notes/projects/" + id + "/" + project.slug}>
          {id === "tu-bca" ? project.courseTitle + " · " : ""}{project.title}
        </Link></h3>
        <p>Related syllabus course · {project.courseTitle}</p>
        {project.note && <p>{project.note}</p>}
      </article>)}</div>
    </section>
    <DefenseGuide />
  </>;
}
