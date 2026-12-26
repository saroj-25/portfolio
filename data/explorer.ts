import { bcaAi, BCA_AI_PATH } from "./bcaAi";
import { aiNotes, AI_NOTES_PATH } from "./notes";
import { courses as programmingCourses } from "./programmingCourses";
import { cProgrammingPdfs } from "./cProgrammingPdfs";
import { dbmsPapers } from "./dbmsPapers";
import { dsaTracks, trackKeys, chapterPath, trackPath } from "./dsaCatalog";
import { bcaUnits } from "./bcaC";
import { library } from "@/app/notes/library";
import { subjects } from "./examYears";
import { syllabusFolders, questionPdf } from "./studyFolders";
import { questionCatalog } from "./questionCatalog";
import { labSubjects } from "./labFolders";
import { folderRoute, type ExplorerNode } from "./explorerTypes";

const subjectsInOrder = [
  ["C Programming", "c-programming"],
  ["Data Structures and Algorithms (DSA)", "data-structures-and-algorithms"],
  ["Database Management Systems (DBMS)", "dbms"],
  ["Advanced Java", "advanced-java"],
  ["Artificial Intelligence (AI)", "artificial-intelligence"],
  ["Design and Analysis of Algorithms (DAA)", "design-and-analysis-of-algorithms"],
];
const folder = (id: string, name: string, children: ExplorerNode[], href?: string): ExplorerNode => {
  const route = folderRoute(id);
  return { id, name, kind: "folder", children, href: route || href, route };
};

export function explorerTree(scope: "notes" | "syllabus" | "questions" | "labs" = "notes"): ExplorerNode {
  const entries = library();
  const notes = subjectsInOrder.map(([name, slug]) => {
    const items = entries.filter((e) => e.folder === subjects[slug] && ["Notes", "PDF"].includes(e.kind));
    const id = "notes/" + slug;
    if (slug === "data-structures-and-algorithms") return folder(id, name,
      ["tu", "fwu"].map((university) => {
        const uni = id + "/" + university;
        return folder(uni, university === "tu" ? "Tribhuvan University (TU)" : "Far Western University (FWU)",
          trackKeys.filter(t => dsaTracks[t].university === university).map(t => {
            const program = uni + "/" + dsaTracks[t].program;
            return folder(program, dsaTracks[t].label, dsaTracks[t].chapters.map((title, i) => ({
              id: program + "/unit-" + (i+1), name: "Unit " + (i+1) + " · " + title,
              kind: "page" as const, href: chapterPath(t, i+1),
            })), trackPath(t));
          }), "/notes/dsa/" + university);
      }), "/notes/dsa");
    if (slug === "artificial-intelligence") return folder(id, name, [
      folder(id + "/bca", "TU BCA · CACS410", bcaAi.map(u => ({
        id: id + "/bca/unit-" + u.unit, name: "Unit " + u.unit + " · " + u.title, kind: "page" as const, href: u.path,
      })), BCA_AI_PATH),
      folder(id + "/tu-csit", "TU BSc CSIT · CSC266", aiNotes.map(u => ({
        id: id + "/tu-csit/unit-" + u.unit, name: "Unit " + u.unit + " · " + u.title,
        kind: "page" as const, href: AI_NOTES_PATH + "/" + u.slug,
      })), AI_NOTES_PATH + "/tu-csit"),
    ], AI_NOTES_PATH);
    if (slug === "advanced-java") return folder(id, name,
      programmingCourses.find(c => c.slug === slug)!.units.map((u, i) => ({
        id: id + "/unit-" + (i + 1), name: "Unit " + (i + 1) + " · " + u.title,
        kind: "page" as const, href: "/notes/advanced-java/" + u.slug,
      })), "/notes/advanced-java");
    if (slug === "c-programming") return folder(id, name, bcaUnits.map((u) => {
      const chapter = id + "/chapter-" + u.number;
      const path = "/notes/bca-102/unit-" + u.number;
      return folder(chapter, "Chapter " + u.number + " · " + u.title, [
        { id: chapter + "/notes", name: "Chapter notes", kind: "page", href: path },
      ]);
    }), "/notes/" + slug);
    const file = (e: typeof items[number], key: string): ExplorerNode => ({
      id: key, name: e.title, kind: e.href.endsWith(".pdf") ? "pdf" : "page",
      href: e.href, file: e.href.endsWith(".pdf") ? e.href : undefined,
    });
    const groups = new Map<string, typeof items>();
    let unit = "";
    for (const entry of items) {
      if (entry.href === "/notes/" + slug) continue;
      const match = entry.title.match(/^Unit [0-9]+ · .+/);
      if (entry.kind === "Notes" && match) unit = match[0];
      const group = entry.group || (entry.kind === "Labs" ? "Labs" :
        entry.kind === "Notes" && match ? unit :
        entry.kind === "PDF" && unit && unit.toLowerCase().includes(entry.title.toLowerCase()) ? unit :
        entry.kind === "PDF" ? "PDF documents" : "Lecture notes");
      groups.set(group, [...(groups.get(group) || []), entry]);
    }
    const children = [
      { id: id + "/overview", name: "Course overview", kind: "page" as const, href: "/notes/" + slug },
      ...Array.from(groups.entries()).map(([group, entries], i) => folder(id + "/unit-" + i, group,
        entries.map((e, j) => file(e, id + "/unit-" + i + "/file-" + j)))),
    ];
    return folder(id, name, children, "/notes/" + slug);
  });
  const syllabus = syllabusFolders.map((p) => {
    const id = "syllabus/" + p.id;
    return folder(id, p.name, Array.from(new Set(p.subjects.map((c) => c.semester))).sort((a,b) => a-b).map((sem) => {
      const term = id + "/semester-" + sem;
      return folder(term, "Semester " + sem, p.subjects.filter((c) => c.semester === sem).map((c) => ({
        id: term + "/" + c.slug, name: c.code + " · " + c.title, kind: c.pdf ? "pdf" as const : "page" as const,
        href: c.path, file: c.pdf,
      })));
    }), p.path);
  });
  const questions = questionCatalog.map((p) => {
    const id = "questions/" + p.id;
    const subjects = p.subjects.map((c) => {
      const subject = id + "/" + c.course;
      const uploads = p.id === "tu-bca"
        ? c.course === "c-programming" ? cProgrammingPdfs : c.course === "dbms" ? dbmsPapers : undefined
        : undefined;
      if (uploads) return folder(subject, c.name, uploads.map((paper) => ({
        id: subject + "/" + paper.year, name: paper.year + " · PDF",
        kind: "pdf" as const, href: paper.path, file: paper.file,
      })), c.path);
      return folder(subject, c.name, c.years.map((y) => {
        const pdf = questionPdf(p.exam, c.course, y.year);
        return { id: subject + "/" + y.slug, name: y.date, kind: pdf ? "pdf" as const : "questions" as const,
          href: y.path, file: pdf, endpoint: "/notes/question-content/" + p.id + "/" + c.course + "/" + y.slug };
      }), c.path);
    });
    return folder(id, p.name, p.semesters.map((term) =>
      folder(id + "/" + term.slug, term.name,
        subjects.filter((_, i) => p.subjects[i].semester === term.number))));
  });
  if (scope === "labs") return folder("labs", "Labs", labSubjects.map((subject) =>
    folder("labs/" + subject.slug, subject.name, subject.items.map((item, i) => ({
      id: "labs/" + subject.slug + "/item-" + (i + 1),
      name: item.title, kind: "page", href: item.href,
    })))
  ));
  if (scope === "syllabus") return folder("syllabus", "Syllabus", syllabus, "/notes/syllabus");
  if (scope === "questions") return folder("questions", "Old questions", questions, "/notes/questions");
  return folder("root", "Study notes", notes, "/notes");
}
