export type ExplorerNode = {
  id: string;
  name: string;
  kind: "folder" | "page" | "pdf" | "questions";
  href?: string;
  route?: string;
  file?: string;
  endpoint?: string;
  children?: ExplorerNode[];
};

export function folderRoute(id: string) {
  if (id === "root") return "/notes";
  if (id === "syllabus") return "/notes/syllabus";
  if (id === "questions") return "/notes/questions";
  if (id === "labs") return "/notes/labs";
  const lab = id.match(/^labs\/([^/]+)$/);
  if (lab) return "/notes/labs/" + lab[1];
  const syllabus = id.match(/^syllabus\/([^/]+)(?:\/semester-([0-9]+))?$/);
  if (syllabus) return "/notes/syllabus/" + syllabus[1] + (syllabus[2] ? "/semester/" + syllabus[2] : "");
  const questions = id.match(/^questions\/([^/]+)(?:\/([^/]+))?$/);
  if (questions) return "/notes/questions/" + questions[1] + (questions[2] ? "/" + questions[2] : "");
  return undefined;
}
