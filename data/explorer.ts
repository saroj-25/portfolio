import { library } from "@/app/notes/library";
import { subjects } from "./examYears";
import { syllabusFolders, questionPdf } from "./studyFolders";
import { questionCatalog } from "./questionCatalog";
import type { ExplorerNode } from "./explorerTypes";

const subjectsInOrder = [
  ["C Programming", "c-programming"],
  ["Data Structures and Algorithms (DSA)", "data-structures-and-algorithms"],
  ["Database Management Systems (DBMS)", "dbms"],
  ["Advanced Java", "advanced-java"],
  ["Artificial Intelligence (AI)", "artificial-intelligence"],
  ["Design and Analysis of Algorithms (DAA)", "design-and-analysis-of-algorithms"],
];
function folderRoute(id: string) {
  if (id === "root") return "/notes";
  if (id === "syllabus") return "/notes/syllabus";
  if (id === "questions") return "/notes/questions";
  const syllabus = id.match(/^syllabus\/([^/]+)(?:\/semester-([0-9]+))?$/);
  if (syllabus) return "/notes/syllabus/" + syllabus[1] + (syllabus[2] ? "/semester/" + syllabus[2] : "");
  const questions = id.match(/^questions\/([^/]+)(?:\/([^/]+))?$/);
  if (questions) return "/notes/questions/" + questions[1] + (questions[2] ? "/" + questions[2] : "");
  return undefined;
}
const folder = (id: string, name: string, children: ExplorerNode[], href?: string): ExplorerNode => {
  const route = folderRoute(id);
  return { id, name, kind: "folder", children, href: route || href, route };
};

export function explorerTree(): ExplorerNode {
  const entries = library();
  const notes = subjectsInOrder.map(([name, slug]) => {
    const items = entries.filter((e) => e.folder === subjects[slug] && ["Notes", "Labs", "PDF"].includes(e.kind));
    const id = "notes/" + slug;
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
    return folder(id, p.name, p.subjects.map((c) => {
      const subject = id + "/" + c.course;
      return folder(subject, c.name, c.years.map((y) => {
        const pdf = questionPdf(p.exam, c.course, y.year);
        return { id: subject + "/" + y.slug, name: y.date, kind: pdf ? "pdf" as const : "questions" as const,
          href: y.path, file: pdf, endpoint: "/notes/question-content/" + p.id + "/" + c.course + "/" + y.slug };
      }), c.path);
    }));
  });
  return folder("root", "Study library", [
    ...notes,
    folder("syllabus", "Syllabus", syllabus, "/notes/syllabus"),
    folder("questions", "Old questions", questions, "/notes/tu-questions"),
  ], "/notes");
}
