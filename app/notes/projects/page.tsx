import Link from "next/link";
import { projectProgramIds, projectPrograms } from "@/data/projectSupervision";
import { notesMetadata } from "../metadata";
import DefenseGuide from "./DefenseGuide";
import s from "./projects.module.css";

export const metadata = notesMetadata(
  "BCA and CSIT Project Guidance | Saroj Bhandari",
  "Project syllabuses, supervision requirements and title, proposal, mid and final defense guidance for BCA and BSc CSIT students.",
  "/notes/projects",
);

export default function Projects() {
  return <>
    <header className={s.intro}>
      <p className="eyebrow">Teaching library</p>
      <h1>Projects</h1>
      <p className="detail-description">BCA and BSc CSIT project syllabuses and defense guidance under Saroj Bhandari’s supervision.</p>
    </header>
    <section aria-labelledby="project-programs">
      <h2 id="project-programs">Choose your program</h2>
      <div className={s.grid}>
        {projectProgramIds.map(id => {
          const program = projectPrograms[id];
          return <article className={s.card} key={id}>
            <span className={s.label}>{program.university}</span>
            <h3><Link href={"/notes/projects/" + id}>{program.name} projects</Link></h3>
            <ul>{program.projects.map(project => <li key={project.slug}>
              <Link href={"/notes/projects/" + id + "/" + project.slug}>
                {id === "tu-bca" ? project.courseTitle + " · " : ""}{project.title} · Semester {project.semester}
              </Link>
            </li>)}</ul>
          </article>;
        })}
      </div>
    </section>
    <DefenseGuide />
  </>;
}
