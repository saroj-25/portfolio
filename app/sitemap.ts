import { visualizers } from "@/data/dsaInteractive";
import { extraDsaExamples } from "@/data/dsaExamples";
import { tuCsitPapers } from "@/data/tuCsitPapers";
import { projectProgramIds, projectPrograms } from "@/data/projectSupervision";
import { fwuPapers } from "@/data/fwuPapers";
import { bcaAi, BCA_AI_PATH } from "@/data/bcaAi";
import { bcaPapers } from "@/data/bcaPapers";
import { fwuSubjects } from "@/data/fwuStudy";
import { dsaTracks, trackKeys, trackPath, chapterPath } from "@/data/dsaCatalog";
import { cLabs } from "@/data/cLabs";
import { bcaUnits } from "@/data/bcaC";
import { guides } from "@/data/guides";
import { labSubjects } from "@/data/labFolders";
import { questionCatalog } from "@/data/questionCatalog";
import { syllabusFolders } from "@/data/studyFolders";
import { semesters } from "@/data/study";
import { scans } from "@/data/scans";
import { examYears } from "@/data/examYears";
import { courses } from "@/data/programmingCourses";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/seo";
import { detailPages } from "@/data/caseStudies";

import { aiNotes, AI_NOTES_PATH } from "@/data/notes";

import { daaNotes, DAA_NOTES_PATH } from "@/data/daaNotes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified until actual content update dates are tracked.
  return [
    { url: `${SITE_URL}/`, images: [`${SITE_URL}/image/profile.webp`] },
    { url: `${SITE_URL}/notes/ai-search-visualizer` },
    { url: `${SITE_URL}/notes/visualizers` },
    { url: `${SITE_URL}/notes/sorting-visualizer` },
    { url: `${SITE_URL}/notes` },
    { url: SITE_URL + "/notes/author" },
    { url: SITE_URL + "/notes/syllabus" },
    { url: SITE_URL + "/notes/questions" },
    { url: SITE_URL + "/notes/projects" },
    ...projectProgramIds.flatMap(id => [
      { url: SITE_URL + "/notes/projects/" + id },
      ...projectPrograms[id].projects.map(project => ({
        url: SITE_URL + "/notes/projects/" + id + "/" + project.slug,
      })),
    ]),
    ...tuCsitPapers.flatMap(subject => subject.papers.flatMap(paper => [
      { url: SITE_URL + paper.path }, { url: SITE_URL + paper.file },
    ])),
    ...fwuPapers.flatMap(subject => subject.papers.flatMap(paper => [
      { url: SITE_URL + paper.path }, { url: SITE_URL + paper.file },
    ])),
    ...bcaPapers.flatMap(subject => subject.papers.flatMap(paper => [
      { url: SITE_URL + paper.path }, { url: SITE_URL + paper.file },
    ])),
    { url: SITE_URL + "/notes/labs" },
    ...labSubjects.map((s) => ({ url: SITE_URL + "/notes/labs/" + s.slug })),
    ...syllabusFolders.flatMap((p) => [
      { url: SITE_URL + "/notes/syllabus/" + p.id },
      { url: SITE_URL + "/notes/questions/" + p.id },
      ...Array.from(new Set(p.subjects.map((c) => c.semester))).map((n) => ({
        url: SITE_URL + "/notes/syllabus/" + p.id + "/semester/" + n,
      })),
    ]),
    ...syllabusFolders.flatMap((p) => p.subjects.map((c) => ({ url: SITE_URL + c.path }))),
    ...questionCatalog.flatMap((p) => p.semesters
      .filter(term => term.subjects.some(subject => subject.available))
      .map(term => ({ url: SITE_URL + term.path }))),
    ...questionCatalog.flatMap((p) => p.subjects.filter(c => c.available).map((c) => ({ url: SITE_URL + c.path }))),
    { url: SITE_URL + "/notes/fwu-bsccsit-syllabus" },
    { url: SITE_URL + "/notes/tu-bsccsit-syllabus" },
    { url: SITE_URL + "/notes/tu-bca-syllabus" },
    { url: `${SITE_URL}${AI_NOTES_PATH}` },
    { url: SITE_URL + BCA_AI_PATH },
    { url: SITE_URL + AI_NOTES_PATH + "/tu-csit" },
    ...bcaAi.map(u => ({ url: SITE_URL + u.path })),
    { url: SITE_URL + "/notes/advanced-java/advanced-java-complete.pdf" },
    { url: SITE_URL + "/notes/dbms/sql-practice.pdf" },
    ...courses
      .filter((c) => c.slug === "dbms" || c.slug === "multimedia")
      .flatMap((c) =>
        c.units.flatMap((u) =>
          "file" in u ? [{ url: SITE_URL + u.file }] : [],
        ),
      ),
    ...[
      "/notes/guides",
      "/notes/practice",
      ...guides.map((g) => "/notes/guides/" + g.slug),
      ...semesters.map((x) => x.path),
    ].map((path) => ({ url: SITE_URL + path })),
    ...["/notes/dsa", "/notes/dsa/visualizer", "/notes/dsa/tu", "/notes/dsa/fwu"].map(p => ({ url: SITE_URL + p })),
    ...visualizers.map(v => ({ url: SITE_URL + "/notes/dsa/visualizer/" + v.id })),
    ...extraDsaExamples.map(id => ({ url: SITE_URL + "/notes/dsa/visualizer/" + id })),
    ...trackKeys.flatMap(t => [
      { url: SITE_URL + trackPath(t) },
      ...dsaTracks[t].chapters.map((_,i) => ({ url: SITE_URL + chapterPath(t,i+1) })),
    ]),
    ...bcaUnits.map((u) => ({
      url: SITE_URL + "/notes/bca-102/unit-" + u.number,
    })),
    ...bcaUnits.map((u) => ({ url: SITE_URL + "/notes/bca-102/unit-" + u.number + "/lab" })),
    ...cLabs.map((l) => ({ url: SITE_URL + l.path })),
    ...fwuSubjects.map((s) => ({ url: SITE_URL + s.path })),
    ...scans.map((s) => ({ url: SITE_URL + s.path })),
    ...examYears.map((e) => ({ url: SITE_URL + e.path })),
    ...courses.flatMap((c) => [
      { url: SITE_URL + "/notes/" + c.slug },
      ...(["c-programming", "data-structures-and-algorithms"].includes(c.slug) ? [] : c.units).map((u) => ({
        url: SITE_URL + "/notes/" + c.slug + "/" + u.slug,
      })),
    ]),
    ...aiNotes.map((note) => ({
      url: `${SITE_URL}${AI_NOTES_PATH}/${note.slug}`,
    })),
    { url: `${SITE_URL}${DAA_NOTES_PATH}` },
    ...daaNotes.map((note) => ({
      url: `${SITE_URL}${DAA_NOTES_PATH}/${note.slug}`,
    })),
    ...Object.values(detailPages).map((page) => ({
      url: `${SITE_URL}${page.path}`,
    })),
  ];
}
