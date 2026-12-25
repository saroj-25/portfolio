import ExplorerFolderPage from "../ExplorerFolderPage";
import { notesMetadata } from "../metadata";

export const metadata = notesMetadata(
  "Computer Science Labs by Subject | Saroj Bhandari",
  "Browse C programming, DSA, Advanced Java and DBMS practical exercises by subject.",
  "/notes/labs",
);

export default function LabsPage() {
  return <ExplorerFolderPage folder="labs" title="Practical labs"
    description="Open a subject folder to find its lab exercises and worked examples." />;
}
