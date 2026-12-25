export type ExplorerNode = {
  id: string;
  name: string;
  kind: "folder" | "page" | "pdf" | "questions";
  href?: string;
  file?: string;
  endpoint?: string;
  children?: ExplorerNode[];
};
