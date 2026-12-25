import Link from "next/link";
import { explorerTree } from "@/data/explorer";
import type { ExplorerNode } from "@/data/explorerTypes";
import StudyExplorer from "./StudyExplorer";
import { notFound } from "next/navigation";
export default function ExplorerFolderPage({ folder, title, description, resources }: {
  folder: string; title: string; description: string; resources?: React.ReactNode;
}) {
  const root = explorerTree(folder.startsWith("labs") ? "labs" : folder.startsWith("syllabus") ? "syllabus" : "questions");
  function find(node: ExplorerNode, parents: ExplorerNode[]): ExplorerNode[] | undefined {
    if (node.id === folder) return [...parents, node];
    for (const child of node.children || []) {
      if (child.kind !== "folder") continue;
      const result = find(child, [...parents, node]);
      if (result) return result;
    }
  }
  const chain = find(root, []) ?? notFound();
  return <>
    <nav className="detail-breadcrumb" aria-label="Folder breadcrumbs">
      {chain.filter((n) => n.route).map((n, i) => <span key={n.id}>
        {i > 0 && " / "}{n.id === folder ? n.name : <Link href={n.route!}>{n.name}</Link>}
      </span>)}
    </nav>
    <header className="detail-intro">
      <h1>{title}</h1>
      <p className="detail-description">{description}</p>
    </header>
    {resources}
    <StudyExplorer root={root} initialFolder={folder} />
  </>;
}
